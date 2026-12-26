"use client";

import { useEffect, useState } from "react";
import { ArrowUpRight, Gamepad2, MousePointer2 } from "lucide-react";
import styles from "./AdventureLauncher.module.css";

export default function AdventureLauncher({ live }: { live: boolean }) {
  const [docked, setDocked] = useState(false);
  const [preview, setPreview] = useState(false);

  useEffect(() => {
    if (!live) {
      setDocked(true);
      setPreview(false);
    }
  }, [live]);

  useEffect(() => {
    if (!preview) return;
    const dismiss = (event: KeyboardEvent) => {
      if (event.key === "Escape") setPreview(false);
    };
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    const hide = () => setPreview(false);
    motion.addEventListener("change", hide);
    window.addEventListener("keydown", dismiss);
    return () => {
      motion.removeEventListener("change", hide);
      window.removeEventListener("keydown", dismiss);
    };
  }, [preview]);

  function reveal() {
    setDocked(true);
    if (live && matchMedia("(hover: hover) and (prefers-reduced-motion: no-preference)").matches)
      setPreview(true);
  }

  return (
    <a href="/game" aria-label="Play Career Adventure" className={styles.launcher}
      data-flying={!docked && live}
      onPointerEnter={event => { if (event.pointerType === "mouse") reveal(); }}
      onPointerLeave={() => setPreview(false)}
      onFocus={reveal} onBlur={() => setPreview(false)}>
      <span className={styles.badge} onAnimationEnd={() => setDocked(true)}>
        <MousePointer2 className={styles.cursor} size={17} fill="#09090d" />
        <Gamepad2 size={21} strokeWidth={2.3} />
      </span>
      <span className={styles.title}>Career Adventure</span>
      <span className={styles.short}>Play</span>
      <ArrowUpRight size={15} />
      {preview && <span className={styles.preview} aria-hidden="true">
        <video src="/adventure-preview.mp4" autoPlay muted loop playsInline />
      </span>}
    </a>
  );
}
