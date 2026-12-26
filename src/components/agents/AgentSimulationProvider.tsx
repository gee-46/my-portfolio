"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { Bot, MousePointer2, Pause, Play, Power, RotateCcw, Square } from "lucide-react";
import {
  config, createAgents, identities, resizeAgents, step, zones,
  type Agent, type Section,
} from "@/engine/agents/simulation";
import { createWriters } from "@/engine/agents/writers";
import styles from "./agents.module.css";
import Motion from "@/components/v2/Motion";
import AdventureLauncher from "./AdventureLauncher";

function drawDebug(ctx: CanvasRenderingContext2D, agents: Agent[], count: number, fps: number) {
  ctx.clearRect(0, 0, ctx.canvas.width, ctx.canvas.height);
  ctx.font = "12px monospace";
  ctx.fillStyle = "white";
  ctx.fillText(`${fps} FPS / ${count} / ${agents[0].section}`, 12, 85);
  for (const a of agents.slice(0, count)) {
    ctx.strokeStyle = ctx.fillStyle = a.color;
    ctx.beginPath();
    ctx.moveTo(a.x, a.y);
    ctx.lineTo(a.x + a.vx, a.y + a.vy);
    ctx.stroke();
    ctx.setLineDash([2, 6]);
    ctx.beginPath();
    ctx.moveTo(a.x, a.y);
    ctx.lineTo(a.tx, a.ty);
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.fillRect(a.tx - 2, a.ty - 2, 5, 5);
    ctx.fillText(`#${a.id} ${a.state} (${Math.round(a.x)},${Math.round(a.y)})`,
      Math.min(ctx.canvas.width - 184, a.x - 24), a.y + 25);
  }
}

