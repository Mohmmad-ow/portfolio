import { useTranslation } from "react-i18next";
import Section, { Reveal } from "./Section";
import { skillGroups } from "../data/content";

export default function Skills() {
  const { t } = useTranslation();

  return (
    <Section id="skills" eyebrow={t("skills.eyebrow")} title={t("skills.title")} subtitle={t("skills.subtitle")}>
      <div className="grid gap-px overflow-hidden rounded-2xl border border-zinc-200/80 bg-zinc-200/80 sm:grid-cols-2 lg:grid-cols-3 dark:border-white/[0.08] dark:bg-white/[0.08]">
        {skillGroups.map((group, i) => (
          <Reveal key={group.key} delay={i * 0.04} className="bg-white p-6 dark:bg-ink-900">
            <h3 className="font-mono text-xs tracking-wider text-zinc-500 uppercase">{t(`skills.groups.${group.key}`)}</h3>
            <ul className="mt-5 grid grid-cols-2 gap-x-4 gap-y-3">
              {group.skills.map(({ label, icon: Icon }) => (
                <li key={label} className="flex items-center gap-2.5 text-sm text-zinc-800 dark:text-zinc-200">
                  <Icon aria-hidden className="size-4 shrink-0 text-zinc-500 dark:text-zinc-400" />
                  <span dir="ltr">{label}</span>
                </li>
              ))}
            </ul>
          </Reveal>
        ))}
        <div className="hidden bg-grid bg-white sm:block dark:bg-ink-900" aria-hidden />
      </div>
    </Section>
  );
}
