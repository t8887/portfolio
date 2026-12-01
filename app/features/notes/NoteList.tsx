import { Link } from "react-router";
import { MonoLabel } from "~/components/ui/MonoLabel/MonoLabel";
import type { NoteMeta } from "~/content/types";
import styles from "./NoteList.module.scss";

export interface NoteListItem extends NoteMeta {
  slug: string;
  readingMinutes: number;
}

export function NoteList({ notes }: { notes: NoteListItem[] }) {
  return (
    <ul className={styles.list}>
      {notes.map((note) => (
        <li key={note.slug} className={styles.item}>
          <Link to={`/notes/${note.slug}`} className={styles.link}>
            <MonoLabel>
              {note.date} · {note.readingMinutes} min
            </MonoLabel>
            <div>
              <h2 className={styles.title}>{note.title}</h2>
              <p className={styles.summary}>{note.summary}</p>
            </div>
          </Link>
        </li>
      ))}
    </ul>
  );
}
