"use client";

import { useEffect, useId, useRef, type ReactNode } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { X } from "lucide-react";
import "./work.css";

interface SectionProps {
  id: string;
  number: string;
  label: string;
  title: string;
  children: ReactNode;
  action?: ReactNode;
}

export function Section({ id, number, label, title, children, action }: SectionProps) {
  const reduced = useReducedMotion();
  return (
    <section id={id} className="work-section" aria-labelledby={id + "-title"}>
      <div className="work-width">
        <motion.header className="work-heading"
          initial={false}
          whileInView={reduced ? undefined : { y: [16, 0], opacity: [.4, 1] }}
          transition={{duration: .6, ease: "easeOut"}}
          viewport={{ once: true }}>
          <div>
            <p className="work-label"><span>{number}</span>{label}</p>
            <h2 id={id + "-title"}>{title}<span>.</span></h2>
          </div>
          {action}
        </motion.header>
        {children}
      </div>
    </section>
  );
}

export function Tags({ values }: { values: string[] }) {
  return <ul className="work-tags">{values.map(tag => <li key={tag}>{tag}</li>)}</ul>;
}

// Native dialogs handle focus trapping, Escape, and returning focus to the opener.
export function Detail({ title, subtitle, children, close }: {
  title: string; subtitle: string; children: ReactNode; close: () => void;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  const headingId = useId();
  useEffect(() => {
    const dialog = ref.current!;
    dialog.showModal();
    const previous = document.documentElement.style.overflow;
    document.documentElement.style.overflow = "hidden";
    return () => {
      dialog.close();
      document.documentElement.style.overflow = previous;
    };
  }, []);
  return (
    <dialog ref={ref} className="work-detail" data-lenis-prevent aria-labelledby={headingId}
      onCancel={close} onClick={e => { if (e.target === e.currentTarget) close(); }}>
      <div>
        <header>
          <div><p>{subtitle}</p><h3 id={headingId}>{title}</h3></div>
          <button className="work-round" onClick={close} aria-label="Close details"><X size={19} /></button>
        </header>
        <div className="detail-content">{children}</div>
      </div>
    </dialog>
  );
}

