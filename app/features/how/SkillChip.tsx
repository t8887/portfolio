import { Link } from "react-router";
import { Tag } from "~/components/ui/Tag/Tag";
import { Tooltip } from "~/components/ui/Tooltip/Tooltip";
import type { Skill } from "~/content/types";
import styles from "./SkillChip.module.scss";

export interface SkillChipProps {
  skill: Skill;
  /** slug → display title, for the "Used in" links. */
  titles: Record<string, string>;
  usedInLabel: string;
  /** Show usage inline instead of in a tooltip. */
  inline: boolean;
}

/** A skill chip. Its projects appear in a tooltip, or inline when the toggle is on. */
export function SkillChip({ skill, titles, usedInLabel, inline }: SkillChipProps) {
  const projects = skill.usedIn.filter((slug) => titles[slug]);
  const links = projects.map((slug, index) => (
    <span key={slug}>
      {index > 0 && ", "}
      <Link viewTransition to={`/projects/${slug}`}>
        {titles[slug]}
      </Link>
    </span>
  ));
  const usage = (
    <>
      {usedInLabel}: {links}
    </>
  );

  if (projects.length === 0) return <Tag>{skill.name}</Tag>;
  if (inline) {
    return (
      <span className={styles.inline}>
        <Tag>{skill.name}</Tag>
        <span className={styles.usage}>{usage}</span>
      </span>
    );
  }
  return (
    <Tooltip content={usage}>
      <Tag>{skill.name}</Tag>
    </Tooltip>
  );
}
