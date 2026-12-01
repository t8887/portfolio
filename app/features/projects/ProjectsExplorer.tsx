import { useSearchParams } from "react-router";
import { Button } from "~/components/ui/Button/Button";
import type { Project, ProjectsPageCopy } from "~/content/types";
import {
  collectTags,
  filterProjects,
  parseFilters,
  toSearchParams,
  type KindFilter,
} from "~/lib/filter-projects";
import styles from "./ProjectsExplorer.module.scss";
import { ProjectFilters } from "./ProjectFilters";
import { ProjectGrid } from "./ProjectGrid";

export interface ProjectsExplorerProps {
  copy: ProjectsPageCopy;
  projects: Project[];
}

/** Filterable project grid. Filters live in the URL (?kind=client&tag=AWS) so a view can be shared. */
export function ProjectsExplorer({ copy, projects }: ProjectsExplorerProps) {
  const [params, setParams] = useSearchParams();
  const allTags = collectTags(projects);
  const filters = parseFilters(params, allTags);
  const visible = filterProjects(projects, filters);

  const update = (next: typeof filters) =>
    setParams(toSearchParams(next), { replace: true, preventScrollReset: true });

  return (
    <>
      <ProjectFilters
        copy={copy}
        kind={filters.kind}
        tags={filters.tags}
        allTags={allTags}
        onKindChange={(kind: KindFilter) => update({ ...filters, kind })}
        onTagToggle={(tag) =>
          update({
            ...filters,
            tags: filters.tags.includes(tag)
              ? filters.tags.filter((item) => item !== tag)
              : [...filters.tags, tag],
          })
        }
      />
      {visible.length > 0 ? (
        <ProjectGrid projects={visible} />
      ) : (
        <div className={styles.empty}>
          <h3 className={styles.emptyTitle}>{copy.emptyTitle}</h3>
          <p>{copy.emptyHint}</p>
          <Button variant="ghost" size="sm" onClick={() => update({ kind: "all", tags: [] })}>
            {copy.clearLabel}
          </Button>
        </div>
      )}
    </>
  );
}
