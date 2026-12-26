"use client";

import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "framer-motion";
import Image from "next/image";
import { SiPython, SiGit, SiGithub, SiTensorflow, SiNumpy, SiHuggingface } from "react-icons/si";
import { Database, Brain, Bot, Layers, Eye, ScanFace, LineChart, Boxes, GitBranch, Award, ArrowUpRight, Grid2X2, Orbit } from "lucide-react";
import { Section, Tags, Detail } from "./work/Section";

interface TechData {
    id: number;
    name: string;
    icon: React.ElementType;
    color: string;
    basePhi: number;
    baseTheta: number;
}

const RAW_TECH_ITEMS = [
    { id: 1, name: "Python", icon: SiPython, color: "#38BDF8" },
    { id: 2, name: "SQL", icon: Database, color: "#F59E0B" },
    { id: 3, name: "LLMs", icon: Brain, color: "#A78BFA" },
    { id: 4, name: "Agentic AI", icon: Bot, color: "#34D399" },
    { id: 5, name: "RAG", icon: Layers, color: "#60A5FA" },
    { id: 6, name: "Computer Vision", icon: Eye, color: "#F472B6" },
    { id: 7, name: "Git", icon: SiGit, color: "#FB923C" },
    { id: 8, name: "GitHub", icon: SiGithub, color: "#EDEDED" },
    { id: 9, name: "MediaPipe", icon: ScanFace, color: "#38BDF8" },
    { id: 10, name: "Matplotlib", icon: LineChart, color: "#93C5FD" },
    { id: 11, name: "NumPy", icon: SiNumpy, color: "#67E8F9" },
    { id: 12, name: "LangChain", icon: Boxes, color: "#FBBF24" },
    { id: 13, name: "LangGraph", icon: GitBranch, color: "#C084FC" },
    { id: 14, name: "TensorFlow", icon: SiTensorflow, color: "#F97316" },
    { id: 15, name: "Hugging Face", icon: SiHuggingface, color: "#FACC15" },
];

const N = RAW_TECH_ITEMS.length;
const TECH_ITEMS: TechData[] = RAW_TECH_ITEMS.map((item, i) => {
    const k = i + 0.5;
    const phi = Math.acos(1 - (2 * k) / N);
    const theta = Math.PI * (1 + Math.sqrt(5)) * k;
    return {
        ...item,
        basePhi: phi,
        baseTheta: theta,
    };
});

interface Certificate {
    id: string;
    title: string;
    issuer: string;
    date: string;
    credentialId?: string;
    certNumber?: string;
    image: string;
    description: string;
    skills: string[];
    verifyUrl?: string;
    signatory?: string;
}

const CERTIFICATES: Certificate[] = [
    {
        id: "azure-ai",
        title: "Microsoft Certified: Azure AI Fundamentals",
        issuer: "Microsoft",
        date: "August 14, 2026",
        credentialId: "E271F90AD6EFEDEA",
        certNumber: "32B6BF-D8FC8Q",
        image: "/certificates/microsoft_azure_ai.png",
        description:
            "Demonstrated foundational knowledge of machine learning workloads, computer vision, natural language processing, conversational AI, and responsible generative AI architectures on Microsoft Azure.",
        skills: ["Azure AI", "Computer Vision", "NLP", "Azure ML Studio", "Responsible AI"],
        signatory: "Satya Narayana Nadella, CEO Microsoft",
    },
    {
        id: "ibm-python",
        title: "Python for Data Science, AI & Development",
        issuer: "IBM",
        date: "June 11, 2025",
        credentialId: "MN0BI8K17DK0",
        image: "/certificates/ibm_python_ai.png",
        description:
            "Authorized by IBM and offered through Coursera. Comprehensive mastery of core Python programming, NumPy arrays, Pandas dataframes, REST APIs, web scraping, and foundational AI pipelines.",
        skills: ["Python", "NumPy", "Pandas", "REST APIs", "Data Science", "AI Dev"],
        verifyUrl: "https://coursera.org/verify/MN0BI8K17DK0",
        signatory: "Joseph Santarcangelo, Senior Data Scientist IBM",
    },
    {
        id: "infosys-gesture",
        title: "Internship 6.0: GestureVolume (Contactless HCI)",
        issuer: "Infosys Springboard",
        date: "Conducted Oct–Dec 2025 · Issued Jan 27, 2026",
        image: "/certificates/infosys_springboard.png",
        description:
            "Certificate of Completion for mandatory assignment in Internship 6.0. Built a real-time contactless human-computer interaction system utilizing OpenCV, MediaPipe hand landmark tracking, and Pycaw audio control.",
        skills: ["OpenCV", "MediaPipe", "Pycaw", "HCI", "Gesture Recognition", "Python"],
        verifyUrl: "https://verify.onwingspan.com",
        signatory: "Satheesha B. Nanjappa, Senior VP & Head Education, Infosys Limited",
    },
];

