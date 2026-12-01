import type { KindFilter } from "~/lib/filter-projects";
import type { ProjectsPageCopy } from "~/content/types";
import styles from "./ProjectFilters.module.scss";

export interface ProjectFiltersProps {
  copy: ProjectsPageCopy;
  kind: KindFilter;
  tags: string[];
  allTags: string[];
  onKindChange: (kind: KindFilter) => void;
  onTagToggle: (tag: string) => void;
}

const KINDS: KindFilter[] = ["all", "client", "personal"];

/** Segmented control for kind plus multi-select stack chips. Controlled: state lives in the URL. */
export function ProjectFilters({
  copy,
  kind,
  tags,
  allTags,
  onKindChange,
  onTagToggle,
}: ProjectFiltersProps) {
  return (
    <div className={styles.filters}>
      <div className={styles.segmented} role="group" aria-label={copy.kindLabel}>
        {KINDS.map((value) => (
          <button
            key={value}
            type="button"
            className={styles.segment}
            aria-pressed={kind === value}
            onClick={() => onKindChange(value)}
          >
            {copy.kinds[value]}
          </button>
        ))}
      </div>

      <div className={styles.tags} role="group" aria-label={copy.stackLabel}>
        {allTags.map((tag) => (
          <button
            key={tag}
            type="button"
            className={styles.chip}
            aria-pressed={tags.includes(tag)}
            onClick={() => onTagToggle(tag)}
          >
            {tag}
          </button>
        ))}
      </div>
    </div>
  );
}
