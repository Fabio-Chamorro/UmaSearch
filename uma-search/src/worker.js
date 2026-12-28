export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    if (url.pathname === "/api/umas" && request.method === "GET") {
      const { results } = await env.DB.prepare(
        "SELECT id, name, birth, height, dorm, speed, stamina, power, guts, wit FROM uma ORDER BY name"
      ).all();

      return Response.json(results);
    }

    if (url.pathname === ("/api/uma") && request.method === "GET") {
      // Handle the API request for fetching a specific UMA
        const id = url.searchParams.get("id");

        if (!id) {
          return Response.json({ error: "id query parameter is required" }, { status: 400 });
        }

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

    if (url.pathname.startsWith("/api/")) {
      return Response.json({ error: "Not found", path: url.pathname }, { status: 404 });
    }

    return env.ASSETS.fetch(request);
  },
};