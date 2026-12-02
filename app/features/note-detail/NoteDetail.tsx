import { Link } from "react-router";
import { Section } from "~/components/layout/Section/Section";
import { MonoLabel } from "~/components/ui/MonoLabel/MonoLabel";
import { Pager, type PagerLink } from "~/components/ui/Pager/Pager";
import { Tag } from "~/components/ui/Tag/Tag";
import type { NoteDetailCopy, NoteMeta } from "~/content/types";
import styles from "./NoteDetail.module.scss";
import { NoteToc, type TocHeading } from "./NoteToc";

export interface NoteDetailProps {
  copy: NoteDetailCopy;
  note: NoteMeta & { readingMinutes: number; html: string; headings: TocHeading[] };
  newer: PagerLink | null;
  older: PagerLink | null;
}

/** A note: breadcrumb, header, prose column, sticky contents (≥1280px) and newer/older links. */
export function NoteDetail({ copy, note, newer, older }: NoteDetailProps) {
  return (
    <Section id="note" aria-labelledby="note-title">
      <nav aria-label={copy.breadcrumbLabel} className={styles.breadcrumb}>
        <ol>
          <li>
            <Link viewTransition to="/notes">
              {copy.breadcrumbRoot}
            </Link>
          </li>
          <li aria-current="page">{note.title}</li>
        </ol>
      </nav>

      <div className={styles.layout}>
        <article>
          <header className={styles.header}>
            {note.draft && <p className={styles.draft}>{copy.draftBadge}</p>}
            <MonoLabel>
              {note.series} · {note.date} · {note.readingMinutes} {copy.readTime}
            </MonoLabel>
            <h1 id="note-title" className={styles.title}>
              {note.title}
            </h1>
            {note.tags.length > 0 && (
              <ul className={styles.tags} aria-label="Tags">
                {note.tags.map((tag) => (
                  <li key={tag}>
                    <Tag>{tag}</Tag>
                  </li>
                ))}
              </ul>
            )}
          </header>
          <div className="prose" dangerouslySetInnerHTML={{ __html: note.html }} />
          <Pager previous={newer} next={older} previousLabel={copy.newer} nextLabel={copy.older} />
        </article>
        <NoteToc label={copy.tocLabel} headings={note.headings} />
      </div>
    </Section>
  );
}
