"use client";

import { useState } from "react";
import { ArrowUp, ArrowUpRight, Check, Copy, Github, Linkedin } from "lucide-react";
import "./work/work.css";

const email = "gautamchipkar46@gmail.com";

export default function Contact() {
    const [status, setStatus] = useState("");
    async function copyAddress() {
        try {
            await navigator.clipboard.writeText(email);
            setStatus("Copied");
        } catch {
            setStatus("Select the email address to copy it");
        }
        window.setTimeout(() => setStatus(""), 2400);
    }

    return (
        <section id="contact" className="work-section" aria-labelledby="contact-title">
            <div className="work-width">
                <div className="invitation">
                    <p className="work-label"><span>05</span>Contact</p>
                    <h2 id="contact-title">Let’s talk<span>.</span></h2>
                    <p>Have an AI project in mind or a role to discuss?</p>
                    <div className="mail-line">
                        <a href={"mailto:" + email}>{email} <ArrowUpRight /></a>
                        <button className="work-round" aria-label="Copy email address" onClick={copyAddress}>
                            {status === "Copied" ? <Check /> : <Copy />}
                        </button>
                        <span role="status">{status}</span>
                    </div>
                </div>
                <div className="silk" aria-hidden="true" />
                <div className="contact-links">
                    <a className="work-link" href="https://github.com/gee-46" target="_blank" rel="noreferrer"><Github />GitHub<ArrowUpRight /></a>
                    <a className="work-link" href="https://www.linkedin.com/in/gautam-n-chipkar/" target="_blank" rel="noreferrer"><Linkedin />LinkedIn<ArrowUpRight /></a>
                </div>
                <footer className="work-end">
                    <p>© {new Date().getFullYear()} Gautam N Chipkar</p>
                    <span>Belagavi, India</span>
                    <button onClick={() => window.scrollTo({top:0, behavior:matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth"})}>Back to top <ArrowUp size={16}/></button>
                </footer>
            </div>
        </section>
    );
}
