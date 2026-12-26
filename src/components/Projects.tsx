"use client";

import { ArrowUpRight, Github } from "lucide-react";
import Image from "next/image";
import { Section, Tags } from "./work/Section";

const projects = [
    {
        title: "Disaster Vision QA",
        description: "Ask a question about a disaster scene and get an answer from the image. The system runs BLIP on modest hardware and supports LLaVA on larger machines.",
        tags: ["Python", "PyTorch", "BLIP", "VQA"],
        image: "/projects/project1_disaster_vision_qa_1773483420174.png",
        alt: "An emergency response team examining a satellite map",
        link: "https://github.com/gee-46/-Disaster-VQA-Response-System"
    },
    {
        title: "PPE Detection",
        description: "A camera checks whether workers are wearing helmets, safety vests and other required gear. Missing equipment triggers a real-time alert.",
        tags: ["YOLO", "Computer Vision", "PyTorch", "Deep Learning"],
        image: "/projects/project2_ppe_detection.jpg",
        alt: "Construction site camera feeds with safety gear detections",
        link: "https://github.com/gee-46/ppe-detection-system"
    },
    {
        title: "SlumSafe AI",
        description: "Combines geospatial analysis with computer vision to map building density, identify hazards and assess disaster vulnerability in informal settlements.",
        tags: ["GeoAI", "Computer Vision", "PyTorch", "AI for Good"],
        image: "/projects/project3_slumsafe_ai.jpg",
        alt: "A geospatial risk map showing density contours over a settlement",
        link: "https://github.com/gee-46/SlumSafe-AI"
    },
    {
        title: "Gesture Volume",
        description: "Pinch two fingers together to lower the volume. A webcam tracks hand landmarks and translates the distance between your fingers into system audio levels.",
        tags: ["OpenCV", "MediaPipe", "Computer Vision"],
        image: "/projects/project4_gesture_volume_1773483467511.png",
        alt: "Hand landmark tracking on a computer monitor",
        link: "https://github.com/gee-46/gesture-volume-control"
    }
];

export default function Projects() {
    return (
        <Section id="projects" number="03" label="Projects" title="Selected work"
            action={<a className="work-link" href="https://github.com/gee-46" target="_blank" rel="noreferrer">
                <Github size={17} /> All repositories <ArrowUpRight size={17} />
            </a>}>
            <div className="project-pairs">
                {projects.map((project, i) => (
                    <a key={project.link} className="project-link" href={project.link} target="_blank" rel="noreferrer">
                        <div className="project-visual">
                            <Image fill src={project.image} alt={project.alt} sizes="(max-width: 740px) 96vw, (max-width: 1280px) 45vw, 580px" />
                            <span className="project-meta">0{i+1}</span>
                        </div>
                        <div className="work-subhead">
                            <h3>{project.title}</h3>
                            <span className="work-round"><ArrowUpRight /><span className="sr-only">Open GitHub repository</span></span>
                        </div>
                        <p>{project.description}</p>
                        <Tags values={project.tags} />
                    </a>
                ))}
            </div>
        </Section>
    );
}
