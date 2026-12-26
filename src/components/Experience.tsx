"use client";

import { useLayoutEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowLeft, ArrowRight, ArrowUpRight, ChevronRight } from "lucide-react";
import { Section, Tags, Detail } from "./work/Section";

interface ExperienceItem {
    id: "samruddhi" | "sofzenix" | "cognifyz" | "infosys";
    organization: string;
    role: string;
    duration: string;
    isCurrent?: boolean;
    projectName?: string;
    projectSubtitle?: string;
    description: string;
    keyPoints: string[];
    tags: string[];
}

const EXPERIENCES: ExperienceItem[] = [
    {
        id: "infosys",
        organization: "Infosys Springboard 6.0",
        role: "Python Developer Intern",
        duration: "October 2025 – February 2026",
        description:
            "Worked on a real-time contactless Human–Computer Interaction system that enables system volume control using hand gestures.",
        keyPoints: [
            "Built a real-time hand gesture recognition pipeline using Python, OpenCV and MediaPipe.",
            "Implemented gesture-based volume control using hand landmarks, pinch detection and finger-count logic.",
            "Integrated Pycaw for system-level audio control.",
            "Refactored the solution for Android deployment using Kivy and Buildozer.",
        ],
        tags: ["Python", "OpenCV", "MediaPipe", "Pycaw", "Kivy", "Buildozer"],
    },
    {
        id: "cognifyz",
        organization: "Cognifyz Technologies",
        role: "Machine Learning Intern",
        duration: "January 2026 – February 2026",
        description:
            "Worked on real-world data analysis and machine learning tasks, focusing on transforming raw datasets into useful analytical insights.",
        keyPoints: [
            "Collected, cleaned and interpreted datasets.",
            "Assisted in developing and optimizing machine learning models.",
            "Applied statistical analysis and ML techniques to generate data-driven insights.",
        ],
        tags: ["Python", "Machine Learning", "Data Science", "Data Analysis", "Statistics"],
    },
    {
        id: "sofzenix",
        organization: "Sofzenix IT Solutions LLP",
        role: "AI / Automation Intern",
        duration: "July 2026 – Present",
        isCurrent: true,
        description:
            "Contributing to the development of AI-driven automation and enterprise software solutions across backend services, AI components, application architecture and workflow automation.",
        keyPoints: [
            "Contributing to AI-driven automation and enterprise software development using Python, FastAPI, REST APIs and modern AI tooling.",
            "Worked on SmartAI CRM, an AI-powered CRM platform involving AI assistant workflows, analytics, lead/contact management, sales processes, document management and workflow automation.",
            "Currently contributing to the Sofzenix eSign & Intelligent Document Automation Platform, an enterprise SaaS platform for document generation, approval, electronic signing, storage, auditing and analysis.",
            "Working across document intelligence capabilities including OCR/PDF extraction, document classification, key-value extraction, contract clause analysis, semantic search and AI assistants.",
            "Working with technologies including Python, FastAPI, LangChain, OpenAI/Gemini APIs, REST APIs, Git/GitHub and Docker.",
            "Applying modular architecture, API-driven development, workflow automation, separation of concerns and decoupled AI service design.",
        ],
        tags: [
            "AI / Automation",
            "Python",
            "FastAPI",
            "React",
            "TypeScript",
            "LangChain",
            "OpenAI",
            "Gemini",
            "Docker",
            "REST APIs",
        ],
    },
    {
        id: "samruddhi",
        organization: "Samruddhi Organics",
        role: "AI Intern | Project Lead",
        duration: "July 2026 – Present",
        isCurrent: true,
        projectName: "NutriPalm AI",
        projectSubtitle: "Precision Agriculture & Farm Intelligence Platform",
        description:
            "Building NutriPalm AI, an end-to-end precision agriculture platform that combines AI, GIS, satellite intelligence, OCR, weather data and Digital Twin technology to help farmers monitor farms and make data-driven agricultural decisions.",
        keyPoints: [
            "Building GIS-based farm mapping with GPS-assisted boundary surveying, interactive polygon editing, satellite basemaps, area/perimeter calculation and GeoJSON spatial data.",
            "Integrating Sentinel-2 satellite data for NDVI, vegetation health and crop-stress analysis.",
            "Integrating real-time weather intelligence including temperature, humidity, wind and rainfall using farm geolocation.",
            "Engineered a Python/Tesseract soil-report OCR pipeline to extract N, P, K, pH, EC, Organic Carbon and reported micronutrients from soil reports.",
            "Building an AI fertilizer recommendation engine that analyses nutrient deficiencies and generates fertilizer recommendations, dosage calculations, yield projections and ROI insights.",
            "Developing a Digital Twin representation of farm plots combining soil, environmental, crop and spatial information.",
            "Building account-specific farm analytics and dashboards backed by real user/plot data.",
            "Working with React, TypeScript, Python, FastAPI, Supabase/PostgreSQL, REST APIs, satellite/geospatial APIs and AI/ML components.",
            "Implementing authentication, Row Level Security, ownership-based data isolation and persistent backend services.",
            "Investigated authorized Karnataka cadastral/Bhu-Naksha integration and designed the system to support authorized cadastral data without relying on unofficial or fabricated parcel data.",
        ],
        tags: [
            "AI/ML",
            "Python",
            "FastAPI",
            "React",
            "TypeScript",
            "Supabase",
            "PostgreSQL",
            "GIS",
            "Sentinel-2",
            "OCR",
            "Digital Twin",
            "REST APIs",
        ],
    },
];

