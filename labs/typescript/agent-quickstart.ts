/**
 * Track 5 Lab — Vendor-Neutral TypeScript AI Client (Ollama $0 / Gemini / Claude / OpenAI)
 * Run: npx tsx labs/typescript/agent-quickstart.ts
 */
const BASE_URL = process.env.LLM_BASE_URL ?? 'http://127.0.0.1:11434/v1';
const MODEL = process.env.LLM_MODEL ?? 'llama3.2:8b';
const API_KEY = process.env.LLM_API_KEY ?? 'ollama-local';

export async function askVendorNeutralLlm(prompt: string): Promise<string> {
  const res = await fetch(`${BASE_URL}/chat/completions`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${API_KEY}`,
    },
    body: JSON.stringify({
      model: MODEL,
      temperature: 0.2,
      messages: [
        { role: 'system', content: 'You are a concise, accurate AI engineering mentor.' },
        { role: 'user', content: prompt },
      ],
    }),
  });

  if (!res.ok) {
    throw new Error(`LLM request failed (${res.status}): ${await res.text()}`);
  }
  const data = (await res.json()) as { choices?: Array<{ message?: { content?: string } }> };
  return data.choices?.[0]?.message?.content ?? '';
}

if (process.argv[1]?.endsWith('agent-quickstart.ts')) {
  askVendorNeutralLlm('Explain why Reciprocal Rank Fusion improves RAG in 2 sentences.')
    .then((ans) => process.stdout.write(`${ans}\n`))
    .catch((err) => {
      process.stderr.write(`Tip: Start local Ollama or set LLM_BASE_URL + LLM_API_KEY.\n${String(err)}\n`);
    });
}
