import { useEffect, useRef, useState } from "react";
import { useForm } from "react-hook-form";
import { useTranslation } from "react-i18next";
import { AnimatePresence, motion } from "framer-motion";
import emailjs from "@emailjs/browser";
import { LuCheck, LuX } from "react-icons/lu";
import clsx from "clsx";
import { profile } from "../data/content";

interface ContactFormData {
  name: string;
  email: string;
  messageType: string;
  message: string;
}

// EmailJS public identifiers (safe to ship to the browser).
const EMAILJS = {
  serviceId: "service_ykv1e38",
  templateId: "template_fefw2pf",
  publicKey: "p5hvrTJHMKlHpbRVr",
};

const field =
  "w-full rounded-lg border border-zinc-300 bg-white px-3.5 py-2.5 text-sm text-zinc-900 placeholder:text-zinc-400 transition-colors focus:border-accent-500 focus:ring-2 focus:ring-accent-500/20 focus:outline-none dark:border-white/10 dark:bg-ink-850 dark:text-zinc-100";

export default function ContactModal({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) {
  const { t } = useTranslation();
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");
  const firstField = useRef<HTMLInputElement | null>(null);
  const { register, handleSubmit, reset, formState: { errors } } = useForm<ContactFormData>({
    defaultValues: { messageType: "job_request" },
  });
  const { ref: nameRef, ...nameField } = register("name", { required: true });

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    setTimeout(() => firstField.current?.focus(), 50);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [isOpen, onClose]);

  const onSubmit = async (data: ContactFormData) => {
    setStatus("sending");
    try {
      await emailjs.send(
        EMAILJS.serviceId,
        EMAILJS.templateId,
        {
          from_name: data.name,
          from_email: data.email,
          message_type: data.messageType,
          message: data.message,
          to_email: profile.email,
        },
        EMAILJS.publicKey
      );
      setStatus("success");
      reset();
      setTimeout(() => {
        onClose();
        setStatus("idle");
      }, 2200);
    } catch (error) {
      console.error("EmailJS error:", error);
      setStatus("error");
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="fixed inset-0 z-50 flex items-end justify-center bg-black/40 p-0 backdrop-blur-sm sm:items-center sm:p-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onMouseDown={(e) => e.target === e.currentTarget && onClose()}
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="contact-title"
            initial={{ opacity: 0, y: 24, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 24, scale: 0.98 }}
            transition={{ duration: 0.22, ease: "easeOut" }}
            className="relative w-full max-w-lg rounded-t-2xl border border-zinc-200 bg-paper-50 p-6 shadow-2xl sm:rounded-2xl sm:p-8 dark:border-white/10 dark:bg-ink-900"
          >
            <button
              onClick={onClose}
              aria-label={t("contact_form.close")}
              className="absolute end-4 top-4 inline-flex size-9 cursor-pointer items-center justify-center rounded-full text-zinc-500 hover:bg-zinc-900/5 hover:text-zinc-900 dark:hover:bg-white/10 dark:hover:text-white"
            >
              <LuX className="size-5" />
            </button>

            <h2 id="contact-title" className="text-2xl font-semibold tracking-tight">{t("contact_form.title")}</h2>
            <p className="mt-1 text-sm text-zinc-500">{t("contact_form.subtitle")}</p>

            {status === "success" ? (
              <div className="flex flex-col items-center py-12 text-center" role="status">
                <span className="flex size-12 items-center justify-center rounded-full bg-emerald-500/10 text-emerald-600 dark:text-emerald-400">
                  <LuCheck className="size-6" />
                </span>
                <p className="mt-4 text-zinc-700 dark:text-zinc-300">{t("contact_form.success")}</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit(onSubmit)} className="mt-6 space-y-4" noValidate>
                <div className="grid gap-4 sm:grid-cols-2">
                  <label className="block">
                    <span className="mb-1.5 block text-sm font-medium">{t("contact_form.name")}</span>
                    <input
                      {...nameField}
                      ref={(el) => { nameRef(el); firstField.current = el; }}
                      type="text"
                      autoComplete="name"
                      aria-invalid={!!errors.name}
                      className={clsx(field, errors.name && "border-red-500")}
                    />
                    {errors.name && <span className="mt-1 block text-xs text-red-600 dark:text-red-400">{t("contact_form.name_required")}</span>}
                  </label>
                  <label className="block">
                    <span className="mb-1.5 block text-sm font-medium">{t("contact_form.email")}</span>
                    <input
                      {...register("email", { required: true, pattern: /^\S+@\S+\.\S+$/ })}
                      type="email"
                      dir="ltr"
                      autoComplete="email"
                      aria-invalid={!!errors.email}
                      className={clsx(field, "rtl:text-end", errors.email && "border-red-500")}
                    />
                    {errors.email && <span className="mt-1 block text-xs text-red-600 dark:text-red-400">{t("contact_form.email_required")}</span>}
                  </label>
                </div>

                <label className="block">
                  <span className="mb-1.5 block text-sm font-medium">{t("contact_form.message_type")}</span>
                  <select {...register("messageType")} className={field}>
                    <option value="job_request">{t("contact_form.job_request")}</option>
                    <option value="collaboration">{t("contact_form.collaboration")}</option>
                    <option value="question">{t("contact_form.question")}</option>
                    <option value="other">{t("contact_form.other")}</option>
                  </select>
                </label>

                <label className="block">
                  <span className="mb-1.5 block text-sm font-medium">{t("contact_form.message")}</span>
                  <textarea
                    {...register("message", { required: true })}
                    rows={5}
                    aria-invalid={!!errors.message}
                    className={clsx(field, "resize-y", errors.message && "border-red-500")}
                  />
                  {errors.message && <span className="mt-1 block text-xs text-red-600 dark:text-red-400">{t("contact_form.message_required")}</span>}
                </label>

                {status === "error" && (
                  <p role="alert" className="rounded-lg bg-red-500/10 px-3 py-2 text-sm text-red-700 dark:text-red-300">
                    {t("contact_form.error")}
                  </p>
                )}

                <div className="flex items-center justify-end gap-3 pt-2">
                  <button type="button" onClick={onClose} className="btn-ghost">{t("contact_form.close")}</button>
                  <button type="submit" disabled={status === "sending"} className="btn-primary">
                    {status === "sending" ? t("contact_form.sending") : t("contact_form.send")}
                  </button>
                </div>
              </form>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
