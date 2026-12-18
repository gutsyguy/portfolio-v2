"use client";
import { useState } from "react";
import ContactForm from "@/components/ContactForm";
import { StarIcon } from "@/components/icons";
import Modal from "@/components/Modal";
import { pillClass, PillLink } from "@/components/ui";
import { site } from "@/lib/site";

const words = ["BUILD", "SHIP", "SCALE", "REPEAT", "YALAMBER_SUBBA"];

// Two identical halves, so the loop restarts without a visible jump.
const Marquee = () => (
  <div
    className="flex h-[4.75rem] shrink-0 items-center overflow-hidden border-y border-line bg-panel"
    aria-hidden="true"
  >
    <div className="marquee flex shrink-0">
      {[...words, ...words, ...words, ...words].map((word, index) => (
        <span key={index} className="display flex items-center text-3xl">
          {word}
          <span className="px-[1.7rem] text-accent">
            <StarIcon />
          </span>
        </span>
      ))}
    </div>
  </div>
);

const Contact = () => {
  const [open, setOpen] = useState<"message" | "resume" | null>(null);
  const close = () => setOpen(null);

  return (
    <div className="flex min-h-full flex-col">
      <Marquee />
      <section className="relative flex flex-1 flex-col items-center justify-center overflow-hidden px-6 py-12 text-center">
        <div
          className="absolute left-1/2 top-1/2 h-[33.75rem] w-[33.75rem] -translate-x-1/2 -translate-y-1/2 bg-[url('/art/ring-light.svg')] bg-contain dark:bg-[url('/art/ring-dark.svg')]"
          aria-hidden="true"
        />
        <div className="relative">
          <p className="font-mono tracking-[0.23em] text-muted">
            <span className="text-accent">+</span> TRANSMISSION{" "}
            <span className="text-accent">+</span>
          </p>
          <h1 className="display mt-7 text-[clamp(1.625rem,7.2vw,3rem)] hud:text-5xl hud:leading-[1.1]">
            Let&apos;s build what&apos;s next
          </h1>
          {site.email && (
            <a
              href={`mailto:${site.email}`}
              className="mt-7 inline-block text-2xl font-medium hover:text-accent"
            >
              {site.email}
            </a>
          )}
          <div className="mt-8 flex flex-wrap justify-center gap-2.5">
            <button
              type="button"
              className={`${pillClass} border-accent text-accent`}
              onClick={() => setOpen("message")}
            >
              Send a message
            </button>
            <PillLink href={site.github}>GitHub</PillLink>
            {site.linkedin && <PillLink href={site.linkedin}>LinkedIn</PillLink>}
            <button type="button" className={pillClass} onClick={() => setOpen("resume")}>
              Resume
            </button>
          </div>
        </div>
      </section>
      <footer className="mx-6 border-t border-line py-7 text-center text-sm text-muted hud:mx-36">
        © 2026 Yalamber Subba
      </footer>

      <Modal label="Send a message" isOpen={open === "message"} onClose={close}>
        <ContactForm />
      </Modal>
      <Modal label="Resume" isOpen={open === "resume"} onClose={close}>
        {open === "resume" && (
          <iframe
            src={site.resumePreview}
            title="Resume"
            className="h-[70vh] w-[min(50rem,85vw)]"
            allow="autoplay"
          />
        )}
      </Modal>
    </div>
  );
};

export default Contact;