export default function AgentSimulationProvider({ children }: { children: ReactNode }) {
  const [loaded, setLoaded] = useState(false);
  useEffect(() => {
    const start = () => setLoaded(true);
    if (document.readyState === "complete") start();
    else window.addEventListener("load", start, { once: true });
    return () => window.removeEventListener("load", start);
  }, []);

  const tools = useRef<HTMLDialogElement>(null);
  const layer = useRef<HTMLDivElement>(null);
  const [countLabel, setCount] = useState(config.count);
  const [mode, setMode] = useState<"live" | "paused" | "off" | "stopped">("live");
  const sync = useRef<() => void>(() => {});
  const stopped = mode === "stopped";
  const paused = mode === "paused";
  const off = mode === "off" || stopped;

  useEffect(() => { sync.current(); }, [mode]);

  useEffect(() => {
    if (!loaded) return;
    const writers=createWriters();
    const root = layer.current!;
    const sprites = Array.from(root.querySelectorAll<HTMLElement>("[data-agent]"));
    document.documentElement.setAttribute("data-motion-enabled", "");
    const sections = (Object.keys(zones) as Section[])
      .map(id => ({ id, node: document.getElementById(id), top: 0 }))
      .filter(section => section.node);
    const debug = process.env.NODE_ENV === "development" &&
      new URLSearchParams(location.search).has("agentDebug")
      ? root.appendChild(document.createElement("canvas")).getContext("2d") : null;

    let width = root.clientWidth, height = root.clientHeight;
    let agents = createAgents(width, height);
    let count = agents.length;
    let frame = 0, last = 0, lastScroll = window.scrollY;
    let sampled = 0, frames = 0, fps = 0;

    function measure() {
      const w = root.clientWidth, h = root.clientHeight;
      if (!w || !h) return;
      if(width!==w || height!==h) writers.clear();
      resizeAgents(agents, w / Math.max(1, width), h / Math.max(1, height));
      width = w;
      height = h;
      count = width < config.mobileWidth ? Math.min(config.mobileCount, agents.length) : agents.length;
      setCount(count);
      sprites.forEach((sprite, i) => { sprite.hidden = i >= count; });
      sections.forEach(section => {
        section.top = section.node!.getBoundingClientRect().top + window.scrollY;
      });
      sections.sort((a, b) => a.top - b.top);
      if (debug) {
        debug.canvas.width = w;
        debug.canvas.height = h;
      }
    }

    function tick(now: number) {
      const dt = last ? (now - last) / 1000 : 1 / 60;
      last = now;
      const scroll = window.scrollY;
      let active: Section = "home";
      for (const section of sections) {
        if (scroll + height * .56 >= section.top) active = section.id;
      }
      if (root.dataset.section !== active) root.dataset.section = active;
      step(agents, count, width, height, active, dt, (scroll - lastScroll) / Math.max(dt, .001));
      writers.tick(now,agents,count,width,height,scroll);
      lastScroll = scroll;
      for (let i = 0; i < count; i++) {
        const a = agents[i], sprite = sprites[i];
        sprite.style.transform = `translate3d(${a.x.toFixed(2)}px,${a.y.toFixed(2)}px,0) translate(-50%,-50%)`;
        const state=writers.writing(i)?"WRITING":a.state;
        if (sprite.dataset.state !== state) sprite.dataset.state = state;
      }
      if (debug) {
        frames++;
        if (now - sampled >= 500) {
          fps = Math.round(1000 * frames / (now - sampled));
          sampled = now;
          frames = 0;
        }
        drawDebug(debug, agents, count, fps);
      }
      frame = requestAnimationFrame(tick);
    }

    function resume() {
      cancelAnimationFrame(frame);
      writers.toggle(root.dataset.mode==="live");
      if (root.dataset.mode === "stopped") agents = createAgents(width, height);
      if (document.hidden || root.dataset.mode !== "live") return;
      last = 0;
      lastScroll = window.scrollY;
      measure();
      frame = requestAnimationFrame(tick);
    }
    const observer = new ResizeObserver(measure);
    observer.observe(root);
    observer.observe(document.body);
    sections.forEach(({ node }) => observer.observe(node!));
    document.addEventListener("visibilitychange", resume);
    sync.current = resume;
    resume();
    return () => {
      document.documentElement.removeAttribute("data-motion-enabled");
      writers.toggle(false);
      observer.disconnect();
      cancelAnimationFrame(frame);
      document.removeEventListener("visibilitychange", resume);
      debug?.canvas.remove();
    };
  }, [loaded]);

  return <>
    {children}
    {loaded && <Motion />}
    {loaded && <AdventureLauncher live={mode === "live"} />}
    <div ref={layer} data-mode={mode} data-agent-layer="" aria-hidden="true" className={styles.layer}
      style={{ fontSize: config.labelSize, opacity: config.opacity }}>
      {identities.slice(0, config.count).map(([label, color]) => (
        <span key={label} data-agent={label} className={styles.sprite} style={{ backgroundColor: color }}>
          <MousePointer2 className={styles.pointer} size="1.55em" fill="#08080b" color={color} />
          <Bot size="1.45em" strokeWidth={2.75} />{label}
        </span>
      ))}
    </div>
    <div role="group" aria-label="Agent controls" data-agent-controls="" className={styles.controls}>
      <button className={styles.directory} aria-label="Agent links" aria-haspopup="dialog" onClick={()=>tools.current?.showModal()}>
        <span aria-live="polite">{off ? 0 : countLabel} agents {mode} ↗</span>
      </button>
      <button type="button" data-agent-pause="" disabled={off} aria-label={paused ? "Resume agents" : "Pause agents"}
        onClick={() => setMode(paused ? "live" : "paused")}>
        {paused ? <Play /> : <Pause />}
      </button>
      <button type="button" data-agent-power="" aria-pressed={!off} disabled={stopped}
        onClick={() => setMode(off ? "live" : "off")}>
        <Power /> Agents {off ? "off" : "on"}
      </button>
      <button type="button" data-agent-stop="" aria-label={stopped ? "Restart agents" : "Stop agents"}
        onClick={() => setMode(stopped ? "live" : "stopped")}>
        {stopped ? <RotateCcw /> : <Square />} {stopped ? "Restart" : "Stop"}
      </button>
    </div>
  <dialog ref={tools} className={styles.links} aria-label="Agent links" data-lenis-prevent>
      <form method="dialog">Agent links<button>Close ×</button></form>
      {identities.map(([label,color],i)=><a key={label} style={{color}} href={resources[i]} target="_blank" rel="noreferrer">{label} ↗</a>)}
    </dialog>
  </>;
}

const resources=[
  "https://docs.python.org/3/","https://github.com/opencv/opencv",
  "https://www.ibm.com/think/topics/retrieval-augmented-generation","https://docs.pytorch.org/",
  "https://www.postgresql.org/docs/current/tutorial-sql.html","https://fastapi.tiangolo.com/",
  "https://git-scm.com/doc","https://huggingface.co/learn/llm-course/",
  "https://developers.google.com/earth-engine","https://tesseract-ocr.github.io/",
  "https://spec.openapis.org/oas/latest.html","https://docs.docker.com/"
];
