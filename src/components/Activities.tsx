"use client";

import { useEffect, useRef } from "react";
import { animate, useInView, useReducedMotion } from "framer-motion";
import { ArrowUpRight, GitPullRequest, Plus, Trophy, Workflow } from "lucide-react";
import { SiAirbnb, SiHuggingface, SiNextdotjs } from "react-icons/si";
import { Section } from "./work/Section";

const stats = [
    { value: 180, suffix: "+", label: "Day coding streak" },
    { value: 1000, suffix: "+", label: "Contributions" },
    { value: 2, suffix: "+", label: "Major organizations" },
    { value: 100, suffix: "%", label: "Merge rate" },
];

const repositories = [
    { icon: SiAirbnb, name: "Airbnb Omniduct", path: "airbnb/omniduct", color: "#ff7385" },
    { icon: SiNextdotjs, name: "Next.js", path: "vercel/next.js", color: "#ffffff" },
    { icon: Workflow, name: "Model Context Protocol", path: "modelcontextprotocol/python-sdk", color: "#bca5fe" },
    { icon: SiHuggingface, name: "Hugging Face Hub", path: "huggingface/huggingface_hub", color: "#ffd35c" },
];

const awards = [
    {
        title: "InnovateX 4.0",
        result: "4th place",
        text: "My team placed fourth among more than 100 teams in a 24-hour international hackathon at Presidency University, Bengaluru.",
    },
    {
        title: "TechVerse Hackathon",
        result: "8th overall",
        text: "We advanced to the top 40 from over 120 teams at Beaary’s Institute of Technology, Mangalore. We placed third in Rural Tech and eighth overall.",
    },
    {
        title: "Economic Times AI Hackathon 2.0",
        result: "Semi-finalist",
        text: "I reached the second round of the online competition, which drew more than 80,000 participants.",
    },
    {
        title: "SkilStation Summer School",
        result: "Best performance",
        text: "I qualified for the final round of the Summer School Hackathon and earned a Best Performance Certificate in a field of over 2,000 teams.",
    },
];

function NumberStat({ value, suffix, label }: typeof stats[number]) {
    const ref = useRef<HTMLSpanElement>(null);
    const visible = useInView(ref, {once:true});
    const reduced = useReducedMotion();
    useEffect(() => {
        const element = ref.current!;
        if (!visible || reduced) {
            element.textContent = String(value);
            return;
        }
        const controls = animate(0, value, {
            duration: 1.25, ease: "easeOut",
            onUpdate: n => { element.textContent = String(Math.round(n)); },
        });
        return () => controls.stop();
    }, [visible, reduced, value]);
    return <div>
        <dt>{label}</dt>
        <dd aria-label={value+suffix}><span ref={ref}>{value}</span><span>{suffix}</span></dd>
    </div>;
}

export default function Activities() {
    return (
        <Section id="activities" number="04" label="Recognition" title="Achievements">
            <dl className="work-stats">
                {stats.map(stat => <NumberStat key={stat.label} {...stat} />)}
            </dl>
            <div className="record-layout">
                <div>
                    <div className="work-subhead"><h3>Hackathons</h3><Trophy /></div>
                    <div className="award-list">
                        {awards.map(award => (
                            <details key={award.title}>
                                <summary>
                                    <span><span className="award-result">{award.result}</span>
                                    <strong>{award.title}</strong></span>
                                    <Plus size={20} />
                                </summary>
                                <p>{award.text}</p>
                            </details>
                        ))}
                    </div>
                </div>
                <div>
                    <div className="work-subhead"><h3>Open source</h3><GitPullRequest /></div>
                    {repositories.map(({icon: Icon, name, path, color}) => (
                        <a className="repo-row" key={path} href={"https://github.com/" + path} target="_blank" rel="noreferrer">
                            <Icon size={25} color={color} />
                            <span><strong>{name}</strong><small>{path}</small></span>
                            <ArrowUpRight size={19} />
                        </a>
                    ))}
                </div>
            </div>
        </Section>
    );
}
