export const config = { runtime: "edge" };

export default async function handler(request: Request) {
  const forwarded = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim();
  const ip = request.headers.get("x-real-ip") ?? forwarded ?? "";
  const headers = { "Cache-Control": "private, no-store" };
  const lookup = /^[0-9a-fA-F.:]{3,45}$/.test(ip)
    ? `https://ipapi.co/${ip}/json/`
    : "https://ipapi.co/json/";
  try {
    const resp = await fetch(lookup, { signal: AbortSignal.timeout(4000) });
    if (resp.ok) {
      const geo: unknown = await resp.json();
      if (geo && typeof geo === "object" && "ip" in geo && !("error" in geo)) {
        return Response.json(geo, { headers });
      }
    }
  } catch {
    // fallback below
  }
  return Response.json(
    { ip: ip || "Tidak diketahui", city: "", region: "", country_name: "", org: "" },
    { headers },
  );
}