const roles = [...EXPERIENCES].reverse();

const highlights = {
  samruddhi: {
    field: "Precision agriculture",
    text: "I lead development of NutriPalm AI. We bring satellite imagery, soil reports and weather into one map so farmers can spot crop stress and plan fertilizer use.",
  },
  sofzenix: {
    field: "Document intelligence",
    text: "I build AI workflows for SmartAI CRM and an e-signing platform, from reading scanned documents to finding clauses in contracts.",
  },
  cognifyz: {
    field: "Machine learning",
    text: "I cleaned datasets, studied patterns with statistical methods and helped develop and tune machine learning models.",
  },
  infosys: {
    field: "Computer vision",
    text: "I built GestureVolume, a contactless way to adjust the volume on a computer. A camera follows the distance between two fingers.",
  },
};

function Illustration({ index }: { index: number }) {
  const reduced = useReducedMotion();
  return (
    <div className="role-figure" aria-hidden="true">
      <div className="role-grid" />
      <div className="role-marks" />
      <AnimatePresence initial={false}>
        <motion.div key={index} className="role-art"
          style={{backgroundPosition: `${index % 2 * 100}% ${Math.floor(index / 2) * 100}%`}}
          initial={{ opacity: 0, y: reduced ? 0 : 14 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: reduced ? 0 : -12 }}
          transition={{ duration: reduced ? 0 : .4, ease: "easeOut" }}
        />
      </AnimatePresence>
    </div>
  );
}

export default function Experience() {
  const [active, setActive] = useState(0);
  const [open, setOpen] = useState(false);
  const requestedRole = useRef<HTMLElement | null>(null);
  const reduced = useReducedMotion();
  const role = roles[active];

  // On phones the artwork is inside the open row. Keep the next heading
  // visible when closing the previous row removes that space above it.
  useLayoutEffect(() => {
    const entry = requestedRole.current;
    requestedRole.current = null;
    if (!entry || !window.matchMedia("(max-width: 740px)").matches) return;
    const { top, bottom } = entry.getBoundingClientRect();
    if (top < 80 || bottom > window.innerHeight) {
      entry.scrollIntoView({ block: "start", behavior: reduced || top < 80 ? "instant" : "smooth" });
    }
  }, [active, reduced]);

  return (
    <Section id="experience" number="01" label="Career" title="Experience">
      <div className="role-layout">
        <div className="role-list">
          {roles.map((entry, index) => {
            const current = active === index;
            return (
              <article className="role-entry" key={entry.id} data-active={current}>
                <h3>
                  <button onClick={event => {
                    if (current) return;
                    requestedRole.current = event.currentTarget.closest("article");
                    setActive(index);
                  }} aria-expanded={current}
                    aria-controls={"role-" + entry.id} aria-disabled={current}>
                    <span>
                      <strong>{entry.organization}</strong>
                      <span className="role-name">{entry.role}</span>
                    </span>
                    <span className="role-year">{entry.isCurrent && <i />}{entry.duration.replace(/([A-Z][a-z]{2})[a-z]+ (\d{4})/g, "$1 $2")}</span>
                    <ChevronRight size={20} aria-hidden="true" />
                  </button>
                </h3>
                <div id={"role-" + entry.id} className="role-body" aria-hidden={!current}>
                  <div>
                    <div className="role-mobile"><Illustration index={index} /></div>
                    <p>{highlights[entry.id].text}</p>
                    <button className="work-link" tabIndex={current ? 0 : -1} onClick={() => setOpen(true)}>
                      View role details <ArrowUpRight size={17} />
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
        <div className="role-showcase">
          <Illustration index={active} />
          <div className="role-caption">
            <button className="work-round" aria-label="Previous role" onClick={() => setActive((active + roles.length - 1) % roles.length)}><ArrowLeft /></button>
            <p aria-live="polite"><span>0{active + 1} / 0{roles.length}</span>{highlights[role.id].field}</p>
            <button className="work-round" aria-label="Next role" onClick={() => setActive((active + 1) % roles.length)}><ArrowRight /></button>
          </div>
        </div>
      </div>
      {open && (
        <Detail title={role.organization} subtitle={role.duration} close={() => setOpen(false)}>
          <h4>{role.role}</h4>
          {role.projectName && <p>{role.projectName} · {role.projectSubtitle}</p>}
          <p>{role.description}</p>
          <Tags values={role.tags} />
          <h4>Responsibilities</h4>
          <ul className="role-points">{role.keyPoints.map(point => <li key={point}>{point}</li>)}</ul>
        </Detail>
      )}
    </Section>
  );
}
