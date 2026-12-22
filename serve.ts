import { Elysia } from "elysia"
import { staticPlugin } from "@elysia/static"

export function startServer(port = 3000) {
  return new Elysia()
    .use(staticPlugin({
      assets: "dist",
      prefix: "/",
      indexHTML: true,
      // Dev: niente cache, così ogni rebuild è visibile con un normale F5.
      // (Il default del plugin è "public, max-age=86400" → il browser si tiene la pagina 24h.)
      directive: "no-store",
      maxAge: 0,
    }))
    .onError(({ code }) => {
      if (code === "NOT_FOUND") {
        return new Response(Bun.file("dist/404.html"), {
          status: 404,
          headers: { "Content-Type": "text/html; charset=utf-8" },
        })
      }
    })
    .listen(port)
}

if (import.meta.main) {
  startServer()
}