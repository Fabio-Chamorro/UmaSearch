export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    if (url.pathname.startsWith("/api/")) {
      return Response.json({ ok: true, path: url.pathname });
    }

    if (url.pathname === ("/api/uma?id=*") && request.method === "GET") {
      // Handle the API request for fetching a specific UMA
        const id = url.searchParams.get("id");
        const umaData = await env.DB.prepare("SELECT * FROM uma WHERE id = ?").bind(id).first();
        if (umaData) {
            return new Response(JSON.stringify(umaData), {
                headers: { "Content-Type": "application/json" },
            });
        } else {
            return new Response(JSON.stringify({ error: "UMA not found" }), {
                status: 404,
                headers: { "Content-Type": "application/json" },
            });
        }
    }

    return env.ASSETS.fetch(request);
  },
};