"use client";
import {useEffect,useState} from "react";
export default function ThemeToggle(){
  const [theme,setTheme]=useState("light");
  useEffect(()=>{setTheme(document.documentElement.dataset.theme||"light");},[]);
  const choose=(next)=>{
    setTheme(next);document.documentElement.dataset.theme=next;
    try{localStorage.setItem("drfm-theme",next);}catch(e){}
  };
  return <div className="themeSwitch" role="group" aria-label="Theme selection">
    <span className="themeSwitchLabel">Theme</span>
    <button type="button" className={theme==="light"?"on":""} aria-pressed={theme==="light"}
      onClick={()=>choose("light")}><span aria-hidden="true">☀</span> Light</button>
    <button type="button" className={theme==="dark"?"on":""} aria-pressed={theme==="dark"}
      onClick={()=>choose("dark")}><span aria-hidden="true">☾</span> Dark</button>
  </div>;
}
