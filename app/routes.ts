import { type RouteConfig, index, route } from "@react-router/dev/routes";

/** The full URL map of the site. Add a page here, then create its file in app/routes/. */
export default [
  index("routes/home.tsx"),
  route("projects", "routes/projects.tsx"),
  route("projects/:slug", "routes/project-detail.tsx"),
  route("notes", "routes/notes.tsx"),
  route("notes/:slug", "routes/note-detail.tsx"),
] satisfies RouteConfig;
