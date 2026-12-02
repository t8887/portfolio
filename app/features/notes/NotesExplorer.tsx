import { useSearchParams } from "react-router";
import { Button } from "~/components/ui/Button/Button";
import type { NotesPageCopy, NoteSeries } from "~/content/types";
import {
  collectNoteTags,
  filterNotes,
  noteFiltersToParams,
  parseNoteFilters,
  type NoteFilters,
} from "~/lib/filter-notes";
import { NoteList, type NoteListItem } from "./NoteList";
import styles from "./NotesExplorer.module.scss";

export interface NotesExplorerProps {
  copy: NotesPageCopy;
  notes: NoteListItem[];
}

/** Search box + tag chips over the note list. Filters live in the URL (?q=…&tag=…). */
export function NotesExplorer({ copy, notes }: NotesExplorerProps) {
  const [params, setParams] = useSearchParams();
  const allTags = collectNoteTags(notes);
  const seriesOptions = copy.series.filter((series) => notes.some((note) => note.series === series));
  const filters = parseNoteFilters(params, allTags, seriesOptions);
  const visible = filterNotes(notes, filters);

  const update = (next: NoteFilters) =>
    setParams(noteFiltersToParams(next), { replace: true, preventScrollReset: true });

  if (notes.length === 0) return <p className={styles.none}>{copy.noneTitle}</p>;

  return (
    <>
      <div className={styles.controls}>
        <label className={styles.search}>
          <span className={styles.searchLabel}>{copy.searchLabel}</span>
          <input
            type="search"
            className={styles.input}
            value={filters.query}
            placeholder={copy.searchPlaceholder}
            onChange={(event) => update({ ...filters, query: event.target.value })}
          />
        </label>
        {seriesOptions.length > 1 && (
          <div className={styles.segmented} role="group" aria-label={copy.seriesLabel}>
            {(["", ...seriesOptions] as (NoteSeries | "")[]).map((series) => (
              <button
                key={series || "all"}
                type="button"
                className={styles.segment}
                aria-pressed={filters.series === series}
                onClick={() => update({ ...filters, series })}
              >
                {series || copy.allSeriesLabel}
              </button>
            ))}
          </div>
        )}
        <div className={styles.tags} role="group" aria-label={copy.tagsLabel}>
          {allTags.map((tag) => (
            <button
              key={tag}
              type="button"
              className={styles.chip}
              aria-pressed={filters.tags.includes(tag)}
              onClick={() =>
                update({
                  ...filters,
                  tags: filters.tags.includes(tag)
                    ? filters.tags.filter((item) => item !== tag)
                    : [...filters.tags, tag],
                })
              }
            >
              {tag}
            </button>
          ))}
        </div>
      </div>

      {visible.length > 0 ? (
        <NoteList notes={visible} readTime={copy.readTime} />
      ) : (
        <div className={styles.empty}>
          <h2 className={styles.emptyTitle}>{copy.emptyTitle}</h2>
          <p>{copy.emptyHint}</p>
          <Button variant="ghost" size="sm" onClick={() => update({ query: "", series: "", tags: [] })}>
            {copy.clearLabel}
          </Button>
        </div>
      )}
    </>
  );
}
