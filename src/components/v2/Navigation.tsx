"use client";
import { useEffect, useRef, useState } from "react";
import { Menu, X } from "lucide-react";
const links = ["Home","About","Work","Experience","Achievements","Open Source","Contact"];
export default function Navigation(){
  const [active,setActive] = useState("home");
  const [open,setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);
  useEffect(()=>{
    const sections = Array.from(document.querySelectorAll<HTMLElement>("main > section"));
    function update(){
      const current = sections.filter(s=>s.getBoundingClientRect().top <= innerHeight*.36).pop()?.id;
      setActive(current === "recognition" ? "experience" : current || "home");
    }
    function close(){setOpen(false)}
    update();
    addEventListener("scroll",update,{passive:true});
    addEventListener("resize",close);
    return ()=>{removeEventListener("scroll",update); removeEventListener("resize",close)};
  },[]);
  return <header className="topbar" onKeyDown={e=>{
    if(e.key==="Escape"){setOpen(false);toggle.current?.focus()}
  }} onBlur={e=>{if(!e.currentTarget.contains(e.relatedTarget))setOpen(false)}}>
    <div className="wrap">
      <a href="#home" className="brand display" aria-label="Gautam N Chipkar home" onClick={()=>setOpen(false)}>G</a>
      <button className="toggle" ref={toggle} aria-label="Toggle navigation" aria-controls="menu" aria-expanded={open} onClick={()=>setOpen(!open)}>{open?<X/>:<Menu/>}</button>
      <nav id="menu" aria-label="Main" data-open={open}>
        {links.map(label=><a key={label} href={"#"+(label==="Experience"?"recognition":label.toLowerCase().replace(" ","-"))} aria-current={active===label.toLowerCase().replace(" ","-")?"location":undefined} onClick={()=>setOpen(false)}>{label}</a>)}
      </nav>
    </div>
  </header>
}