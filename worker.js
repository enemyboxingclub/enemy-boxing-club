export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.pathname === "/api/db-health") {
      try {
        const result = await env.DB.prepare(
          "SELECT 1 AS connected"
        ).first();

        return Response.json({
          status: "online",
          database: "connected",
          result: result
        });
      } catch (error) {
        return Response.json({
          status: "error",
          database: "disconnected"
        }, { status: 500 });
      }
    }


    if (url.pathname === "/api/health") {
      return Response.json({
        status: "online",
        service: "Enemy Boxing Club API"
      });
    }

    if (url.pathname.startsWith("/api/")) {
      return Response.json(
        { error: "Endpoint not found" },
        { status: 404 }
      );
    }

    return env.ASSETS.fetch(request);
  }
};
