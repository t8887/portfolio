import type { Project } from "~/content/types";

export type KindFilter = "all" | Project["kind"];

export interface ProjectFilters {
  kind: KindFilter;
  tags: string[];
}

/** Stack entries that are still placeholders never become filter chips. */
const isRealTag = (tag: string) => !tag.startsWith("TODO");

/** Every distinct stack tag, sorted, for the filter chips. */
export function collectTags(projects: Project[]): string[] {
  const tags = new Set(projects.flatMap((project) => project.stack).filter(isRealTag));
  return [...tags].sort((a, b) => a.localeCompare(b));
}

/** Reads `?kind=client&tag=AWS+Lambda&tag=Node.js`. Unknown values are ignored. */
export function parseFilters(params: URLSearchParams, knownTags: string[]): ProjectFilters {
  const kind = params.get("kind");
  return {
    kind: kind === "client" || kind === "personal" ? kind : "all",
    tags: params.getAll("tag").filter((tag) => knownTags.includes(tag)),
  };
}

export function toSearchParams({ kind, tags }: ProjectFilters): URLSearchParams {
  const params = new URLSearchParams();
  if (kind !== "all") params.set("kind", kind);
  tags.forEach((tag) => params.append("tag", tag));
  return params;
}

/** A project matches when its kind fits and it uses every selected tag. */
export function filterProjects(projects: Project[], { kind, tags }: ProjectFilters): Project[] {
  return projects.filter(
    (project) =>
      (kind === "all" || project.kind === kind) && tags.every((tag) => project.stack.includes(tag)),
  );
}
