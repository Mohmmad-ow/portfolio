import { useTranslation } from "react-i18next";
import clsx from "clsx";
import { LuArrowUpRight } from "react-icons/lu";
import { SiGithub } from "react-icons/si";
import Section, { Reveal } from "./Section";
import { projects, type Project } from "../data/content";

function ProjectCard({ project, large }: { project: Project; large?: boolean }) {
  const { t } = useTranslation();
  const Icon = project.icon;
  const title = t(`projects.items.${project.id}.title`);

  return (
    <article className="card group relative flex h-full flex-col overflow-hidden transition-[border-color,transform] duration-300 hover:-translate-y-0.5 hover:border-zinc-300 dark:hover:border-white/20">
      {large && (
        <div className="bg-grid relative h-40 overflow-hidden border-b border-zinc-200/80 dark:border-white/[0.06]">
          <div
            aria-hidden
            className="absolute -end-10 -top-16 size-64 rounded-full opacity-40 blur-3xl transition-opacity duration-500 group-hover:opacity-70 dark:opacity-25 dark:group-hover:opacity-45"
            style={{ background: `oklch(0.72 0.15 ${project.hue})` }}
          />
          <span className="absolute start-5 top-4 font-mono text-xs text-zinc-500" dir="ltr">
            ~/{project.slug}
          </span>
          <Icon aria-hidden className="absolute end-6 bottom-5 size-14 text-zinc-900/80 transition-transform duration-500 group-hover:scale-110 dark:text-white/80" />
        </div>
      )}

      <div className={clsx("flex flex-1 flex-col", large ? "p-6" : "p-5")}>
        <div className="flex items-start justify-between gap-3">
          <h3 className={clsx("font-semibold tracking-tight", large ? "text-xl" : "text-lg")}>
            {!large && <Icon aria-hidden className="me-2 mb-0.5 inline size-4 text-zinc-400" />}
            {title}
          </h3>
          {project.inProgress && (
            <span className="shrink-0 rounded-full bg-amber-500/10 px-2 py-0.5 text-[11px] font-medium text-amber-700 dark:text-amber-300">
              {t("projects.in_progress")}
            </span>
          )}
        </div>
        <p className={clsx("mt-2 leading-relaxed text-zinc-600 dark:text-zinc-400", large ? "text-[15px]" : "text-sm")}>
          {t(`projects.items.${project.id}.description`)}
        </p>

        <ul className="mt-5 flex flex-wrap gap-1.5">
          {project.tags.map((tag) => (
            <li key={tag} className="chip">{tag}</li>
          ))}
        </ul>

        {project.repo && (
          <div className="mt-auto pt-5">
            <a
              href={project.repo}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-zinc-700 transition-colors after:absolute after:inset-0 hover:text-accent-600 dark:text-zinc-300 dark:hover:text-accent-400"
              aria-label={`${title}: ${t("projects.code")}`}
            >
              <SiGithub className="size-4" />
              {t("projects.code")}
              <LuArrowUpRight className="size-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 rtl:-scale-x-100" />
            </a>
          </div>
        )}
      </div>
    </article>
  );
}

export default function Projects() {
  const { t } = useTranslation();
  const featured = projects.filter((p) => p.featured);
  const rest = projects.filter((p) => !p.featured);

  return (
    <Section id="projects" eyebrow={t("projects.eyebrow")} title={t("projects.title")} subtitle={t("projects.subtitle")}>
      <div className="grid gap-5 md:grid-cols-2">
        {featured.map((p, i) => (
          <Reveal key={p.id} delay={(i % 2) * 0.06}>
            <ProjectCard project={p} large />
          </Reveal>
        ))}
      </div>

      <h3 className="mt-16 mb-5 font-mono text-xs tracking-wider text-zinc-500 uppercase">{t("projects.more")}</h3>
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {rest.map((p, i) => (
          <Reveal key={p.id} delay={i * 0.05}>
            <ProjectCard project={p} />
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