const purposes: Record<string, string> = {
    Python: "Model training and backend services",
    SQL: "Relational queries and analytics",
    LLMs: "Language and document understanding",
    "Agentic AI": "Multi-step assistant workflows",
    RAG: "Answers grounded in retrieved documents",
    "Computer Vision": "Gesture tracking and object detection",
    Git: "Version control",
    GitHub: "Code review and collaboration",
    MediaPipe: "Real-time hand landmarks",
    Matplotlib: "Exploratory data visualization",
    NumPy: "Numerical computing",
    LangChain: "Language model integrations",
    LangGraph: "Stateful agent workflows",
    TensorFlow: "Neural network training",
    "Hugging Face": "Pretrained models and datasets",
};

function Toolkit() {
    const [spatial, setSpatial] = useState(false);
    const [selected, setSelected] = useState<TechData | null>(null);
    const root = useRef<HTMLDivElement>(null);
    const reduced = useReducedMotion();
    const drag = useRef({ pointer: -1, x: 0, y: 0, moved: false });
    const pose = useRef({ yaw: 0, pitch: .1 });

    useEffect(() => {
        if (!spatial) return;
        const host = root.current!;
        const icons = host.querySelectorAll("button");
        const view = pose.current;
        let radius = 0, frame = 0, last = 0;

        // Project the original Fibonacci sphere onto the tools pane.
        function draw(now: number) {
            const dt = last ? Math.min((now - last) / 1000, .06) : 0;
            last = now;
            if (selected) {
                const angle = Math.PI / 2 - selected.baseTheta - view.yaw;
                const gain = reduced ? 1 : 1 - Math.exp(-dt * 7);
                view.yaw += Math.atan2(Math.sin(angle), Math.cos(angle)) * gain;
                view.pitch += (Math.PI / 2 - selected.basePhi - view.pitch) * gain;
            } else if (!reduced && drag.current.pointer < 0) {
                view.yaw += dt * .22;
                view.pitch += (.1 - view.pitch) * (1 - Math.exp(-dt));
            }
            TECH_ITEMS.forEach((item, i) => {
                const theta = item.baseTheta + view.yaw;
                const ring = Math.sin(item.basePhi);
                const y0 = Math.cos(item.basePhi);
                const z0 = ring * Math.sin(theta);
                const x = Math.cos(theta) * ring;
                const y = y0 * Math.cos(view.pitch) - z0 * Math.sin(view.pitch);
                const z = y0 * Math.sin(view.pitch) + z0 * Math.cos(view.pitch);
                const style = icons[i].style;
                style.transform = `translate3d(${x * radius}px,${y * radius}px,0) translate(-50%,-50%) scale(${.87 + z * .23})`;
                style.opacity = String(.76 + z * .24);
                style.zIndex = String(Math.round(100 * (z + 1)));
            });
            frame = requestAnimationFrame(draw);
        }

        const size = new ResizeObserver(() => {
            radius = Math.min(host.clientWidth, host.clientHeight) / 2 - 40;
        });
        size.observe(host);
        const observer = new IntersectionObserver(([entry]) => {
            cancelAnimationFrame(frame);
            last = 0;
            if (entry.isIntersecting) frame = requestAnimationFrame(draw);
        });
        observer.observe(host);
        return () => {
            size.disconnect();
            observer.disconnect();
            cancelAnimationFrame(frame);
        };
    }, [spatial, selected, reduced]);

    return (
        <div className="skill-set">
            <div className="work-subhead">
                <h3>Tech stack</h3>
                <div className="skill-switch" role="group" aria-label="Technology layout">
                    <button aria-pressed={!spatial} onClick={() => setSpatial(false)}><Grid2X2 />Grid</button>
                    <button aria-pressed={spatial} onClick={() => setSpatial(true)}><Orbit />3D</button>
                </div>
            </div>
            <div key={spatial ? "space" : "grid"} ref={root} className={spatial ? "skill-globe" : "skill-grid"}
                onPointerDown={event => {
                    if (!spatial || !event.isPrimary || event.button !== 0) return;
                    drag.current = { pointer: event.pointerId, x: event.clientX, y: event.clientY, moved: false };
                }}
                onPointerMove={event => {
                    const d = drag.current;
                    if (!spatial || d.pointer !== event.pointerId) return;
                    const dx = event.clientX - d.x, dy = event.clientY - d.y;
                    if (!d.moved && Math.hypot(dx,dy) < 5) return;
                    if (!d.moved) {
                        event.currentTarget.setPointerCapture(event.pointerId);
                        setSelected(null);
                    }
                    const view = pose.current;
                    view.yaw += dx * .009;
                    view.pitch = Math.max(-1.5, Math.min(1.5, view.pitch - dy * .009));
                    Object.assign(d, { x:event.clientX, y:event.clientY, moved:true });
                }}
                onPointerCancel={() => { drag.current.pointer = -1; }}
                onPointerUp={() => { drag.current.pointer = -1; }}
                onPointerLeave={() => { if (!drag.current.moved) drag.current.pointer = -1; }}
            >
                {TECH_ITEMS.map(item => (
                    <button key={item.id} aria-pressed={selected === item} title={item.name}
                        onClick={event => {
                            if (!spatial || !event.detail || !drag.current.moved) setSelected(selected === item ? null : item);
                        }}>
                        <item.icon color={item.color} aria-hidden="true" />
                        {item.name}
                    </button>
                ))}
            </div>
            <p className="skill-context" aria-live="polite">
                {selected ? <><strong>{selected.name}</strong> &nbsp;·&nbsp; {purposes[selected.name]}</> :
                    spatial ? "Drag to rotate. Select a tool to bring it forward." : "Select a tool to see how I use it."}
            </p>
        </div>
    );
}

