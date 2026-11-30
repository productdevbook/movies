import { defineRouterOptions } from "hamur/app";

export default defineRouterOptions({
  scrollBehavior(_to, _from, saved) {
    if (saved) return { type: "position", x: saved.x, y: saved.y, containers: saved.containers };
    document.getElementById("app-scroller")?.scrollTo({ top: 0, behavior: "smooth" });
    return { type: "top" };
  },
});
