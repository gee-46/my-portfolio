"use client";

import { useLayoutEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import { scrollRibbon } from "./scrollRibbon";

export default function Motion(){
  useLayoutEffect(()=>{
    const navigation=performance.getEntriesByType("navigation")[0] as PerformanceNavigationTiming | undefined;
    if(navigation?.type==="reload")window.scrollTo(0,0);
    gsap.registerPlugin(ScrollTrigger);
    const stage = document.querySelector(".stage")!;
    const header = document.querySelector("header")!;
    const context = gsap.context(()=>{
      const lenis = new Lenis({lerp:.115, prevent:node=>node.tagName==="DIALOG"});
      const ribbon=scrollRibbon(document.querySelector<HTMLCanvasElement>(".scroll-ribbon")!);
      const tick = (seconds:number)=>{
        lenis.raf(seconds*1000);
        ribbon.paint(seconds);
      };
      gsap.ticker.add(tick);
      lenis.on("scroll", ScrollTrigger.update);
      function navigate(event:MouseEvent){
        if(event.defaultPrevented || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
        const link = (event.target as Element).closest<HTMLAnchorElement>('a[href^="#"]');
        const target = link && document.getElementById(link.hash.slice(1));
        if(!link || !target) return;
        event.preventDefault();
        if(location.hash!==link.hash) history.pushState(null,"",link.hash);
        lenis.scrollTo(target,{offset:-64, duration:1.05, onComplete:()=>{
          target.tabIndex=-1;
          target.focus({preventScroll:true});
        }});
      }
      document.addEventListener("click",navigate);
      if(!location.hash && scrollY<10){
        const intro=gsap.timeline({defaults:{ease:"power3.out",duration:.85,clearProps:"transform,opacity,clipPath"}});
        intro.from(header,{opacity:0,y:-8},1.1)
          .from(".intro>p",{opacity:0,duration:.18},1.24)
          .from(".intro h1",{clipPath:"inset(0 0 50% 0)",opacity:0,ease:"steps(3)",duration:.36},1.32)
          .from(".portrait",{opacity:0,y:18,duration:.44},1.51)
          .from(".masthead",{clipPath:"inset(0 100% 0 0)",duration:.62},1.73)
          .from(".role>*",{clipPath:"inset(0 100% 0 0)",stagger:.18,duration:.58,ease:"steps(16)"},2.35)
          .from(".rail div",{opacity:0,y:8,stagger:.12},2.68);
        const finish=()=>{if(scrollY>1)intro.progress(1)};
        addEventListener("scroll",finish);
        intro.eventCallback("onComplete",()=>removeEventListener("scroll",finish));
        intro.eventCallback("onInterrupt",()=>removeEventListener("scroll",finish));
      }
      gsap.to(stage,{yPercent:4,opacity:.78,ease:"none",scrollTrigger:{trigger:"#home",start:"top top",end:"bottom top",scrub:true}});
      document.querySelectorAll(".section-title,[data-reveal]").forEach(element=>{
        gsap.from(element,{y:34,opacity:0,duration:.72,ease:"power3.out",clearProps:"transform,opacity",
          scrollTrigger:{trigger:element,start:"top 96%",once:true}});
      });
      document.querySelectorAll<HTMLElement>("[data-counter]").forEach(el=>{
        const value = Number(el.dataset.counter);
        const counter={n:0};
        gsap.to(counter,{n:value,duration:1.1,snap:{n:1},onUpdate:()=>{el.textContent=String(counter.n)},
          scrollTrigger:{trigger:el,start:"top 95%",once:true}});
      });
      const fields = document.querySelectorAll<HTMLElement>(".masthead,.portrait,.intro,.role p");
      fields.forEach((el,i)=>{
        const opening=el.closest("#home");
        el.dataset.tool=["Python","Vision","RAG","SQL"][i%4]+"   "+(i%2?"Sizing":"Typing");
        if(opening && (scrollY>10 || location.hash)) return;
        const flash=gsap.timeline(opening ? {delay:[1.12,1.2,1.16,2.28][i]} : {
          scrollTrigger:{trigger:el,start:"top 90%",once:true}
        });
        flash.call(()=>el.classList.add("selecting"),[],0)
          .call(()=>el.classList.remove("selecting"),[],opening ? [1.02,.74,.79,1.01][i] : .9+(i%3)*.23);
      });
      let refresh:number;
      const observer = new ResizeObserver(()=>{
        cancelAnimationFrame(refresh);
        refresh=requestAnimationFrame(()=>{lenis.resize();ScrollTrigger.refresh()});
      });
      observer.observe(document.body);
      return ()=>{
        fields.forEach(el=>el.classList.remove('selecting'));
        observer.disconnect();
        cancelAnimationFrame(refresh);
        document.removeEventListener("click",navigate);
        gsap.ticker.remove(tick);
        ribbon.dispose();
        lenis.destroy();
        document.querySelectorAll<HTMLElement>("[data-counter]").forEach(el=>el.textContent=el.dataset.counter!);
      };
    });
    stage.classList.add("ready");
    header.classList.add("ready");
    return ()=>context.revert();
  },[]);
  return null;
}