export default function TechStack() {
    const [cert, setCert] = useState<Certificate | null>(null);
    return (
        <Section id="tech-stack" number="02" label="Skills" title="Tools & credentials">
            <div className="skills-layout">
                <Toolkit />
                <div className="credentials">
                    <div className="work-subhead"><h3>Certifications</h3><Award aria-hidden="true" /></div>
                    {CERTIFICATES.map(entry => (
                        <button key={entry.id} className="credential" onClick={() => setCert(entry)} aria-haspopup="dialog">
                            <Image width={108} height={80} alt="" src={entry.image} />
                            <span>
                                <small>{entry.issuer}</small>
                                <strong>{entry.title}</strong>
                            </span>
                            <ArrowUpRight size={20} />
                        </button>
                    ))}
                </div>
            </div>
            {cert && (
                <Detail title={cert.title} subtitle={cert.issuer + " · " + cert.date} close={() => setCert(null)}>
                    <a href={cert.image} target="_blank" rel="noreferrer" aria-label="Open original certificate">
                        <Image src={cert.image} width={1100} height={820} className="certificate-full" alt={cert.title} />
                    </a>
                    <p>{cert.description}</p>
                    <Tags values={cert.skills} />
                    <div className="credential-info">
                        {cert.credentialId && <p>Credential ID · {cert.credentialId}</p>}
                        {cert.certNumber && <p>Certificate number · {cert.certNumber}</p>}
                        {cert.signatory && <p>Signed by {cert.signatory}</p>}
                    </div>
                    <div className="credential-actions">
                        <a className="work-link" href={cert.image} target="_blank" rel="noreferrer">Full resolution <ArrowUpRight size={16} /></a>
                        {cert.verifyUrl && <a className="work-link" href={cert.verifyUrl} target="_blank" rel="noreferrer">Verify credential <ArrowUpRight size={16} /></a>}
                    </div>
                </Detail>
            )}
        </Section>
    );
}
