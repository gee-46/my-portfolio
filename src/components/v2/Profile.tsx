"use client";

import IdentityCard from "./IdentityCard";
import Image from "next/image";
import { useRef } from "react";
import { ArrowUpRight, Plus, X } from "lucide-react";
import { certificates, purposes } from "@/data/credentials";
import { roles, highlights } from "@/data/experience";
import { achievements } from "@/data/recognition";

import { Contributions } from "./Work";
import "./profile.css";

const capabilities = [
    ["Languages", "Python, SQL, TypeScript"],
    ["Vision", "PyTorch, OpenCV, YOLO, MediaPipe"],
    ["Backend", "FastAPI, PostgreSQL, REST APIs"],
    ["Web", "React, Supabase"],
    ["AI", "LLMs, RAG, LangChain, LangGraph"],
    ["Tools", "Git, GitHub, Docker"],
];

const approach = [
    ["Precision agriculture", "NutriPalm maps soil reports and satellite data to each farmer’s fields."],
    ["Disaster intelligence", "A vision model answers questions about damage in a photo."],
    ["Urban safety", "SlumSafe maps risk patterns across neighbourhoods."],
    ["Smart infrastructure", "HarborPulse helps ports schedule incoming vessels."],
];

export function Recognition() {
    return (
        <section id="recognition" className="profile-section" aria-labelledby="recognition-title">
            <div className="wrap track-record">
                <div>
                    <p className="eyebrow">Track record</p>
                    <h2 id="recognition-title" className="section-title" data-reveal>Internship<br /><span>experience.</span></h2>
                    <p className="profile-stat display"><span data-counter={roles.length}>{roles.length}</span>.</p>
                    <p data-write="1"><span>Internships across AI and software development, from gesture recognition to document automation.</span></p>
                </div>
                <Experience />
            </div>
        </section>
    );
}

export function Experience() {
    return (
        <div id="experience" aria-label="Experience and recognition" role="region">
            <div className="profile-roles">
                {roles.map((role,index) => (
                    <details key={role.id}>
                        <summary>
                            <span><strong data-write={index+3}><span>{role.role}</span></strong><small>{role.organization} · {role.id === "agamya" ? role.duration : role.projectName || highlights[role.id].field}</small></span>
                            <span className="display">{role.duration.match(/\d{4}/)?.[0]}</span>
                        </summary>
                        <div>
                            <h3>{role.duration}</h3>
                            {role.projectName && <h4>{role.projectName} — {role.projectSubtitle}</h4>}
                            <p>{role.description}</p>
                            {!!role.keyPoints.length && <ul>{role.keyPoints.map(point => <li key={point}>{point}</li>)}</ul>}
                            {!!role.tags.length && <p className="profile-tools">{role.tags.join(" · ")}</p>}
                        </div>
                    </details>
                ))}
            </div>
        </div>
    );
}

