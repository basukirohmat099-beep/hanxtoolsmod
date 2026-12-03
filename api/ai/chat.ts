import { buildSystemPrompt, resolveModel } from "../_lib/models";

export const config = { runtime: "edge" };

interface ChatMessage {
  role: "user" | "assistant";
  text: string;
  images?: Array<{ mimeType: string; data: string }>;
}

interface ChatPayload {
  model: string;
  voice?: boolean;
  day?: string;
  messages: ChatMessage[];
}

export default async function handler(request: Request) {
  if (request.method !== "POST") {
    return Response.json({ error: "Method not allowed" }, { status: 405 });
  }

  const body = (await request.json().catch(() => null)) as ChatPayload | null;
  if (!body || !Array.isArray(body.messages) || body.messages.length === 0) {
    return Response.json({ error: "Pesan tidak valid." }, { status: 400 });
  }

  const target = resolveModel(body.model || "auto");
  const day = body.day ?? new Date().toISOString().slice(0, 10);
  const system = buildSystemPrompt(target.label, body.voice === true, day);

  const encoder = new TextEncoder();
  const line = (t: "d" | "e", v: string) => encoder.encode(`${JSON.stringify({ t, v })}\n`);

  const stream = new ReadableStream<Uint8Array>({
    async start(controller) {
      try {
        if (target.provider === "google") {
          const apiKey = process.env.GEMINI_API_KEY;
          if (!apiKey) throw new Error("GEMINI_API_KEY belum diatur di Environment Variables Vercel.");
          const resp = await fetch(
            `https://generativelanguage.googleapis.com/v1beta/models/${target.slug}:streamGenerateContent?alt=sse&key=${apiKey}`,
            {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              signal: request.signal,
              body: JSON.stringify({
                systemInstruction: { parts: [{ text: system }] },
                contents: body.messages.map((m) => ({
                  role: m.role === "assistant" ? "model" : "user",
                  parts: [
                    { text: m.text || "(tanpa teks)" },
                    ...(m.images ?? []).map((img) => ({
                      inlineData: { mimeType: img.mimeType, data: img.data },
                    })),
                  ],
                })),
              }),
            },
          );
          if (!resp.ok || !resp.body) throw new Error(`Gemini API error (${resp.status})`);
          const reader = resp.body.getReader();
          const decoder = new TextDecoder();
          let buf = "";
          while (true) {
            const { done, value } = await reader.read();
            if (done) break;
            buf += decoder.decode(value, { stream: true });
            const lines = buf.split("\n");
            buf = lines.pop() ?? "";
            for (const l of lines) {
              if (!l.startsWith("data: ")) continue;
              const raw = l.slice(6).trim();
              if (!raw || raw === "[DONE]") continue;
              const parsed = JSON.parse(raw);
              const text = parsed?.candidates?.[0]?.content?.parts?.[0]?.text;
              if (text) controller.enqueue(line("d", text));
            }
          }
        } else if (target.provider === "anthropic") {
          const apiKey = process.env.ANTHROPIC_API_KEY;
          if (!apiKey) throw new Error("ANTHROPIC_API_KEY belum diatur di Environment Variables Vercel.");
          const resp = await fetch("https://api.anthropic.com/v1/messages", {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
              "x-api-key": apiKey,
              "anthropic-version": "2023-06-01",
            },
            signal: request.signal,
            body: JSON.stringify({
              model: target.slug,
              max_tokens: 4096,
              stream: true,
              system,
              messages: body.messages.map((m) => ({
                role: m.role,
                content: [
                  ...(m.images ?? []).map((img) => ({
                    type: "image",
                    source: { type: "base64", media_type: img.mimeType, data: img.data },
                  })),
                  { type: "text", text: m.text || "(tanpa teks)" },
                ],
              })),
            }),
          });
          if (!resp.ok || !resp.body) throw new Error(`Anthropic API error (${resp.status})`);
          const reader = resp.body.getReader();
          const decoder = new TextDecoder();
          let buf = "";
          while (true) {
            const { done, value } = await reader.read();
            if (done) break;
            buf += decoder.decode(value, { stream: true });
            const lines = buf.split("\n");
            buf = lines.pop() ?? "";
            for (const l of lines) {
              if (!l.startsWith("data: ")) continue;
              const raw = l.slice(6).trim();
              if (!raw) continue;
              const parsed = JSON.parse(raw);
              if (parsed?.type === "content_block_delta" && parsed?.delta?.text) {
                controller.enqueue(line("d", parsed.delta.text));
              }
            }
          }
        } else {
          // OpenAI or OpenAI-compatible gateway
          const apiKey = process.env.OPENAI_API_KEY;
          const baseUrl = (process.env.OPENAI_BASE_URL || "https://api.openai.com/v1").replace(/\/$/, "");
          if (!apiKey) {
            throw new Error(
              "API Key AI belum diatur. Tambahkan OPENAI_API_KEY (atau GEMINI_API_KEY / ANTHROPIC_API_KEY) di Vercel Environment Variables.",
            );
          }
          const resp = await fetch(`${baseUrl}/chat/completions`, {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
              Authorization: `Bearer ${apiKey}`,
            },
            signal: request.signal,
            body: JSON.stringify({
              model: target.slug,
              stream: true,
              messages: [
                { role: "system", content: system },
                ...body.messages.map((m) =>
                  m.role === "assistant"
                    ? { role: "assistant", content: m.text }
                    : {
                        role: "user",
                        content: [
                          { type: "text", text: m.text || "(tanpa teks)" },
                          ...(m.images ?? []).map((img) => ({
                            type: "image_url",
                            image_url: { url: `data:${img.mimeType};base64,${img.data}` },
                          })),
                        ],
                      },
                ),
              ],
            }),
          });
          if (!resp.ok || !resp.body) throw new Error(`OpenAI API error (${resp.status})`);
          const reader = resp.body.getReader();
          const decoder = new TextDecoder();
          let buf = "";
          while (true) {
            const { done, value } = await reader.read();
            if (done) break;
            buf += decoder.decode(value, { stream: true });
            const lines = buf.split("\n");
            buf = lines.pop() ?? "";
            for (const l of lines) {
              if (!l.startsWith("data: ")) continue;
              const raw = l.slice(6).trim();
              if (!raw || raw === "[DONE]") continue;
              const parsed = JSON.parse(raw);
              const delta = parsed?.choices?.[0]?.delta?.content;
              if (typeof delta === "string" && delta) controller.enqueue(line("d", delta));
            }
          }
        }
      } catch (err) {
        if (!request.signal.aborted) {
          const msg = err instanceof Error ? err.message : "Layanan AI sedang bermasalah.";
          controller.enqueue(line("e", msg));
        }
      }
      controller.close();
    },
  });

  return new Response(stream, {
    headers: {
      "Content-Type": "application/x-ndjson; charset=utf-8",
      "Cache-Control": "no-store",
    },
  });
}
