import styles from "./NoteToc.module.scss";

export interface TocHeading {
  id: string;
  text: string;
  level: 2 | 3;
}

export interface NoteTocProps {
  label: string;
  headings: TocHeading[];
}

/** "On this page" list, pinned beside the note on wide screens. */
export function NoteToc({ label, headings }: NoteTocProps) {
  if (headings.length === 0) return null;

  return (
    <nav className={styles.toc} aria-label={label}>
      <p className={styles.label}>{label}</p>
      <ul>
        {headings.map((heading) => (
          <li key={heading.id} data-level={heading.level}>
            <a href={`#${heading.id}`}>{heading.text}</a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
