export const config = { runtime: "edge" };

export default async function handler() {
  const aiConfigured = Boolean(
    process.env.OPENAI_API_KEY ||
      process.env.ANTHROPIC_API_KEY ||
      process.env.GEMINI_API_KEY ||
      process.env.AI_GATEWAY_API_KEY,
  );
  return Response.json({
    status: "ok",
    app: "REYDEV TOOLS",
    aiConfigured,
    version: "v4.0.0",
    timestamp: new Date().toISOString(),
  });
}
