import { useTranslation } from "react-i18next";
import Section, { Reveal } from "./Section";
import { experienceTags } from "../data/content";

type Item = { role: string; org: string; date: string; summary: string; points: string[] };

export default function Experience() {
  const { t } = useTranslation();
  const items = t("experience.items", { returnObjects: true }) as Item[];

  return (
    <Section id="experience" eyebrow={t("experience.eyebrow")} title={t("experience.title")} subtitle={t("experience.subtitle")}>
      <ol className="relative">
        {items.map((item, i) => (
          <li key={item.org} className="pb-14 last:pb-0">
            <Reveal delay={i * 0.05} className="grid gap-4 md:grid-cols-[180px_1fr] md:gap-8">
              <div className="font-mono text-sm text-zinc-500 md:pt-1">{item.date}</div>
              <div className="relative border-s border-zinc-200 ps-6 md:ps-8 dark:border-white/10">
                <span
                  aria-hidden
                  className={
                    "absolute -start-[5px] top-2 size-[9px] rounded-full ring-4 ring-paper-50 dark:ring-ink-950 " +
                    (i === 0 ? "bg-accent-500" : "bg-zinc-300 dark:bg-zinc-600")
                  }
                />
                <h3 className="text-xl font-semibold tracking-tight">
                  {item.role}
                  <span className="text-zinc-400 dark:text-zinc-500"> · </span>
                  <span className="text-zinc-600 dark:text-zinc-300">{item.org}</span>
                </h3>
                <p className="mt-1.5 text-zinc-600 dark:text-zinc-400">{item.summary}</p>
                <ul className="mt-5 space-y-3">
                  {item.points.map((p) => (
                    <li key={p} className="relative ps-5 leading-relaxed text-zinc-700 dark:text-zinc-300">
                      <span aria-hidden className="absolute start-0 top-[0.7em] h-px w-2.5 bg-accent-500" />
                      {p}
                    </li>
                  ))}
                </ul>
                <ul className="mt-6 flex flex-wrap gap-1.5">
                  {(experienceTags[i] ?? []).map((tag) => (
                    <li key={tag} className="chip">{tag}</li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </li>
        ))}
      </ol>
    </Section>
  );
}
