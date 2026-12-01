import { Reveal } from "~/components/motion/Reveal/Reveal";
import type { Principle } from "~/content/types";
import styles from "./PrincipleList.module.scss";

export interface PrincipleListProps {
  title: string;
  items: Principle[];
}

/** A numbered list of short principles. */
export function PrincipleList({ title, items }: PrincipleListProps) {
  return (
    <Reveal>
      <h3 className={styles.title}>{title}</h3>
      <ol className={styles.list}>
        {items.map((item) => (
          <li key={item.title} className={styles.item}>
            <span className={styles.text}>{item.title}</span>
            {item.detail && <span className={styles.detail}>{item.detail}</span>}
          </li>
        ))}
      </ol>
    </Reveal>
  );
}
