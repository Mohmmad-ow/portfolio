import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { AnimatePresence, motion } from "framer-motion";
import clsx from "clsx";
import { LuMenu, LuMoon, LuSun, LuX } from "react-icons/lu";
import { useAppContext } from "../context/useAppContext";
import darkLogo from "../assets/nav/logo-dark.png";
import lightLogo from "../assets/nav/logo-light.png";

const links = ["experience", "projects", "skills", "contact"] as const;

export default function Navbar() {
  const { theme, toggleTheme, toggleLanguage } = useAppContext();
  const { t } = useTranslation();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const iconButton =
    "inline-flex h-9 min-w-9 cursor-pointer items-center justify-center rounded-full px-2 text-zinc-600 transition-colors hover:bg-zinc-900/5 hover:text-zinc-900 dark:text-zinc-400 dark:hover:bg-white/10 dark:hover:text-white";

  return (
    <header
      className={clsx(
        "fixed inset-x-0 top-0 z-40 transition-[background-color,border-color] duration-300",
        scrolled || open
          ? "border-b border-zinc-200/70 bg-paper-50/80 backdrop-blur-md dark:border-white/[0.06] dark:bg-ink-950/75"
          : "border-b border-transparent"
      )}
    >
      <nav className="container-page flex h-16 items-center justify-between">
        <a href="#top" className="flex items-center" aria-label={t("nav.home")}>
          <img src={lightLogo} alt="" className="h-8 w-auto dark:hidden" />
          <img src={darkLogo} alt="" className="hidden h-8 w-auto dark:block" />
        </a>

        <div className="flex items-center gap-1">
          <ul className="me-2 hidden items-center gap-1 sm:flex">
            {links.map((l) => (
              <li key={l}>
                <a
                  href={`#${l}`}
                  className="rounded-full px-3 py-2 text-sm text-zinc-600 transition-colors hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-white"
                >
                  {t(`nav.${l}`)}
                </a>
              </li>
            ))}
          </ul>

          <button onClick={toggleLanguage} className={clsx(iconButton, "font-mono text-xs font-medium")} aria-label={t("nav.toggle_language")}>
            {t("nav.language_short")}
          </button>
          <button onClick={toggleTheme} className={iconButton} aria-label={t("nav.toggle_theme")}>
            {theme === "dark" ? <LuSun className="size-4" /> : <LuMoon className="size-4" />}
          </button>
          <button
            onClick={() => setOpen((o) => !o)}
            className={clsx(iconButton, "sm:hidden")}
            aria-label={open ? t("nav.close_menu") : t("nav.open_menu")}
            aria-expanded={open}
          >
            {open ? <LuX className="size-5" /> : <LuMenu className="size-5" />}
          </button>
        </div>
      </nav>

      <AnimatePresence initial={false}>
        {open && (
          <motion.ul
            key="mobile-menu"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="container-page overflow-hidden sm:hidden"
          >
            {links.map((l) => (
              <li key={l}>
                <a
                  href={`#${l}`}
                  onClick={() => setOpen(false)}
                  className="block border-t border-zinc-200/70 py-3 text-base text-zinc-700 dark:border-white/[0.06] dark:text-zinc-300"
                >
                  {t(`nav.${l}`)}
                </a>
              </li>
            ))}
          </motion.ul>
        )}
      </AnimatePresence>
    </header>
  );
}