export function Achievements() {
    return (
        <section id="achievements" className="profile-section" aria-labelledby="achievements-title">
            <div className="wrap">
                <p className="eyebrow">Hackathons &amp; community</p>
                <h2 id="achievements-title" className="section-title" data-reveal>Achievements<br /><span>&amp; workshops.</span></h2>
                <div className="event-grid">
                    {achievements.map(({ title, result, text, href }, index) => (
                        <article key={title}>
                            <p className="eyebrow">{String(index+1).padStart(2,"0")} / {result}</p>
                            <h3>{title}</h3>
                            <p data-write={index}><span>{text}</span></p>
                            {href && <a href={href} target="_blank" rel="noreferrer">View project &#8599;</a>}
                        </article>
                    ))}
                </div>
            </div>
        </section>
    );
}

export function OpenSource() {
    return (
        <section id="open-source" className="profile-section" aria-labelledby="oss-title">
            <div className="wrap track-record">
                <div>
                    <p className="eyebrow">GitHub / gee-46</p>
                    <h2 id="oss-title" className="section-title" data-reveal>Open source<br /><span>contributions.</span></h2>
                    <p data-write="6"><span>My contributions include fixing a broken Python example, clarifying Hugging Face upload rules and adding regression tests for OpenClaw.</span></p>
                </div>
                <Contributions />
            </div>
        </section>
    );
}

function Credential({ record }: { record: typeof certificates[number] }) {
    const dialog = useRef<HTMLDialogElement>(null);
    const titleId = "credential-" + record.id;
    return (
        <div>
            <button type="button" aria-haspopup="dialog" onClick={() => dialog.current?.showModal()}>
                <strong>{record.issuer}</strong>
                <span>{record.title}</span>
                <ArrowUpRight aria-hidden size={18} />
            </button>
            <dialog ref={dialog} className="credential" aria-labelledby={titleId} data-lenis-prevent
                onClick={event => { if (event.target === event.currentTarget) event.currentTarget.close(); }}>
                <form method="dialog">
                    <span>{record.issuer}</span>
                    <button aria-label="Close certificate"><X size={21} aria-hidden /></button>
                </form>
                <div>
                    <h4 id={titleId}>{record.title}</h4>
                    <p>{record.date}</p>
                    <a href={record.image} target="_blank" rel="noreferrer">
                        <Image src={record.image} alt={"Open full-size " + record.issuer + " certificate for Gautam Chipkar"}
                            width={record.width} height={record.height} sizes="(max-width: 700px) 90vw, 620px" />
                    </a>
                    <p>{record.description}</p>
                    <p>{record.skills.join(" · ")}</p>
                    {record.credentialId && <p>Credential ID {record.credentialId}</p>}
                    {record.certNumber && <p>Certificate number {record.certNumber}</p>}
                    <p>Signed by {record.signatory}</p>
                    {record.verifyUrl && <a href={record.verifyUrl} target="_blank" rel="noreferrer">
                        {record.id === "infosys-gesture" ? "Open verification portal" : "Verify credential"} ↗
                    </a>}
                </div>
            </dialog>
        </div>
    );
}

export function About() {
    return (
        <section id="about" className="profile-section" aria-labelledby="about-title">
            <div className="wrap">
                <p className="eyebrow">About</p>
                <h2 className="section-title" id="about-title" data-reveal>About me.<br /><span>AI &amp; data science.</span></h2>
                <IdentityCard />
                <div className="profile-bio">
                    <p data-write="8"><span>I’m Gautam, a final-year AI &amp; Data Science student in Belagavi. I build software that helps people find answers in documents and interpret images. I’m especially interested in what happens when a model gets an answer wrong.</span></p>
                    <p data-write="7"><span>In my document assistant, readers can check the passage behind each answer. In my disaster vision project, they can compare a model’s response with objects marked in the photo. I enjoy building both the models and the tools people use to check them.</span></p>
                </div>
                <div className="profile-records">
                    <div>
                        <h3>Education &amp; skills</h3>
                        <strong>Artificial Intelligence &amp; Data Science</strong>
                        <p>S.G. Balekundri Institute of Technology, Belagavi · Expected June 2027</p>
                        <dl>
                            {capabilities.map(([area, tools]) => (
                                <div key={area}><dt>{area}</dt><dd>{tools}</dd></div>
                            ))}
                        </dl>
                        <details>
                            <summary>All {Object.keys(purposes).length} tools &amp; skills <Plus size={16} aria-hidden /></summary>
                            <dl>
                                {Object.entries(purposes).map(([skill, use]) => (
                                    <div key={skill}><dt>{skill}</dt><dd>{use}</dd></div>
                                ))}
                            </dl>
                        </details>
                    </div>
                    <div>
                    <h3>Where I apply AI</h3>
                    <ol>
                        {approach.map(([field, text], index) => (
                            <li key={field}>
                                <span className="display">0{index + 1}</span>
                                <div><strong>{field}</strong><p data-write={index+1}><span>{text}</span></p></div>
                            </li>
                        ))}
                    </ol>
                    </div>
                    <blockquote data-reveal>
                        <p className="display">A useful AI answer gives you a way to check it.</p>
                        <cite>— Gautam</cite>
                    </blockquote>
                </div>
                <div className="profile-credentials">
                    <h3>Certifications</h3>
                    {certificates.map(record => <Credential key={record.id} record={record} />)}
                </div>
            </div>
        </section>
    );
}
