"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, X } from "lucide-react";
import Image from "next/image";
import { projects } from "@/data/projects";
import "./work.css";

// gee-46/gee-46 README, merged contributions and maintainer acknowledgements.
const merged = [
  ["CPython", "python/cpython", 163757, "Fixed a NameError in the asyncio TCP echo client example."],
  ["Hugging Face Hub", "huggingface/huggingface_hub", 5597, "Clarified how upload_folder() applies .gitignore rules at the repository root and in subfolders."],
  ["OpenClaw", "openclaw/agent-skills", 462, "Added per-file UTF-8 diagnostics and tests so a malformed SKILL.md no longer stops validation."],
] as const;

export function Contributions() {
  return (
    <div className="contributions">
      <h3>Merged contributions</h3>
      {merged.map(([name,repo,number,title])=>(
        <article key={repo}>
          <a href={`https://github.com/${repo}/pull/${number}`} target="_blank" rel="noreferrer">
            <span><strong>{name}</strong><small>{title}</small></span>
            <span className="pr-status">Merged<small>#{number}</small></span>
            <ArrowUpRight size={16} aria-hidden />
          </a>
          {number===5597 && <a className="source-note" href="https://github.com/huggingface/huggingface_hub/releases/tag/v2.8.0">Release v2.8.0 ↗</a>}
          {number===462 && <a className="source-note" href="https://github.com/openclaw/agent-skills/pull/451">Integrated from #451 ↗</a>}
        </article>
      ))}
      <h3>Maintainer acknowledgement</h3>
      <a href="https://github.com/openclaw/agent-skills/issues/467#issuecomment-7964815342">
        <span><strong>OpenClaw</strong><small>I reproduced a bug on Linux that misidentified a Latin-1 CSV as binary and reported regression test results. Peter Steinberger acknowledged the report.</small></span>
        <ArrowUpRight size={16} aria-hidden />
      </a>
      <a className="source-note" href="https://github.com/openclaw/agent-skills/pull/475">Maintainer’s fix #475 ↗</a>
      <a href="https://github.com/gee-46/gee-46#merged-open-source-contributions">View GitHub profile README <ArrowUpRight size={16}/></a>
      <details className="other-prs">
        <summary>Other pull requests <span>+</span></summary>
        <a href="https://github.com/airbnb/omniduct/pull/129">Airbnb Omniduct #129 · Session property overrides ↗</a>
        <a href="https://github.com/vercel/next.js/pull/97202">Next.js #97202 · AppType props ↗</a>
        <a href="https://github.com/modelcontextprotocol/python-sdk/pull/3071">MCP Python SDK #3071 · Logging configuration ↗</a>
        <a href="https://github.com/python/cpython/pull/163863">CPython #163863 · ZIP file position checks ↗</a>
      </details>
    </div>
  );
}

function ProjectLinks({ index }: { index: number }) {
  const { title, repo, demo } = projects[index];
  return (
    <div className="project-links">
      {demo && <a href={demo} aria-label={`${title} demo`} target="_blank" rel="noreferrer">Demo <ArrowUpRight aria-hidden size={15} /></a>}
      {repo ? (
        <a href={`https://github.com/gee-46/${repo}`} aria-label={`${title} on GitHub`} target="_blank" rel="noreferrer">
          GitHub <ArrowUpRight aria-hidden size={15} />
        </a>
      ) : <a href={"mailto:gautamchipkar46@gmail.com?subject="+encodeURIComponent("Project enquiry — "+title)} aria-label={`Ask about ${title}`}>Ask about it ↗</a>}
    </div>
  );
}

const featured = 4;
const workStats = [
  [projects.length, "Projects", "in portfolio"],
  [projects.filter(p => p.repo).length, "Public", "repositories"],
  [projects.filter(p => p.demo).length, "Linked", "demos"],
] as const;

export default function Work() {
  const dialog = useRef<HTMLDialogElement>(null);
  const [active, setActive] = useState<number | null>(null);
  const current = active === null ? null : projects[active];
  useEffect(() => {
    if (current) dialog.current?.showModal();
  }, [current]);

  const cards = projects.map(({ title, category, summary, detail, stack }, index) => (
    <article key={title} className="work-project" data-reveal={index < featured ? "" : undefined}>
      <div className="project-top">
        <span className="project-index display">{String(index + 1).padStart(2, "0")}</span>
        <span className="project-category">{category}</span>
      </div>
      <h3 className="display">
        <button type="button" data-write={index+10} aria-label={`Details for ${title}`} aria-haspopup="dialog"
          onClick={() => setActive(index)}>
          <span>{title}</span>
        </button>
      </h3>
      <p className="project-summary" data-write={index*2+2}><span>{summary}</span></p>
      <p className="project-description" data-write={index*2+3}><span>{detail}</span></p>
      <div className="project-actions">
        <div className="project-stack">{stack.map(item => <span key={item}>{item}</span>)}</div>
        <ProjectLinks index={index} />
      </div>
    </article>
  ));

  return (
    <section className="work-section wrap" id="work" aria-labelledby="work-heading">
      <div className="work-header">
        <div>
          <p className="eyebrow">Work</p>
          <h2 id="work-heading" className="section-title" data-reveal>Selected<br/><span>projects.</span></h2>
        </div>
        <div className="work-context">
          <p data-write="0"><span>My projects span document search, computer vision and audio analysis. Open a project to see how I chose the models, connected the components and made the results easier to interpret.</span></p>
          <dl>
            {workStats.map(([value, first, second]) => (
              <div key={first}>
                <dt>{first}<br/>{second}</dt>
                <dd className="display">{String(value).padStart(2, "0")}<span>.</span></dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
      <div className="project-grid">{cards.slice(0, featured)}</div>
      <details className="project-archive">
        <summary>
          <span>Show {cards.length - featured} more projects +</span>
          <span>Show fewer projects −</span>
        </summary>
        <div className="project-grid">{cards.slice(featured)}</div>
      </details>

      <dialog className="project-modal" ref={dialog} aria-labelledby="project-heading" data-lenis-prevent
        onClose={() => setActive(null)}
        onClick={event => { if (event.target === event.currentTarget) dialog.current?.close(); }}>
        <div>
          <button type="button" className="close-project" aria-label="Close project" onClick={() => dialog.current?.close()}>
            <X aria-hidden />
          </button>
          {active !== null && current && (
            <>
              <span className="project-index">Project / {String(active + 1).padStart(2, "0")}</span>
              <h3 id="project-heading" className="display">{current.title}</h3>
              {current.image && <Image src={`/projects/${current.image[0]}`} width={640} height={360}
                sizes="(max-width: 720px) 90vw, 640px" alt={current.image[1]} />}
              <p>{current.summary}</p>
              <p>{current.detail}</p>
              <div className="project-stack">{current.stack.join(" · ")}</div>
              <ProjectLinks index={active} />
            </>
          )}
        </div>
      </dialog>
    </section>
  );
}