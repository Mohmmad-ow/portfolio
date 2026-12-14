import { useTranslation } from "react-i18next";
import { motion } from "framer-motion";
import { LuArrowUpRight, LuDownload } from "react-icons/lu";
import avatar from "../assets/hero/avatar.jpg";
import resume from "../assets/CV/resume.pdf";
import { socials } from "../data/content";

type NowItem = { label: string; value: string };

const fade = (delay: number) => ({
  initial: { opacity: 0, y: 14 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.55, delay, ease: [0.21, 0.6, 0.35, 1] as const },
});

export default function Hero({ onContactClick }: { onContactClick: () => void }) {
  const { t } = useTranslation();
  const now = t("hero.now", { returnObjects: true }) as NowItem[];

  return (
    <section id="top" className="relative overflow-hidden pt-32 pb-20 sm:pt-40 sm:pb-28">
      <div aria-hidden className="bg-grid pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_at_top,black_30%,transparent_75%)]" />
      <div aria-hidden className="pointer-events-none absolute -top-40 start-1/2 h-[480px] w-[720px] -translate-x-1/2 rounded-full bg-accent-400/15 blur-3xl rtl:translate-x-1/2 dark:bg-accent-500/10" />

      <div className="container-page relative grid items-center gap-14 lg:grid-cols-[1.25fr_1fr] lg:gap-16">
        <div>
          <motion.p {...fade(0)} className="inline-flex items-center gap-2 rounded-full border border-zinc-200 bg-white/70 py-1 ps-2 pe-3 text-xs font-medium text-zinc-700 backdrop-blur dark:border-white/10 dark:bg-white/[0.04] dark:text-zinc-300">
            <span className="relative flex size-2">
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-emerald-400 opacity-60 motion-reduce:animate-none" />
              <span className="relative inline-flex size-2 rounded-full bg-emerald-500" />
            </span>
            {t("hero.role")}
          </motion.p>

          <motion.h1 {...fade(0.05)} className="mt-6 text-5xl font-semibold tracking-tight sm:text-6xl lg:text-7xl">
            {t("hero.name")}
          </motion.h1>

          <motion.p {...fade(0.1)} className="mt-5 max-w-xl text-2xl leading-snug font-medium tracking-tight text-balance text-zinc-800 sm:text-[1.75rem] dark:text-zinc-200">
            {t("hero.tagline")}
          </motion.p>

          <motion.p {...fade(0.15)} className="mt-5 max-w-xl text-base leading-relaxed text-zinc-600 dark:text-zinc-400">
            {t("hero.intro")}
          </motion.p>

          <motion.div {...fade(0.2)} className="mt-8 flex flex-wrap items-center gap-3">
            <button onClick={onContactClick} className="btn-primary">
              {t("hero.contact")}
              <LuArrowUpRight className="size-4 rtl:-scale-x-100" />
            </button>
            <a href={resume} download="Mohammed-Baqir-CV.pdf" className="btn-ghost">
              <LuDownload className="size-4" />
              {t("hero.cv")}
            </a>
          </motion.div>

          <motion.ul {...fade(0.25)} className="mt-8 flex items-center gap-1">
            {socials.map(({ label, href, icon: Icon }) => (
              <li key={label}>
                <a
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="inline-flex size-10 items-center justify-center rounded-full text-zinc-500 transition-colors hover:bg-zinc-900/5 hover:text-zinc-900 dark:text-zinc-400 dark:hover:bg-white/10 dark:hover:text-white"
                >
                  <Icon className="size-[18px]" />
                </a>
              </li>
            ))}
          </motion.ul>
        </div>

        <motion.div {...fade(0.15)} className="mx-auto w-full max-w-sm lg:max-w-none">
          <div className="card overflow-hidden p-2 shadow-xl shadow-zinc-900/5 dark:shadow-black/40">
            <div className="relative aspect-[4/4.2] overflow-hidden rounded-xl">
              <img src={avatar} alt={t("hero.photo_alt")} className="size-full object-cover object-[50%_30%]" />
              <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-black/50 to-transparent" />
            </div>
            <dl className="divide-y divide-zinc-200/80 px-3 pt-2 dark:divide-white/[0.06]">
              <dt className="sr-only">{t("hero.now_title")}</dt>
              {now.map((item) => (
                <div key={item.label} className="grid grid-cols-[92px_1fr] gap-3 py-2.5 text-sm">
                  <dt className="font-mono text-[11px] tracking-wide text-zinc-500 uppercase">{item.label}</dt>
                  <dd className="text-zinc-800 dark:text-zinc-200">{item.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
