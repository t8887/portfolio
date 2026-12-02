import { Link } from "react-router";
import { Reveal } from "~/components/motion/Reveal/Reveal";
import { MonoLabel } from "~/components/ui/MonoLabel/MonoLabel";
import { Tag } from "~/components/ui/Tag/Tag";
import type { NoteMeta } from "~/content/types";
import styles from "./NoteList.module.scss";

export interface NoteListItem extends NoteMeta {
  slug: string;
  readingMinutes: number;
}

export interface NoteListProps {
  notes: NoteListItem[];
  /** e.g. "min read" */
  readTime: string;
}

/** Rows of: mono date · serif title · summary · tags · read time. */
export function NoteList({ notes, readTime }: NoteListProps) {
  return (
    <ul className={styles.list}>
      {notes.map((note) => (
        <li key={note.slug} className={styles.item}>
          <Reveal>
            <Link viewTransition to={`/notes/${note.slug}`} className={styles.link}>
              <MonoLabel className={styles.meta}>
                <span>{note.date}</span>
                <span>
                  {note.readingMinutes} {readTime}
                </span>
              </MonoLabel>
              <div className={styles.text}>
                <MonoLabel className={styles.series}>{note.series}</MonoLabel>
                <h2 className={styles.title}>{note.title}</h2>
                <p className={styles.summary}>{note.summary}</p>
                {note.tags.length > 0 && (
                  <ul className={styles.tags} aria-label="Tags">
                    {note.tags.map((tag) => (
                      <li key={tag}>
                        <Tag>{tag}</Tag>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </Link>
          </Reveal>
        </li>
      ))}
    </ul>
  );
}
