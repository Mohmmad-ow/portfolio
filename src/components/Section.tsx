import type { ReactNode } from "react";
import { motion } from "framer-motion";

type SectionProps = {
  id: string;
  eyebrow: string;
  title: string;
  subtitle?: string;
  children: ReactNode;
};

export function Reveal({ children, delay = 0, className }: { children: ReactNode; delay?: number; className?: string }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.5, delay, ease: [0.21, 0.6, 0.35, 1] }}
    >
      {children}
    </motion.div>
  );
}

export default function Section({ id, eyebrow, title, subtitle, children }: SectionProps) {
  return (
    <section id={id} className="border-t border-zinc-200/70 py-20 sm:py-28 dark:border-white/[0.06]">
      <div className="container-page">
        <Reveal className="mb-12 grid gap-3 sm:mb-16 md:grid-cols-[180px_1fr] md:gap-8">
          <span className="font-mono text-xs tracking-wider text-accent-600 uppercase dark:text-accent-400">
            {eyebrow} / {title}
          </span>
          <div>
            <h2 className="text-3xl font-semibold tracking-tight text-balance sm:text-4xl">{title}</h2>
            {subtitle && (
              <p className="mt-3 max-w-2xl text-zinc-600 dark:text-zinc-400">{subtitle}</p>
            )}
          </div>
        </Reveal>
        {children}
      </div>
    </section>
  );
}
