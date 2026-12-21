import { NextResponse } from 'next/server';
import { z } from 'zod';
import { createClient } from '@/lib/supabase/server';
import { generate, GeminiError } from '@/lib/gemini';
import { getEntitlement } from '@/lib/usage';
import { workflowById } from '@/lib/workflows';

export const maxDuration = 120;
const Body = z.object({ workflow: z.string(), inputs: z.record(z.string(), z.string().max(8000)), projectId: z.string().uuid().nullable().optional() });

export async function POST(req: Request) {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return NextResponse.json({ error: 'Please sign in again.' }, { status: 401 });
  const parsed = Body.safeParse(await req.json().catch(() => null));
  if (!parsed.success) return NextResponse.json({ error: 'Invalid request.' }, { status: 400 });
  const wf = workflowById(parsed.data.workflow);
  if (!wf) return NextResponse.json({ error: 'Unknown workflow.' }, { status: 404 });

  for (const f of wf.fields) if (f.required && !parsed.data.inputs[f.name]?.trim()) return NextResponse.json({ error: `“${f.label}” is required.` }, { status: 400 });

  const ent = await getEntitlement(supabase, user.id);
  if (!ent.tablesReady) return NextResponse.json({ error: 'The database is not set up yet. Run supabase/schema.sql in your Supabase SQL editor.' }, { status: 503 });
  if (wf.minPlan === 'pro' && !['pro', 'firm'].includes(ent.plan ?? '')) return NextResponse.json({ error: `The ${wf.title} workflow requires the Professional or Firm plan.`, code: 'plan' }, { status: 403 });
  if (ent.remaining <= 0) return NextResponse.json({ error: 'You have reached your usage allowance. Upgrade your plan for more capacity.', code: 'limit' }, { status: 402 });

  const brief = wf.fields.map((f) => `${f.label}: ${parsed.data.inputs[f.name]?.trim() || '(not provided)'}`).join('\n');
  try {
    const out = await generate({
      system: `You are TaxScholar, drafting work product for a qualified tax professional who will review it before use. ${wf.instructions}\nNever invent citations or facts. Where information is missing, use [bracketed placeholders] and list it under "Missing information". Output Markdown.`,
      contents: [{ role: 'user', parts: [{ text: `Workflow: ${wf.title}\n\nInputs:\n${brief}` }] }], grounded: wf.grounded, temperature: 0.3,
    });
    const title = `${wf.title}: ${parsed.data.inputs.client || parsed.data.inputs.noticeType || parsed.data.inputs.returnType || 'Untitled'}`.slice(0, 120);
    const doc = await supabase.from('ts_documents').insert({ user_id: user.id, project_id: parsed.data.projectId ?? null, kind: wf.id, title, inputs: parsed.data.inputs, content: out.text + (out.sources.length ? `\n\n## Sources consulted\n${out.sources.map((s) => `- [${s.title}](${s.url})`).join('\n')}` : '') }).select('id').single();
    if (doc.error) return NextResponse.json({ error: 'Generated, but could not save the document.' }, { status: 500 });
    await supabase.from('ts_usage_events').insert({ user_id: user.id, kind: 'workflow' });
    return NextResponse.json({ id: doc.data.id });
  } catch (e) {
    if (e instanceof GeminiError) return NextResponse.json({ error: e.message, code: e.code }, { status: e.code === 'not_configured' ? 503 : 502 });
    return NextResponse.json({ error: 'Unexpected error. Please try again.' }, { status: 500 });
  }
}
