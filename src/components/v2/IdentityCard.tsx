"use client";

import dynamic from "next/dynamic";
import { Component, type ReactNode, useCallback, useEffect, useRef, useState } from "react";

const Badge = dynamic(()=>import("../LanyardBadge"),{ssr:false});

class BadgeBoundary extends Component<{children:ReactNode; onFailure:()=>void}> {
  state={failed:false};
  static getDerivedStateFromError(){return {failed:true}}
  componentDidCatch(){this.props.onFailure()}
  render(){return this.state.failed ? null : this.props.children}
}

// The pre-rendered faces come from the same texture functions as the WebGL model.
function FlatBadge(){
  const [back,setBack]=useState(false);
  const start=useRef(0);
  const moved=useRef(false);
  return <button type="button" className="flat-id" aria-label="Flip ID card" aria-pressed={back}
    onPointerDown={e=>{
      start.current=e.clientX;
      moved.current=false;
      e.currentTarget.setPointerCapture(e.pointerId);
    }}
    onPointerMove={e=>{
      if(!e.currentTarget.hasPointerCapture(e.pointerId))return;
      const delta=e.clientX-start.current;
      if(Math.abs(delta)>4)moved.current=true;
      e.currentTarget.style.rotate=Math.max(-22,Math.min(22,-delta/4))+"deg";
    }}
    onLostPointerCapture={e=>{e.currentTarget.style.rotate=""}}
    onClick={e=>{if(!moved.current || e.detail===0)setBack(prev=>!prev)}}>
    <span />
  </button>;
}

export default function IdentityCard(){
  const host=useRef<HTMLElement>(null);
  const [visible,setVisible]=useState(false);
  const [ready,setReady]=useState(false);
  const [failed,setFailed]=useState(false);
  const showModel=useCallback(()=>setReady(true),[]);
  useEffect(()=>{
    const observer=new IntersectionObserver(([entry])=>{
      if(!entry.isIntersecting)setReady(false);
      setVisible(entry.isIntersecting);
    },{rootMargin:"0px"});
    observer.observe(host.current!);
    const canvas=document.createElement("canvas");
    const gl=canvas.getContext("webgl2");
    if(!gl)setFailed(true);
    gl?.getExtension("WEBGL_lose_context")?.loseContext();
    const node=host.current!;
    const lost=()=>setFailed(true);
    node.addEventListener("webglcontextlost",lost,true);
    return ()=>{observer.disconnect();node.removeEventListener("webglcontextlost",lost,true)};
  },[]);
  const active=visible && ready && !failed;
  return <figure ref={host} className="identity" aria-label="Gautam N Chipkar, AI and Data Science Engineer">
    {!active && <FlatBadge/>}
    {visible && !failed && <BadgeBoundary onFailure={()=>setFailed(true)}>
      <Badge className="h-full w-full" onReady={showModel}/>
    </BadgeBoundary>}
    <figcaption>{active ? "Drag ID · Double tap to flip" : "Drag ID · Tap to flip"}</figcaption>
  </figure>;
}