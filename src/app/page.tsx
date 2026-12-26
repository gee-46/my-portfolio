import { ArrowUpRight, ArrowUp, Download, Github, Linkedin, Mail, Gamepad2 } from "lucide-react";
import AgentSimulationProvider from "@/components/agents/AgentSimulationProvider";
import Work from "@/components/v2/Work";
import { About, Recognition, Achievements, OpenSource } from "@/components/v2/Profile";
import { roles } from "@/data/experience";
import Navigation from "@/components/v2/Navigation";
import { purposes } from "@/data/credentials";

const email = "gautamchipkar46@gmail.com";
const socials = {GitHub:"https://github.com/gee-46", LinkedIn:"https://www.linkedin.com/in/gautam-n-chipkar/"};
const person = {"@context":"https://schema.org","@type":"Person", name:"Gautam N Chipkar",
  jobTitle:"AI Engineer & Software Developer", email, sameAs:Object.values(socials),
  url:"https://gautamnc-portfolio.vercel.app"};

function Hero(){
  return <section id="home" aria-labelledby="name">
    <div className="wrap stage">
      <div className="masthead" aria-hidden="true">
        <svg className="display" viewBox="0 0 1200 270" preserveAspectRatio="none">
          <defs><linearGradient id="ink" gradientUnits="userSpaceOnUse" x1="0" y1="22" x2="0" y2="238">
            <stop stopColor="#ff6957"/><stop offset=".31" stopColor="#ed3825"/>
            <stop offset=".48" stopColor="#c62115"/><stop offset="1" stopColor="#510703" stopOpacity="0"/>
          </linearGradient></defs>
          <text x="-10" y="246" fontSize="260" textLength="1220" lengthAdjust="spacingAndGlyphs" fill="url(#ink)">PORTFOLIO</text>
        </svg>
      </div>
      <div className="portrait">
        <svg viewBox="0 0 960 1280" role="img" aria-label="Portrait of Gautam N Chipkar">
          <defs><filter id="key" colorInterpolationFilters="sRGB">
            {/* Key the saturated red backdrop and grade the original photo in one pass. */}
            <feColorMatrix type="matrix" values=".35 .74 .11 0 -.11
              .35 .74 .11 0 -.11
              .35 .74 .11 0 -.11
              -4 5 0 0 3.2"/>
          </filter></defs>
          <image width="960" height="1280" href="/portrait.webp" filter="url(#key)"/>
        </svg>
      </div>
      <div className="intro">
        <p>Hello, I’m</p>
        <h1 id="name" className="display">Gautam N<br/>Chipkar<span>.</span></h1>
        <div className="role">
          <h2 className="display">AI Engineer &amp;<br/>Software Developer</h2>
          <p>Building intelligent systems, automation workflows and AI applications.</p>
          <div className="hero-actions">
            <a className="action" href="#about">About me <ArrowUpRight size={16}/></a>
            <a className="action resume-download" href="/gautam-n-chipkar-resume.pdf"
              download="Gautam N Chipkar - Resume.pdf" aria-label="Download resume (PDF)">
              Download resume <Download size={16} aria-hidden />
            </a>
          </div>
          <small>Based in Belagavi, India</small>
        </div>
      </div>
      <dl className="rail">
        {[[12,"Selected projects"],[String(roles.length).padStart(2,"0"),"Internships"],["’27","Graduation"]].map(([value,title])=>
          <div key={title}><dt>{title}</dt><dd className="display">{value}</dd></div>)}
      </dl>
    </div>
  </section>
}

function Contact(){
  return <section id="contact"><div className="wrap">
    <div className="invitation">
      <p className="eyebrow">Contact</p>
      <h2 className="section-title">Let’s work<br/><span>together.</span></h2>
      <p data-write="2"><span>I’m interested in AI engineering and backend roles. I graduate in June 2027.</span></p>
      <a className="action" href={"mailto:"+email+"?subject=Engineering%20role%20for%20Gautam%20Chipkar"}>Discuss a role <ArrowUpRight size={16}/></a>
    </div>
    <div className="connect">
      <a href={"mailto:"+email}><Mail/><span><small>Email</small><span data-write="5"><span>{email}</span></span></span></a>
      <a href={socials.LinkedIn} target="_blank" rel="noreferrer"><Linkedin/><span><small>LinkedIn</small>/in/gautam-n-chipkar</span></a>
      <a href={socials.GitHub} target="_blank" rel="noreferrer"><Github/><span><small>GitHub</small>gee-46</span></a>
      <a href="/game"><Gamepad2/><span><small>Play</small>Career Adventure</span></a>
    </div>
    <div className="recruiter">
      <p className="display signoff">Get in<br/><span>touch.</span></p>
      <p className="invite-note">What is your team building? Send me the role and one challenge you’re solving. I’ll walk you through a relevant project and the decisions behind it.</p>
    </div>
    <a href="#home" className="back" aria-label="Back to top"><ArrowUp/></a>
    <footer>© 2026 Gautam N Chipkar</footer>
  </div></section>
}

export default function Home(){
  return <AgentSimulationProvider>
    <script dangerouslySetInnerHTML={{__html:`
      if (performance.getEntriesByType('navigation')[0]?.type === 'reload') {
        history.scrollRestoration = 'manual';
        history.replaceState(history.state, '', location.pathname + location.search);
        window.scrollTo(0,0);
        window.addEventListener('DOMContentLoaded', () => window.scrollTo(0,0), {once:true});
        window.addEventListener('pageshow', () => {
          window.scrollTo(0,0);
          requestAnimationFrame(() => {
            window.scrollTo(0,0);
            history.scrollRestoration = 'auto';
          });
        }, {once:true});
      }
    `}}/>
    <script type="application/ld+json" dangerouslySetInnerHTML={{__html: JSON.stringify(person)}}/>
    <a href="#work" className="skip">Skip to work</a>
    <Navigation/>
    <main className="portfolio">
      <canvas className="scroll-ribbon" aria-hidden="true"/>
      <Hero/><About/><Work/>
      <a href="#about" className="stack-strip" aria-label="Explore my technical skills in About">
        <div className="stack-track" aria-hidden="true">
          {[0,1].map(copy=><div key={copy} className="stack-run">
            {Object.keys(purposes).map(tool=><span key={tool}>{tool}</span>)}
          </div>)}
        </div>
      </a>
      <Recognition/><Achievements/><OpenSource/><Contact/></main>
  </AgentSimulationProvider>
}
