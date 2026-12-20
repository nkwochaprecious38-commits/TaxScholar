export type Source = { title: string; url: string };
export type GeminiPart = { text: string } | { inlineData: { mimeType: string; data: string } };
export type GeminiTurn = { role: 'user' | 'model'; parts: GeminiPart[] };

export const geminiConfigured = () => !!process.env.GEMINI_API_KEY;

/** Calls the Gemini REST API server-side. `grounded` enables Google Search grounding so citations are real URLs. */
export async function generate(opts: { system: string; contents: GeminiTurn[]; grounded?: boolean; temperature?: number }): Promise<{ text: string; sources: Source[] }> {
  const key = process.env.GEMINI_API_KEY;
  if (!key) throw new GeminiError('not_configured', 'The AI service is not configured yet. Add GEMINI_API_KEY to the server environment.');
  const model = process.env.GEMINI_MODEL || 'gemini-2.5-flash';
  const body: Record<string, unknown> = {
    systemInstruction: { parts: [{ text: opts.system }] },
    contents: opts.contents,
    generationConfig: { temperature: opts.temperature ?? 0.2, maxOutputTokens: 8192 },
  };
  if (opts.grounded) body.tools = [{ google_search: {} }];
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), 90_000);
  let res: Response;
  try {
    res = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`, {
      method: 'POST', headers: { 'content-type': 'application/json', 'x-goog-api-key': key }, body: JSON.stringify(body), signal: ctrl.signal,
    });
  } catch (e) {
    throw new GeminiError('network', (e as Error).name === 'AbortError' ? 'The AI service took too long to respond. Please try again.' : 'Could not reach the AI service.');
  } finally { clearTimeout(timer); }
  if (!res.ok) {
    const t = await res.text().catch(() => '');
    const code = res.status === 429 ? 'rate_limited' : res.status === 400 || res.status === 403 ? 'bad_request' : 'upstream';
    throw new GeminiError(code, res.status === 429 ? 'The AI service is busy. Please retry in a moment.' : `The AI service returned an error (${res.status}). ${code === 'bad_request' ? 'Check the API key and model name.' : ''}`, t.slice(0, 300));
  }
  const json = await res.json();
  const cand = json.candidates?.[0];
  const text: string = (cand?.content?.parts ?? []).map((p: { text?: string }) => p.text ?? '').join('').trim();
  if (!text) throw new GeminiError('empty', cand?.finishReason === 'SAFETY' ? 'The response was blocked by safety filters. Try rephrasing.' : 'The AI service returned an empty answer. Please try again.');
  const seen = new Set<string>();
  const sources: Source[] = [];
  for (const c of cand?.groundingMetadata?.groundingChunks ?? []) {
    const url = c.web?.uri as string | undefined;
    if (url && !seen.has(url)) { seen.add(url); sources.push({ title: c.web?.title || new URL(url).hostname, url }); }
  }
  return { text, sources };
}

export class GeminiError extends Error {
  constructor(public code: string, message: string, public detail?: string) { super(message); }
}

export const RESEARCH_SYSTEM = (focus: string) => `You are TaxScholar, an AI tax research assistant for qualified tax professionals (CPAs, EAs, tax attorneys).
Jurisdiction focus: ${focus}.
Rules:
- Ground every substantive statement in authority (Internal Revenue Code, Treasury Regulations, revenue rulings/procedures, IRS publications, case law, state statutes/regulations, treaties). Cite specific sections, e.g. "IRC §1031(a)(3)".
- NEVER invent citations, case names, or section numbers. If you are not certain an authority exists or says what you claim, say so explicitly.
- If facts needed for a conclusion are missing, list them rather than assume.
- Note the tax year and any recent or pending law changes that could affect the answer.
Format the answer in Markdown with exactly these sections:
## Short answer
## Analysis
## Authority
## Open issues and next steps
End with one line: "Review all authority before relying on this research."`;
