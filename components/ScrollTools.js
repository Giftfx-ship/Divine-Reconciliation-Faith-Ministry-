"use client";
import {useEffect,useState} from "react";
export function ReadingProgress(){
  const [w,setW]=useState(0);
  useEffect(()=>{
    let raf=0;
    const onScroll=()=>{cancelAnimationFrame(raf);raf=requestAnimationFrame(()=>{
      const h=document.documentElement;
      const max=h.scrollHeight-h.clientHeight;
      setW(max>0?Math.min(100,(h.scrollTop/max)*100):0);
    });};
    onScroll();addEventListener("scroll",onScroll,{passive:true});
    return ()=>{removeEventListener("scroll",onScroll);cancelAnimationFrame(raf);};
  },[]);
  return <div className="readingProgress" aria-hidden="true"><span style={{width:w+"%"}}/></div>;
}
export function BackToTop(){
  const [show,setShow]=useState(false);
  useEffect(()=>{
    const onScroll=()=>setShow(scrollY>700);
    onScroll();addEventListener("scroll",onScroll,{passive:true});
    return ()=>removeEventListener("scroll",onScroll);
  },[]);
  return <button type="button" aria-label="Back to top" className={"backToTop"+(show?" show":"")}
    onClick={()=>scrollTo({top:0,behavior:"smooth"})}>↑</button>;
}
