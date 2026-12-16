import { useState } from "react";
import { useTranslation } from "react-i18next";
import { LuCheck, LuCopy, LuMail, LuPhone, LuSend } from "react-icons/lu";
import { Reveal } from "./Section";
import { profile, socials } from "../data/content";

export default function Contact({ onContactClick }: { onContactClick: () => void }) {
  const { t } = useTranslation();
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      window.location.href = `mailto:${profile.email}`;
    }
  };

  return (
    <section id="contact" className="border-t border-zinc-200/70 pt-20 sm:pt-28 dark:border-white/[0.06]">
      <div className="container-page">
        <Reveal className="card relative overflow-hidden p-8 sm:p-12">
          <div aria-hidden className="bg-grid pointer-events-none absolute inset-0 [mask-image:linear-gradient(to_bottom,black,transparent_80%)]" />
          <div aria-hidden className="pointer-events-none absolute -end-24 -top-24 size-72 rounded-full bg-accent-400/20 blur-3xl dark:bg-accent-500/10" />

          <div className="relative grid gap-10 lg:grid-cols-[1.3fr_1fr] lg:items-end">
            <div>
              <span className="font-mono text-xs tracking-wider text-accent-600 uppercase dark:text-accent-400">
                {t("contact.eyebrow")} / {t("nav.contact")}
              </span>
              <h2 className="mt-4 text-3xl font-semibold tracking-tight text-balance sm:text-5xl">{t("contact.title")}</h2>
              <p className="mt-4 max-w-lg text-zinc-600 dark:text-zinc-400">{t("contact.subtitle")}</p>
              <div className="mt-8 flex flex-wrap gap-3">
                <button onClick={onContactClick} className="btn-primary">
                  <LuSend className="size-4 rtl:-scale-x-100" />
                  {t("contact.write")}
                </button>
                <button onClick={copy} className="btn-ghost" aria-live="polite">
                  {copied ? <LuCheck className="size-4 text-emerald-500" /> : <LuCopy className="size-4" />}
                  {copied ? t("contact.copied") : t("contact.copy")}
                </button>
              </div>
            </div>

            <dl className="space-y-4 text-sm">
              <div className="flex items-start gap-3">
                <LuMail aria-hidden className="mt-0.5 size-4 text-zinc-400" />
                <div>
                  <dt className="font-mono text-[11px] tracking-wide text-zinc-500 uppercase">{t("contact.email_label")}</dt>
                  <dd>
                    <a href={`mailto:${profile.email}`} className="text-zinc-900 underline decoration-zinc-300 underline-offset-4 hover:decoration-accent-500 dark:text-zinc-100 dark:decoration-zinc-600">
                      {profile.email}
                    </a>
                  </dd>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <LuPhone aria-hidden className="mt-0.5 size-4 text-zinc-400" />
                <div>
                  <dt className="font-mono text-[11px] tracking-wide text-zinc-500 uppercase">{t("contact.phone_label")}</dt>
                  {profile.phones.map((p) => (
                    <dd key={p} dir="ltr" className="text-zinc-900 rtl:text-end dark:text-zinc-100">
                      <a href={`tel:${p.replace(/\s/g, "")}`} className="hover:text-accent-600 dark:hover:text-accent-400">{p}</a>
                    </dd>
                  ))}
                </div>
              </div>
            </dl>
          </div>
        </Reveal>
      </div>

      <footer className="container-page flex flex-col-reverse items-center justify-between gap-4 py-10 text-sm text-zinc-500 sm:flex-row">
        <p>© {new Date().getFullYear()} {t("hero.name")}. {t("contact.rights")}</p>
        <ul className="flex items-center gap-1">
          {socials.map(({ label, href, icon: Icon }) => (
            <li key={label}>
              <a
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className="inline-flex size-9 items-center justify-center rounded-full transition-colors hover:bg-zinc-900/5 hover:text-zinc-900 dark:hover:bg-white/10 dark:hover:text-white"
              >
                <Icon className="size-4" />
              </a>
            </li>
          ))}
        </ul>
      </footer>
    </section>
  );
}
