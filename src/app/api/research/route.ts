import { NextResponse } from 'next/server';
import { z } from 'zod';
import { createClient } from '@/lib/supabase/server';
import { generate, GeminiError, RESEARCH_SYSTEM, type GeminiPart, type GeminiTurn } from '@/lib/gemini';
import { getEntitlement } from '@/lib/usage';

export const maxDuration = 120;
const Body = z.object({
  question: z.string().trim().min(5, 'Please enter a longer question.').max(8000),
  threadId: z.string().uuid().optional(),
  projectId: z.string().uuid().nullable().optional(),
  focus: z.enum(['federal', 'state', 'international']).default('federal'),
  fileIds: z.array(z.string().uuid()).max(3).default([]),
});
const INLINE_TYPES = ['application/pdf', 'text/plain', 'text/markdown', 'text/csv'];

export async function POST(req: Request) {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return NextResponse.json({ error: 'Please sign in again.' }, { status: 401 });
  const parsed = Body.safeParse(await req.json().catch(() => null));
  if (!parsed.success) return NextResponse.json({ error: parsed.error.issues[0]?.message ?? 'Invalid request.' }, { status: 400 });
  const b = parsed.data;

  const ent = await getEntitlement(supabase, user.id);
  if (!ent.tablesReady) return NextResponse.json({ error: 'The database is not set up yet. Run supabase/schema.sql in your Supabase SQL editor.' }, { status: 503 });
  if (ent.remaining <= 0) return NextResponse.json({ error: ent.plan ? 'You have used this month’s research allowance. Upgrade your plan for more capacity.' : 'You have used your free questions. Choose a plan to continue.', code: 'limit' }, { status: 402 });

  // thread
  let threadId = b.threadId;
  if (threadId) {
    const t = await supabase.from('ts_threads').select('id').eq('id', threadId).maybeSingle();
    if (!t.data) return NextResponse.json({ error: 'Thread not found.' }, { status: 404 });
  } else {
    const t = await supabase.from('ts_threads').insert({ user_id: user.id, project_id: b.projectId ?? null, title: b.question.slice(0, 80), focus: b.focus }).select('id').single();
    if (t.error) return NextResponse.json({ error: 'Could not start a thread.' }, { status: 500 });
    threadId = t.data.id;
  }

  // history
  const hist = await supabase.from('ts_messages').select('role,content').eq('thread_id', threadId).order('created_at', { ascending: false }).limit(10);
  const contents: GeminiTurn[] = (hist.data ?? []).reverse().map((m) => ({ role: m.role === 'user' ? 'user' : 'model', parts: [{ text: m.content }] }));

  // attached files (owner-scoped through RLS + storage policy)
  const parts: GeminiPart[] = [{ text: b.question }];
  const attached: string[] = [];
  if (b.fileIds.length) {
    const rows = await supabase.from('ts_files').select('id,name,path,mime,size').in('id', b.fileIds);
    for (const f of rows.data ?? []) {
      if (!INLINE_TYPES.includes(f.mime ?? '')) { parts.push({ text: `\n[Attached file "${f.name}" could not be read: unsupported type.]` }); continue; }
      const dl = await supabase.storage.from('client-files').download(f.path);
      if (dl.error || !dl.data) continue;
      const buf = Buffer.from(await dl.data.arrayBuffer());
      attached.push(f.id);
      if (f.mime === 'application/pdf') parts.push({ text: `\n[Attached client file: ${f.name}]` }, { inlineData: { mimeType: 'application/pdf', data: buf.toString('base64') } });
      else parts.push({ text: `\n[Attached client file: ${f.name}]\n${buf.toString('utf8').slice(0, 60_000)}` });
    }
  }
  contents.push({ role: 'user', parts });

  try {
    const out = await generate({ system: RESEARCH_SYSTEM(b.focus), contents, grounded: true });
    await supabase.from('ts_messages').insert([
      { thread_id: threadId, user_id: user.id, role: 'user', content: b.question, file_ids: attached },
      { thread_id: threadId, user_id: user.id, role: 'assistant', content: out.text, sources: out.sources },
    ]);
    await supabase.from('ts_threads').update({ updated_at: new Date().toISOString() }).eq('id', threadId);
    await supabase.from('ts_usage_events').insert({ user_id: user.id, kind: 'research' });
    return NextResponse.json({ threadId, answer: out.text, sources: out.sources, remaining: ent.remaining - 1 });
  } catch (e) {
    if (e instanceof GeminiError) return NextResponse.json({ error: e.message, code: e.code }, { status: e.code === 'not_configured' ? 503 : 502 });
    return NextResponse.json({ error: 'Unexpected error. Please try again.' }, { status: 500 });
  }
}
