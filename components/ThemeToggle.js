"use client";
import {useEffect,useState} from "react";
export default function ThemeToggle(){
  const [theme,setTheme]=useState("light");
  useEffect(()=>{setTheme(document.documentElement.dataset.theme||"light");},[]);
  const toggle=()=>{
    const next=theme==="dark"?"light":"dark";
    setTheme(next);document.documentElement.dataset.theme=next;
    try{localStorage.setItem("drfm-theme",next);}catch(e){}
  };
  return <button type="button" className="themeToggle" onClick={toggle}
    aria-label={theme==="dark"?"Switch to light theme":"Switch to dark theme"}>
    <span aria-hidden="true">{theme==="dark"?"☀":"☾"}</span>
    <small>{theme==="dark"?"Light":"Dark"}</small></button>;
}
