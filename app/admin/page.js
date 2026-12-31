"use client";
import {useEffect,useState} from "react";
export default function Admin(){
 const [user,setUser]=useState(null);const [loading,setLoading]=useState(true);
 const [content,setContent]=useState([]);const [editions,setEditions]=useState([]);const [logs,setLogs]=useState([]);
 const [msg,setMsg]=useState("");const [form,setForm]=useState({type:"programs",title:"",category:"Program",date:"",time:"",venue:"No 9 Umusedeli, Kwale, Delta State",year:"",description:"",body:"",image:""});
 const [edition,setEdition]=useState({year:"",title:"",description:""});
 async function load(){const r=await fetch("/api/content");if(r.ok){const d=await r.json();setContent(d.content||[]);setEditions(d.editions||[]);if(!d.db)setMsg("Database not connected yet — set MONGODB_URI in hosting env.");}
   const l=await fetch("/api/logs");if(l.ok)setLogs((await l.json()).logs||[]);}
 useEffect(()=>{fetch("/api/auth").then(r=>r.json()).then(d=>{setUser(d.user);setLoading(false);if(d.user)load();});},[]);
 async function login(e){e.preventDefault();const fd=new FormData(e.target);
   const r=await fetch("/api/auth",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({username:fd.get("username"),password:fd.get("password")})});
   const d=await r.json();if(!r.ok){setMsg(d.error);return;}setUser(d.user);load();}
 function pickImage(e){const file=e.target.files[0];if(!file)return;if(file.size>2500000){setMsg("Image too large — use under 2.5MB.");return;}
   const reader=new FileReader();reader.onload=()=>setForm(f=>({...f,image:reader.result}));reader.readAsDataURL(file);}
 async function save(e){e.preventDefault();const r=await fetch("/api/content",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(form)});
   const d=await r.json();setMsg(r.ok?"Saved and published.":d.error);if(r.ok){setForm({type:"programs",title:"",category:"Program",date:"",time:"",venue:"No 9 Umusedeli, Kwale, Delta State",year:"",description:"",body:"",image:""});load();}}
 async function saveEdition(e){e.preventDefault();const r=await fetch("/api/content",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({kind:"edition",...edition})});
   const d=await r.json();setMsg(r.ok?"Edition saved.":d.error);if(r.ok){setEdition({year:"",title:"",description:""});load();}}
 async function import2026(){const r=await fetch("/api/content",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({kind:"import-2026"})});
   const d=await r.json();setMsg(r.ok?`Sunday School 2026: ${d.imported} lesson(s) imported (${d.total} total). You can now edit them below.`:d.error);if(r.ok)load();}
 async function remove(id,kind){if(!confirm("Delete this item?"))return;await fetch("/api/content",{method:"DELETE",headers:{"Content-Type":"application/json"},body:JSON.stringify({id,kind})});load();}
 async function logout(){await fetch("/api/auth",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({action:"logout"})});setUser(null);}
 if(loading)return <div className="adminWrap"><h1>Admin</h1><p>Loading…</p></div>;
 if(!user)return <div className="adminWrap"><div className="panel" style={{maxWidth:520,margin:"60px auto"}}><img src="/logo.svg" alt="" style={{width:90,height:90,borderRadius:"50%"}}/><h1>Church Admin</h1><p>Private login for authorised church administrators.</p>{msg&&<p style={{color:"#c8102e"}}>{msg}</p>}<form onSubmit={login}><label>Username<input name="username" required autoComplete="username"/></label><label>Password<input name="password" type="password" required autoComplete="current-password"/></label><button>Log in</button></form></div></div>;
 return <div className="adminWrap"><div className="row" style={{justifyContent:"space-between"}}><div><h1>Church Admin</h1><p>Logged in as <b>{user}</b></p></div><div className="row"><a href="/"><button className="ghost">View site</button></a><button onClick={logout}>Log out</button></div></div>
 {msg&&<div className="panel">{msg}</div>}
 <section className="panel"><h2>{form._id?"Edit content":"Upload / publish content"}</h2><form onSubmit={save}>
 <label>Section<select value={form.type} onChange={e=>setForm({...form,type:e.target.value})}><option value="programs">Programs (flyer)</option><option value="lessons">Sunday School lesson</option><option value="messages">Messages</option><option value="announcements">Announcements</option><option value="biography">Biography</option></select></label>
 <label>Title<input required value={form.title} onChange={e=>setForm({...form,title:e.target.value})}/></label>
 <label>Category<input value={form.category} onChange={e=>setForm({...form,category:e.target.value})}/></label>
 <div className="row"><label style={{flex:1}}>Date<input value={form.date} onChange={e=>setForm({...form,date:e.target.value})} placeholder="2026-12-31"/></label>
 <label style={{flex:1}}>Time<input value={form.time} onChange={e=>setForm({...form,time:e.target.value})} placeholder="9:00 PM Prompt"/></label>
 <label style={{flex:1}}>Sunday School year<input value={form.year} onChange={e=>setForm({...form,year:e.target.value})} placeholder="2026"/></label></div>
 <label>Venue<input value={form.venue} onChange={e=>setForm({...form,venue:e.target.value})}/></label>
 <label>Flyer / image (under 2.5MB)<input type="file" accept="image/*" onChange={pickImage}/></label>
 {form.image&&<img src={form.image} alt="" style={{maxWidth:260,borderRadius:16}}/>}
 <label>Short description<textarea rows="3" value={form.description} onChange={e=>setForm({...form,description:e.target.value})}/></label>
 <label>Full text<textarea rows="6" value={form.body} onChange={e=>setForm({...form,body:e.target.value})}/></label>
 <button>{form._id?"Save changes":"Publish"}</button></form></section>
 <section className="panel"><h2>Sunday School editions</h2><p>The 19 Sunday School 2026 lessons are built into the site. Import them into the database to edit them here.</p><p><button type="button" onClick={import2026}>Import Sunday School 2026 lessons</button></p><form onSubmit={saveEdition}>
 <label>Year<input required value={edition.year} onChange={e=>setEdition({...edition,year:e.target.value})} placeholder="2027"/></label>
 <label>Title<input required value={edition.title} onChange={e=>setEdition({...edition,title:e.target.value})} placeholder="Sunday School 2027"/></label>
 <label>Description<textarea rows="2" value={edition.description} onChange={e=>setEdition({...edition,description:e.target.value})}/></label>
 <button>{edition._id?"Save edition":"Add edition"}</button></form>
 {editions.map(e=><div className="item" key={e._id}><span><b>{e.year}</b> — {e.title}</span><span className="row"><button className="ghost" onClick={()=>setEdition(e)}>Edit</button><button className="danger" onClick={()=>remove(e._id,"edition")}>Delete</button></span></div>)}</section>
 <section className="panel"><h2>Published content</h2>{content.length?content.map(c=><div className="item" key={c._id}><span><b>{c.type}</b> — {c.title} {c.year?`(${c.year})`:""}</span><span className="row"><button className="ghost" onClick={()=>{setForm({...form,...c});window.scrollTo(0,0);}}>Edit</button><button className="danger" onClick={()=>remove(c._id)}>Delete</button></span></div>):<p>Nothing uploaded yet. Published items will show here.</p>}</section>
 <section className="panel"><h2>Activity logs</h2>{logs.length?<table><thead><tr><th>When</th><th>Who</th><th>Action</th><th>Detail</th></tr></thead><tbody>{logs.map(l=><tr key={l._id}><td>{new Date(l.at).toLocaleString()}</td><td>{l.actor}</td><td>{l.action}</td><td>{l.detail}</td></tr>)}</tbody></table>:<p>No activity logged yet.</p>}</section>
 </div>;
}
