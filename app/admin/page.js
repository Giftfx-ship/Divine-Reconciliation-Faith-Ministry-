"use client";
import {useEffect,useMemo,useRef,useState} from "react";
import {SETTINGS_GROUPS} from "../../lib/settingsDefaults";

const EMPTY_FORM={type:"programs",title:"",category:"Program",theme:"",date:"",dateLabel:"",time:"",venue:"No 9 Umusedeli, Kwale, Delta State",year:"",description:"",body:"",image:""};
const TYPE_LABELS={programs:"Programs",lessons:"Sunday School",messages:"Messages",announcements:"Announcements",biography:"Biography","book-days":"21 Days Book"};


function SiteField({field,value,onChange,onImage}){
 if(field.type==="toggle")return <div className="adminField"><label className="adminToggle"><input type="checkbox" checked={value!==false&&value!=="no"} onChange={e=>onChange(field.key,e.target.checked)}/><span>{field.label}</span><b>{value!==false&&value!=="no"?"ON":"OFF"}</b></label><p className="adminHelp">Tap to switch on or off, then tap Save below.</p></div>;
 if(field.type==="image")return <div className="adminField"><label>{field.label}<input type="file" accept="image/*" onChange={e=>onImage(field.key,e)}/></label>
   {value?<><img className="adminImgPreview" src={value} alt="Current upload"/><p><button type="button" className="danger" onClick={()=>onChange(field.key,"")}>Delete photo</button></p></>
   :<p className="adminHelp">No photo yet, the section shows the church logo mark until one is uploaded.</p>}</div>;
 if(field.type==="rows"){const rows=Array.isArray(value)?value:[];
   const setRow=(i,k,v)=>onChange(field.key,rows.map((r,j)=>j===i?{...r,[k]:v}:r));
   return <div className="adminField"><span className="adminFieldLabel">{field.label}</span>
    {rows.map((row,i)=><div className="adminRowCard" key={i}>
      <div className="adminRowHead"><b>#{i+1} {row.title||row.name||row.q||""}</b>
      <button type="button" className="danger" onClick={()=>onChange(field.key,rows.filter((_,j)=>j!==i))}>Delete</button></div>
      {field.rowFields.map(([k,label])=><label key={k}>{label}{k==="text"||k==="a"||k==="description"
        ?<textarea rows="2" value={row[k]||""} onChange={e=>setRow(i,k,e.target.value)}/>
        :<input value={row[k]||""} onChange={e=>setRow(i,k,e.target.value)}/>}</label>)}
    </div>)}
    <button type="button" className="ghost" onClick={()=>onChange(field.key,[...rows,Object.fromEntries(field.rowFields.map(([k])=>[k,""]))])}>+ Add row</button>
   </div>;}
 if(field.type==="textarea")return <label>{field.label}<textarea rows="3" value={value||""} onChange={e=>onChange(field.key,e.target.value)}/></label>;
 return <label>{field.label}<input value={value||""} onChange={e=>onChange(field.key,e.target.value)}/></label>;
}

export default function Admin(){
 const [user,setUser]=useState(null);const [loading,setLoading]=useState(true);
 const [content,setContent]=useState([]);const [editions,setEditions]=useState([]);const [logs,setLogs]=useState([]);
 const [msg,setMsg]=useState("");const [msgError,setMsgError]=useState(false);
 const [form,setForm]=useState(EMPTY_FORM);
 const [edition,setEdition]=useState({year:"",title:"",description:""});
 const [section,setSection]=useState("overview");
 const [filter,setFilter]=useState("all");const [query,setQuery]=useState("");
 const [selected,setSelected]=useState([]);const [storage,setStorage]=useState(null);
 const [enquiries,setEnquiries]=useState([]);const [enqQuery,setEnqQuery]=useState("");const [enqTopic,setEnqTopic]=useState("all");const [enqStatus,setEnqStatus]=useState("all");const [enqSelected,setEnqSelected]=useState([]);const [enqOpen,setEnqOpen]=useState("");
 const [flags,setFlags]=useState({});const [site,setSite]=useState(null);const [overridden,setOverridden]=useState([]);
 const [savingGroup,setSavingGroup]=useState("");const [openGroup,setOpenGroup]=useState("");
 const [formStart,setFormStart]=useState(EMPTY_FORM);const [editionStart,setEditionStart]=useState({year:"",title:"",description:""});
 const [siteStart,setSiteStart]=useState(null);
 const [publishing,setPublishing]=useState(false);const publishingRef=useRef(false);
 const [savingEdition,setSavingEdition]=useState(false);const editionRef=useRef(false);

 function note(text,isError=false){setMsg(text);setMsgError(isError);}
 useEffect(()=>{if(!msg)return;const t=setTimeout(()=>setMsg(""),8000);return ()=>clearTimeout(t);},[msg]);
 const plainError=d=>(d&&d.error&&!/^[A-Z_]+$/.test(d.error))?d.error:"Something went wrong. Please try again.";
 async function load(){const r=await fetch("/api/content");if(r.ok){const d=await r.json();setContent(d.content||[]);setEditions(d.editions||[]);setStorage(d.storage||null);setFlags(d.flags||{});setSelected(s=>s.filter(id=>(d.content||[]).some(c=>c._id===id)));if(!d.db)note("Database not connected yet, set MONGODB_URI in hosting env.",true);}
   const l=await fetch("/api/logs");if(l.ok)setLogs((await l.json()).logs||[]);
   const st=await fetch("/api/settings");if(st.ok){const sd=await st.json();setSite(sd.values);setSiteStart(sd.values);setOverridden(sd.overridden||[]);}
   const eq=await fetch("/api/enquiries");if(eq.ok){const ed=await eq.json();setEnquiries(ed.enquiries||[]);setEnqSelected(sel=>sel.filter(id=>(ed.enquiries||[]).some(e=>e._id===id)));}}
 useEffect(()=>{fetch("/api/auth").then(r=>r.json()).then(d=>{setUser(d.user);setLoading(false);if(d.user)load();});},[]);
 async function login(e){e.preventDefault();const fd=new FormData(e.target);
   const r=await fetch("/api/auth",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({username:fd.get("username"),password:fd.get("password")})});
   const d=await r.json().catch(()=>({}));if(!r.ok){note(d.error==="Invalid username or password."?"Wrong username or password. Please check and try again.":plainError(d),true);return;}setUser(d.user);note("✓ Welcome! You are logged in successfully.");load();}
 function pickImage(e){const file=e.target.files[0];if(!file)return;if(file.size>2500000){note("Image too large, use under 2.5MB.",true);return;}
   const reader=new FileReader();reader.onload=()=>setForm(f=>({...f,image:reader.result}));reader.readAsDataURL(file);}
 async function save(e){e.preventDefault();
   if(publishingRef.current)return; // laggy repeated taps must not post copies
   publishingRef.current=true;setPublishing(true);
   try{const r=await fetch("/api/content",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(form)});
   const d=await r.json().catch(()=>({}));const wasEdit=!!form._id;
   note(r.ok?(d.duplicate?"✓ Already published a moment ago. No duplicate was created, the first one is live on the website.":wasEdit?"✓ Saved successfully, your changes are now live on the website.":"✓ Published successfully, it is now live on the website."):plainError(d),!r.ok);
   if(r.ok){setForm(EMPTY_FORM);setFormStart(EMPTY_FORM);setSection("content");load();}
   }catch{note("Network problem. Nothing was published twice, please check your connection and try again.",true);}
   finally{publishingRef.current=false;setPublishing(false);}}
 async function saveEdition(e){e.preventDefault();
   if(editionRef.current)return;editionRef.current=true;setSavingEdition(true);
   try{const r=await fetch("/api/content",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({kind:"edition",...edition})});
   const d=await r.json().catch(()=>({}));note(r.ok?(d.duplicate?"✓ Already saved a moment ago. No duplicate was created.":"✓ Sunday School year saved successfully, it is now on the website."):plainError(d),!r.ok);if(r.ok){setEdition({year:"",title:"",description:""});setEditionStart({year:"",title:"",description:""});load();}
   }catch{note("Network problem. Please check your connection and try again.",true);}
   finally{editionRef.current=false;setSavingEdition(false);}}
 async function import2026(){const r=await fetch("/api/content",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({kind:"import-2026"})});
   const d=await r.json();note(r.ok?`✓ Success! ${d.imported} Sunday School 2026 lesson(s) brought in (${d.total} total). You can now edit them in Published items.`:plainError(d),!r.ok);if(r.ok)load();}
 async function importKind(kind,label){const r=await fetch("/api/content",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({kind})});
   const d=await r.json();note(r.ok?`✓ Success! ${label}: ${d.imported} brought in (${d.total} total). You can now edit or delete them.`:plainError(d),!r.ok);if(r.ok)load();}
 function setSiteField(key,value){setSite(prev=>({...prev,[key]:value}));}
 async function saveGroup(group){if(!site)return;setSavingGroup(group.id);
   const values={};for(const f of group.fields)values[f.key]=site[f.key];
   const r=await fetch("/api/settings",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({group:group.id,values})});
   const d=await r.json().catch(()=>({}));setSavingGroup("");
   note(r.ok?`✓ "${group.title}" saved successfully, the website is updated.`:(d.error||"Something went wrong. Please try again."),!r.ok);if(r.ok)load();}
 async function resetGroup(group){if(!confirm(`Reset "${group.title}" back to the original default text?\n\nYour edits in this section will be deleted from the database.`))return;
   const r=await fetch("/api/settings",{method:"DELETE",headers:{"Content-Type":"application/json"},body:JSON.stringify({group:group.id})});
   const d=await r.json().catch(()=>({}));note(r.ok?`✓ "${group.title}" is back to the original text.`:(d.error||"Something went wrong. Please try again."),!r.ok);if(r.ok)load();}
 function pickSiteImage(key,e){const file=e.target.files[0];if(!file)return;if(file.size>2500000){note("Image too large, use under 2.5MB.",true);return;}
   const reader=new FileReader();reader.onload=()=>setSiteField(key,reader.result);reader.readAsDataURL(file);}
 async function remove(id,kind){if(!confirm("Are you sure you want to delete this?\n\nIt will be removed from the website and cannot be brought back."))return;
   const r=await fetch("/api/content",{method:"DELETE",headers:{"Content-Type":"application/json"},body:JSON.stringify({id,kind})});
   const d=await r.json().catch(()=>({}));note(r.ok?"✓ Deleted successfully, it is removed from the website.":(d.error||"Something went wrong. Please try again."),!r.ok);load();}
 function toggleSelect(id){setSelected(s=>s.includes(id)?s.filter(x=>x!==id):[...s,id]);}
 async function removeSelected(){if(!selected.length)return;
   if(!confirm(`Delete ${selected.length} selected item(s) from the database?\n\nThis permanently removes them (including their images) to free space and cannot be undone.`))return;
   const r=await fetch("/api/content",{method:"DELETE",headers:{"Content-Type":"application/json"},body:JSON.stringify({ids:selected})});
   const d=await r.json().catch(()=>({}));note(r.ok?`✓ ${d.deleted} item(s) deleted successfully, removed from the website.`:(d.error||"Something went wrong. Please try again."),!r.ok);
   if(r.ok)setSelected([]);load();}
 async function clearLogs(){if(!logs.length)return;
   if(!confirm(`Clear all ${logs.length} activity log(s) shown (and every log in the database)?\n\nThis frees space. One "logs cleared" record will be kept.`))return;
   const r=await fetch("/api/logs",{method:"DELETE"});
   const d=await r.json().catch(()=>({}));note(r.ok?`✓ Activity record cleared successfully (${d.cleared} removed).`:(d.error||"Something went wrong. Please try again."),!r.ok);load();}
 async function toggleEnquiry(e){const next=enqOpen===e._id?"":e._id;setEnqOpen(next);
   if(next&&e.status!=="read"){await fetch("/api/enquiries",{method:"PATCH",headers:{"Content-Type":"application/json"},body:JSON.stringify({id:e._id,status:"read"})});
     setEnquiries(list=>list.map(x=>x._id===e._id?{...x,status:"read"}:x));}}
 async function markEnquiry(e,status){const r=await fetch("/api/enquiries",{method:"PATCH",headers:{"Content-Type":"application/json"},body:JSON.stringify({id:e._id,status})});
   if(r.ok){setEnquiries(list=>list.map(x=>x._id===e._id?{...x,status}:x));note(status==="read"?"✓ Marked as read.":"✓ Marked as new.");}else note("Something went wrong. Please try again.",true);}
 async function deleteEnquiries(ids){if(!ids.length)return;
   if(!confirm(`Delete ${ids.length} enquiry(ies) from the database?\n\nThis permanently frees the space and cannot be undone.`))return;
   const r=await fetch("/api/enquiries",{method:"DELETE",headers:{"Content-Type":"application/json"},body:JSON.stringify({ids})});
   const d=await r.json().catch(()=>({}));note(r.ok?`✓ ${d.deleted} enquiry(ies) deleted successfully.`:(d.error||"Something went wrong. Please try again."),!r.ok);
   if(r.ok){setEnqSelected([]);load();}}
 async function logout(){await fetch("/api/auth",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({action:"logout"})});setUser(null);note("✓ You have logged out successfully.");}

 const counts=useMemo(()=>{const c={};for(const item of content)c[item.type]=(c[item.type]||0)+1;return c;},[content]);
 const visible=useMemo(()=>content.filter(c=>(filter==="all"||c.type===filter)&&(!query||`${c.title} ${c.category||""} ${c.year||""}`.toLowerCase().includes(query.toLowerCase()))),[content,filter,query]);
 const fmtMB=b=>b==null?",":`${(b/1048576).toFixed(b<1048576?2:1)} MB`;
 const storagePct=storage?Math.min(100,Math.max(storage.totalSize?0.4:0,(storage.totalSize/storage.limitBytes)*100)):0;
 const allVisibleSelected=visible.length>0&&visible.every(c=>selected.includes(c._id));
 const unreadEnquiries=enquiries.filter(e=>e.status!=="read").length;
 const visibleEnquiries=useMemo(()=>enquiries.filter(e=>(enqTopic==="all"||e.topic===enqTopic)&&(enqStatus==="all"||(enqStatus==="read"?e.status==="read":e.status!=="read"))&&(!enqQuery||`${e.name} ${e.contact} ${e.topic} ${e.message}`.toLowerCase().includes(enqQuery.toLowerCase()))),[enquiries,enqTopic,enqStatus,enqQuery]);
 const allEnqSelected=visibleEnquiries.length>0&&visibleEnquiries.every(e=>enqSelected.includes(e._id));
 const pastorGroup=SETTINGS_GROUPS.find(g=>g.id==="pastor");
 const biographyGroup=SETTINGS_GROUPS.find(g=>g.id==="biography");
 function addNew(type,category){const f={...EMPTY_FORM,type,category};setForm(f);setFormStart(f);go("publish");}
 function openWebsiteGroup(id){setOpenGroup(id);go("website");}
 function typeBlock(type,title,addLabel,emptyText){const items=content.filter(c=>c.type===type);return <div className="adminHomeBlock">
   <div className="adminHomeHead"><h2>{title}</h2><button type="button" onClick={()=>addNew(type,title.replace(/s$/,""))}>{addLabel}</button></div>
   {items.length?<div className="adminList">{items.map(c=><div className="adminItem" key={c._id}>
     <span className="adminTag">{TYPE_LABELS[c.type]||c.type}</span>
     <span className="adminItemMain"><b>{c.title}</b><small>{[c.theme,c.dateLabel||c.date,c.time,c.category].filter(Boolean).join(" · ")||"On the website"}</small></span>
     <span className="adminActions">
      <button className="ghost" onClick={()=>startEdit(c)}>Edit</button>
      <button className="danger" onClick={()=>remove(c._id)}>Delete</button>
     </span></div>)}</div>
   :<div className="adminEmpty"><b>Nothing here yet</b>{emptyText}</div>}
  </div>;}
 const nav=[["overview","Home"],["publish","Upload"],["enquiries",`Enquiries${unreadEnquiries?` (${unreadEnquiries} new)`:""}`],["content","Published items"],["editions","Sunday School years"],["website","Edit website"],["logs","Activity record"]];
 function go(id){setSection(id);window.scrollTo({top:0,behavior:"smooth"});}
 const same=(a,b)=>JSON.stringify(a)===JSON.stringify(b);
 const formDirty=!same(form,formStart);
 const editionDirty=!same(edition,editionStart);
 function groupDirty(group){if(!site||!siteStart)return false;return group.fields.some(f=>!same(site[f.key],siteStart[f.key]));}
 function confirmDiscard(dirty){return !dirty||confirm("Throw away your changes?\n\nYou have not saved them. Tap OK to throw them away, or Cancel to keep editing.");}
 function startEdit(c){const f={...EMPTY_FORM,...c};setForm(f);setFormStart(f);go("publish");}
 function cancelForm(){if(!confirmDiscard(formDirty))return;setForm(EMPTY_FORM);setFormStart(EMPTY_FORM);note("Cancelled, nothing was changed.");go("overview");}
 function cancelEdition(){if(!confirmDiscard(editionDirty))return;const e={year:"",title:"",description:""};setEdition(e);setEditionStart(e);note("Cancelled, nothing was changed.");}
 function cancelGroup(group){if(!confirmDiscard(groupDirty(group)))return;
   if(siteStart)setSite(prev=>{const next={...prev};for(const f of group.fields)next[f.key]=siteStart[f.key];return next;});
   setOpenGroup("");note("Cancelled, nothing was changed.");}
 function cancelPastor(){if(!pastorGroup)return;if(!confirmDiscard(groupDirty(pastorGroup)))return;
   if(siteStart)setSite(prev=>{const next={...prev};for(const f of pastorGroup.fields)next[f.key]=siteStart[f.key];return next;});
   note("Cancelled, pastor details were not changed.");}
 function backHome(){if(section==="publish"&&!confirmDiscard(formDirty))return;
   if(section==="publish"){setForm(EMPTY_FORM);setFormStart(EMPTY_FORM);}
   if(section==="website"&&openGroup){const g=SETTINGS_GROUPS.find(x=>x.id===openGroup);if(g&&!confirmDiscard(groupDirty(g)))return;
     if(g&&siteStart)setSite(prev=>{const next={...prev};for(const f of g.fields)next[f.key]=siteStart[f.key];return next;});setOpenGroup("");}
   go("overview");}
 const SECTION_TITLES={overview:"Home",publish:"Upload",enquiries:"Enquiries",content:"Published items",editions:"Sunday School years",website:"Edit website",logs:"Activity record"};
 function backBar(){return <div className="adminBackBar"><button type="button" className="adminBackBtn" onClick={backHome}>← Back to Home</button><span>{SECTION_TITLES[section]}</span></div>;}

 if(loading)return <div className="adminShell"><div className="adminLoginPanel" style={{minHeight:"100vh"}}><div className="adminLoginCard"><p className="kicker dark">Church Admin</p><h2>Loading…</h2></div></div></div>;

 if(!user)return <div className="adminShell"><div className="adminLogin">
  <section className="adminLoginIntro">
   <img src="/logo.svg" alt="Divine Reconciliation Faith Ministry logo"/>
   <p className="kicker dark" style={{marginTop:28}}>Divine Reconciliation Faith MIN.</p>
   <h1>Revolution<br/>By Revelation</h1>
   <p>Private administration for programs, the 21 Days prayer book, Sunday School lessons, messages, announcements and biography.</p>
   <div className="adminLoginServices">
    <div><b>Wednesday Faith Clinic</b><span>5:00 PM</span></div>
    <div><b>Friday Bible Study</b><span>5:00 PM</span></div>
    <div><b>Sunday Service</b><span>9:00 AM</span></div>
   </div>
  </section>
  <section className="adminLoginPanel"><div className="adminLoginCard">
   <p className="kicker dark">Authorised access</p>
   <h2>Church Admin</h2>
   <p>Sign in to publish and manage website content.</p>
   {msg&&<div className={`adminMsg${msgError?" error":""}`}>{msg}</div>}
   <form onSubmit={login}>
    <label>Username<input name="username" required autoComplete="username" placeholder="Admin username"/></label>
    <label>Password<input name="password" type="password" required autoComplete="current-password" placeholder="Admin password"/></label>
    <button style={{width:"100%",padding:16}}>Log in</button>
   </form>
   <p style={{marginTop:22}}><a className="textLink" href="/">← Back to website</a></p>
  </div></section>
 </div></div>;

 return <div className="adminShell">
  <header className="adminTop">
   <img src="/logo.svg" alt=""/>
   <div className="adminTopBrand"><strong>Divine Reconciliation Faith MIN.</strong><small>Church Admin</small></div>
   {section!=="overview"&&<button type="button" className="adminBackBtn" onClick={backHome}>← Back</button>}
   <span className="adminTopSection">{SECTION_TITLES[section]}</span>
   <span className="adminTopUser">Logged in as <b>{user}</b></span>
   <a href="/"><button className="ghost" type="button">View site</button></a>
   <button type="button" onClick={logout}>Log out</button>
  </header>
  {msg&&<div className={`adminToast${msgError?" error":""}`} role="status"><span>{msg}</span><button type="button" aria-label="Close message" onClick={()=>setMsg("")}>✕</button></div>}
  <div className="adminLayout">
   <aside className="adminSide">
    {nav.map(([id,label])=><a key={id} href={`#${id}`} className={section===id?"on":""} onClick={e=>{e.preventDefault();go(id);}}>{label}</a>)}
    <div className="adminSideNote">No 9 Umusedeli, Kwale, Delta State<br/><br/>Wed Faith Clinic 5pm<br/>Fri Bible Study 5pm<br/>Sun Service 9am</div>
   </aside>
   <main className="adminMain">
    {section==="overview"&&<section id="overview">
     <p className="kicker dark">Home</p>
     <h1>What do you want to do?</h1>
     <p className="adminSub">Tap one big button below. Everything you save here appears on the public website.</p>
     <details className="adminHowTo" open>
      <summary>Read instructions before you start, tap to open or close</summary>
      <ol>
       <li><b>Upload a program, message or announcement:</b> tap the big <b>Upload</b> button, choose what it is, write the title and date, add a flyer picture if you have one, then tap <b>Publish</b>. When the <b>green success message</b> shows, it is live on the website.</li>
       <li><b>Edit or delete anything:</b> find it here on Home or in <b>Published items</b>, tap <b>Edit</b> to change it or <b>Delete</b> to remove it, then confirm. Deleted things cannot come back.</li>
       <li><b>Pastor details and photo:</b> use the <b>Pastor</b> box below, upload or delete the photo, change name and story, then tap <b>✓ Save pastor</b>.</li>
       <li><b>Biography and Sunday School:</b> add the biography from its box below. For lessons, open <b>Sunday School years</b> and tap <b>Import</b> to bring the 2026 lessons in, then edit them like anything else.</li>
       <li><b>Enquiries:</b> tap <b>Enquiries</b> to read messages people sent from the website. Reply by email or phone, mark read, delete old ones.</li>
       <li><b>Change words on the website:</b> tap <b>Edit website</b>, tap one section to open it, change the words, tap <b>Save</b>. Use <b>Cancel</b> or <b>← Back</b> to leave without saving.</li>
       <li><b>Back and Cancel:</b> every page has <b>← Back to Home</b> at the top. <b>✕ Cancel</b> throws away what you typed, it will ask you first if you changed something.</li>
       <li><b>Green message = success.</b> Red message = something went wrong, please try again.</li>
       <li><b>Space meters</b> at the bottom of Home show how full the databases are. Deleting old items and pictures frees space.</li>
       <li><b>Activity record</b> shows who did what and when. When you finish, tap <b>Log out</b> at the top. <b>Never share the admin password with anybody.</b></li>
      </ol>
     </details>
     <div className="adminBigCards">
      <button type="button" className="adminBigCard main" onClick={()=>go("publish")}><b>Upload</b><span>Put a new program, message, announcement or lesson on the website</span></button>
      <button type="button" className="adminBigCard" onClick={()=>go("enquiries")}><b>Enquiries{unreadEnquiries?` (${unreadEnquiries} new)`:""}</b><span>Read messages people sent from the website</span></button>
      <button type="button" className="adminBigCard" onClick={()=>go("content")}><b>Published items</b><span>See, change or delete things already on the website</span></button>
      <button type="button" className="adminBigCard" onClick={()=>go("editions")}><b>Sunday School years</b><span>2026 lessons, 2027 and new years</span></button>
      <button type="button" className="adminBigCard" onClick={()=>go("website")}><b>Edit website</b><span>Change words on the website, pastor, services, contact and more</span></button>
      <button type="button" className="adminBigCard" onClick={()=>go("logs")}><b>Activity record</b><span>See who did what, and when</span></button>
     </div>
     {typeBlock("programs","Your programs","Upload new program","Tap “Upload new program” above to put your first program on the website.")}
     <div className="adminHomeBlock">
      <div className="adminHomeHead"><h2>21 Days Fasting and Prayer book</h2></div>
      {flags.importedFasting2027
        ? <p>The program and all 21 book days are in the database. Edit or delete them in <b>Published items</b> (filter: 21 Days Book, or Programs for the flyer program). Deleted days will not come back by themselves.</p>
        : <><p>The 21 Days program, flyer cover and Day 1 to Day 21 prayer book are built into the website and already live inside the program page. Import them here to edit or delete any day.</p>
          <p><button type="button" onClick={()=>importKind("import-fasting-2027","21 Days program and book")}>Import 21 Days program and book</button></p></>}
     </div>
     {typeBlock("announcements","Announcements","Add announcement","Tap “Add announcement” above to put a notice on the website.")}
     {typeBlock("messages","Messages","Add message","Tap “Add message” above to publish a sermon or teaching.")}
     <div className="adminHomeBlock">
      <div className="adminHomeHead"><h2>Pastor, add, edit, delete, upload</h2></div>
      {!site?<div className="adminEmpty"><b>Loading pastor details…</b></div>:<>
       <div className="adminPastorPreview">
        {site.pastorPhoto?<img src={site.pastorPhoto} alt="Pastor photo preview"/>:<img src="/logo.svg" alt="No pastor photo yet"/>}
        <div><b>{site.pastorName||"Pastor name"}</b><span>{site.pastorTitle||""}</span><p>{String(site.pastorBio||site.pastorPlaceholder||"").slice(0,220)}…</p></div>
       </div>
       <label>Pastor photo, tap to upload or change<input type="file" accept="image/*" onChange={e=>pickSiteImage("pastorPhoto",e)}/></label>
       {site.pastorPhoto&&<p><button type="button" className="danger" onClick={()=>{setSiteField("pastorPhoto","");note("Photo removed here, tap Save pastor below to finish deleting it from the website.");}}>Delete pastor photo</button></p>}
       <div className="adminGrid2">
        <label>Pastor name<input value={site.pastorName||""} onChange={e=>setSiteField("pastorName",e.target.value)} placeholder="Apostle Gift Nwodu"/></label>
        <label>Title<input value={site.pastorTitle||""} onChange={e=>setSiteField("pastorTitle",e.target.value)} placeholder="Pastor · Divine Reconciliation Faith Ministry, Kwale"/></label>
       </div>
       <label>Section heading<input value={site.pastorHeading||""} onChange={e=>setSiteField("pastorHeading",e.target.value)} placeholder="Meet Our Pastor"/></label>
       <label>About the pastor (his story)<textarea rows="6" value={site.pastorBio||""} onChange={e=>setSiteField("pastorBio",e.target.value)}/></label>
       <div className="adminGrid2">
        <label>Phone number<input value={site.pastorPhone||""} onChange={e=>setSiteField("pastorPhone",e.target.value)} placeholder="0806 094 3981"/></label>
        <label>WhatsApp number<input value={site.pastorWhatsApp||""} onChange={e=>setSiteField("pastorWhatsApp",e.target.value)} placeholder="0806 094 3981"/></label>
       </div>
       <label>Social links, one per line, like: Facebook | https://facebook.com/…<textarea rows="3" value={site.pastorSocials||""} onChange={e=>setSiteField("pastorSocials",e.target.value)} placeholder={"Facebook | https://facebook.com/yourpage"}/></label>
       <div className="adminSaveBar">
        <button type="button" className="adminBigBtn" disabled={savingGroup==="pastor"} onClick={()=>saveGroup(pastorGroup)}>{savingGroup==="pastor"?"Saving… please wait":"✓ Save pastor, put it on the website"}</button>
        <button type="button" className="adminCancelBtn" onClick={cancelPastor}>✕ Cancel, do not change pastor</button>
        <button type="button" className="ghost" onClick={()=>resetGroup(pastorGroup)}>Delete my pastor edits, bring back original</button>
       </div>
      </>}
     </div>
     {typeBlock("biography","Biography (late Geo)","Add biography","Tap “Add biography” to upload the biography text and photo. It will show on the Biography page.")}
     <div className="adminBigCards">
      <button type="button" className="adminBigCard" onClick={()=>openWebsiteGroup("biography")}><b>Biography words</b><span>Change biography headings and coming-soon words</span></button>
      <button type="button" className="adminBigCard" onClick={()=>openWebsiteGroup("contact")}><b>Contact &amp; email</b><span>Change enquiry email, phone and WhatsApp shown on the website</span></button>
     </div>
     <div className="adminHomeBlock">
      <div className="adminHomeHead"><h2>Latest published items</h2><button type="button" className="ghost" onClick={()=>go("content")}>See all ({content.length})</button></div>
      {content.length?<div className="adminList">{content.slice(0,5).map(c=><div className="adminItem" key={c._id}>
        <span className="adminTag">{TYPE_LABELS[c.type]||c.type}</span>
        <span className="adminItemMain"><b>{c.title}</b><small>{[c.category,c.year].filter(Boolean).join(" · ")||"On the website"}</small></span>
        <span className="adminActions">
         <button className="ghost" onClick={()=>startEdit(c)}>Edit</button>
         <button className="danger" onClick={()=>remove(c._id)}>Delete</button>
        </span>
       </div>)}</div>
      :<div className="adminEmpty"><b>Nothing published yet</b>Use the big Upload button above to add your first item.</div>}
     </div>
     <div className="adminStats">
      <div className="adminStat"><b>{content.length}</b><span>Published items</span></div>
      <div className="adminStat"><b>{counts.programs||0}</b><span>Programs</span></div>
      <div className="adminStat"><b>{counts.lessons||0}</b><span>Lessons in database</span></div>
      <div className="adminStat"><b>{editions.length}</b><span>Sunday School editions</span></div>
      <div className="adminStat"><b>{unreadEnquiries}</b><span>New enquiries</span></div>
      <div className="adminStat"><b>{logs.length}</b><span>Recent activity</span></div>
     </div>
     <div className="adminStorage">
      <div className="adminStorageHead"><b>{storage?.images?"Main database space":"Database space"}</b><span>{storage?`${fmtMB(storage.totalSize)} used of 512 MB free tier`:"Usage unavailable right now"}</span></div>
      <div className="adminStorageBar" role="img" aria-label={storage?`Main database using ${fmtMB(storage.totalSize)} of 512 megabytes`:"Database usage unavailable"}><i style={{width:`${storagePct}%`}}/></div>
      <p>{storage?(storage.images
        ?<>Programs, lessons, enquiries, logs and website text live here. Older inline images still in this database: <b>{fmtMB(storage.imageBytes)}</b> across {storage.imageCount} item(s), new uploads go to the images database below.</>
        :<>Images/flyers stored in the database: <b>{fmtMB(storage.imageBytes)}</b> across {storage.imageCount} item(s). Deleting published content, editions or logs below permanently frees that space.</>)
        :"Connect the database to see usage. Deleting published content, editions or logs below permanently frees space."}</p>
      {storage?.images&&<>
       <div className="adminStorageHead" style={{marginTop:18}}><b>Images database space</b><span>{storage.images.unavailable?"Usage unavailable right now":`${fmtMB(storage.images.totalSize)} used of 512 MB free tier`}</span></div>
       <div className="adminStorageBar" role="img" aria-label={storage.images.unavailable?"Images database usage unavailable":`Images database using ${fmtMB(storage.images.totalSize)} of 512 megabytes`}><i style={{width:`${storage.images.unavailable?0:Math.min(100,Math.max(storage.images.totalSize?0.4:0,(storage.images.totalSize/storage.images.limitBytes)*100))}%`}}/></div>
       <p>{storage.images.unavailable?"The images database is configured but could not be reached just now.":<>Flyers and photos only: <b>{fmtMB(storage.images.imageBytes)}</b> across {storage.images.imageCount} image(s). Deleting content or the pastor photo also deletes its image here.</>}</p>
      </>}
     </div>
    </section>}

    {section==="enquiries"&&<section className="adminCard" id="enquiries">{backBar()}
     <p className="kicker dark">Inbox</p>
     <h2>Enquiries{unreadEnquiries?`: ${unreadEnquiries} new`:""}</h2>
     <p className="adminHelpLine">Tap <b>Read</b> to open a message. <b>← Back to Home</b> above takes you back.</p>
     <p>Messages sent from the Contact form on the website. Open one to read it in full (it is then marked read). Reply using the email or phone they left. Delete old enquiries to free database space.</p>
     <div className="adminToolbar">
      <select aria-label="Filter enquiries by topic" value={enqTopic} onChange={e=>setEnqTopic(e.target.value)}>
       <option value="all">All topics</option>
       {["General enquiry","Prayer request","Visit","Programs","Sunday School","Other"].map(t=><option key={t} value={t}>{t}</option>)}
      </select>
      <select aria-label="Filter enquiries by status" value={enqStatus} onChange={e=>setEnqStatus(e.target.value)}>
       <option value="all">New + read</option><option value="new">New only</option><option value="read">Read only</option>
      </select>
      <input aria-label="Search enquiries" value={enqQuery} onChange={e=>setEnqQuery(e.target.value)} placeholder="Search name, contact or message"/>
     </div>
     <div className="adminBulkBar">
      <label className="adminCheck"><input type="checkbox" checked={allEnqSelected} disabled={!visibleEnquiries.length}
        onChange={e=>setEnqSelected(e.target.checked?[...new Set([...enqSelected,...visibleEnquiries.map(x=>x._id)])]:enqSelected.filter(id=>!visibleEnquiries.some(x=>x._id===id)))}/>
        Select all shown ({visibleEnquiries.length})</label>
      <span>{enqSelected.length} selected</span>
      {enqSelected.length>0&&<button type="button" className="ghost" onClick={()=>setEnqSelected([])}>Clear selection</button>}
      <button type="button" className="danger" disabled={!enqSelected.length} onClick={()=>deleteEnquiries(enqSelected)}>Delete selected{enqSelected.length?` (${enqSelected.length})`:""}</button>
     </div>
     {visibleEnquiries.length?<div className="adminList">{visibleEnquiries.map(e=><div key={e._id}>
       <div className={`adminItem${enqSelected.includes(e._id)?" picked":""}${e.status!=="read"?" enqNew":""}`}>
        <input className="adminPick" type="checkbox" aria-label={`Select enquiry from ${e.name} for deletion`} checked={enqSelected.includes(e._id)}
          onChange={()=>setEnqSelected(sel=>sel.includes(e._id)?sel.filter(x=>x!==e._id):[...sel,e._id])}/>
        <span className="adminTag">{e.status!=="read"?"New":e.topic}</span>
        <span className="adminItemMain"><b>{e.name} , {e.topic}</b><small>{e.contact} · {new Date(e.createdAt).toLocaleString()}</small></span>
        <span className="adminActions">
         <button className="ghost" onClick={()=>toggleEnquiry(e)}>{enqOpen===e._id?"Close":"Read"}</button>
         <button className="danger" onClick={()=>deleteEnquiries([e._id])}>Delete</button>
        </span>
       </div>
       {enqOpen===e._id&&<div className="enqDetail">
         <p><button type="button" className="adminBackBtn" onClick={()=>setEnqOpen("")}>← Back to enquiries</button></p>
         <p className="enqMessage">{e.message}</p>
         <p className="adminHelp">From <b>{e.name}</b> · {e.contact} · {e.topic} · {new Date(e.createdAt).toLocaleString()}</p>
         <div className="row">
          {e.contact.includes("@")&&<a href={`mailto:${e.contact}?subject=${encodeURIComponent("Re: "+e.topic+": Divine Reconciliation Faith MIN.")}`}><button type="button">Reply by email</button></a>}
          <button type="button" className="ghost" onClick={()=>markEnquiry(e,e.status==="read"?"new":"read")}>{e.status==="read"?"Mark as new":"Mark as read"}</button>
          <button type="button" className="danger" onClick={()=>deleteEnquiries([e._id])}>Delete enquiry</button>
         </div>
       </div>}
      </div>)}</div>
      :<div className="adminEmpty"><b>{enquiries.length?"No enquiries match that filter":"No enquiries yet"}</b>{enquiries.length?"Try another topic, status or search.":"When visitors send the Contact form on the website, their messages will appear here."}</div>}
    </section>}

    {section==="website"&&<section className="adminCard" id="website">{backBar()}
     <p className="kicker dark">Edit website</p>
     <h2>Change words on the website</h2>
     <p className="adminHelpLine">Tap one section to open it, change the words, tap <b>Save</b>. <b>✕ Cancel</b> closes without saving.</p>
     <p>Tap <b>Edit</b> on the part you want to change. Only that part will open. When you finish, tap the big <b>Save</b> button, the website updates at once.</p>
     {!site?<div className="adminEmpty"><b>Loading website text…</b>If this stays, check the database connection.</div>
     :SETTINGS_GROUPS.map(group=>{const edited=group.fields.some(f=>overridden.includes(f.key));const open=openGroup===group.id;return <div className={`adminGroup${open?" open":""}`} key={group.id}>
       <button type="button" className="adminGroupHead" aria-expanded={open} onClick={()=>open?cancelGroup(group):setOpenGroup(group.id)}>
        <h3>{group.title}</h3>{edited&&<span className="adminTag">Edited</span>}
        <span className="adminGroupToggle">{open?"Close ▲":"Edit ▼"}</span>
       </button>
       {open&&<div className="adminGroupBody">
        <div className="adminBackBar"><button type="button" className="adminCancelBtn" onClick={()=>cancelGroup(group)}>✕ Cancel, close without saving</button></div>
        {group.fields.map(f=><SiteField key={f.key} field={f} value={site[f.key]} onChange={setSiteField} onImage={pickSiteImage}/>)}
        <div className="adminSaveBar">
         <button type="button" className="adminBigBtn" disabled={savingGroup===group.id} onClick={()=>saveGroup(group)}>{savingGroup===group.id?"Saving… please wait":`✓ Save ${group.title}`}</button>
         <button type="button" className="adminCancelBtn" onClick={()=>cancelGroup(group)}>✕ Cancel, do not change</button>
         <button type="button" className="ghost" onClick={()=>resetGroup(group)}>Bring back original words</button>
        </div>
       </div>}
      </div>;})}
    </section>}

    {section==="publish"&&<section className="adminCard" id="publish">{backBar()}
     <p className="kicker dark">{form._id?"Editing":"New content"}</p>
     <h2>{form._id?"Change this item":"Upload something new"}</h2>
     <p className="adminHelpLine">Fill the boxes from top to bottom, then tap the big <b>Publish</b> button. <b>✕ Cancel</b> goes back without uploading.</p>
     <p>1. Choose what it is. 2. Write the title and details. 3. Add a flyer picture if you have one. 4. Tap the big Publish button at the bottom.</p>
     <p><button type="button" className="adminCancelBtn" onClick={cancelForm}>✕ Cancel, go back, do not {form._id?"change":"upload"}</button></p>
     <form onSubmit={save}>
      <div className="adminGrid2">
       <label>What is this?<select value={form.type} onChange={e=>setForm({...form,type:e.target.value})}><option value="programs">Programs (flyer)</option><option value="lessons">Sunday School lesson</option><option value="messages">Messages</option><option value="announcements">Announcements</option><option value="biography">Biography</option><option value="book-days">21 Days book day</option></select></label>
       <label>Category<input value={form.category} onChange={e=>setForm({...form,category:e.target.value})}/></label>
      </div>
      <label>Title<input required value={form.title} onChange={e=>setForm({...form,title:e.target.value})} placeholder="e.g. Sunday Service"/></label>
      <div className="adminGrid2">
       <label>Theme (programs)<input value={form.theme||""} onChange={e=>setForm({...form,theme:e.target.value})} placeholder="Theme of the program"/></label>
       <label>Date shown on site<input value={form.dateLabel||""} onChange={e=>setForm({...form,dateLabel:e.target.value})} placeholder="Thursday 31 December 2026"/></label>
      </div>
      <div className="adminGrid3">
       <label>Date<input value={form.date} onChange={e=>setForm({...form,date:e.target.value})} placeholder="2026-12-31"/></label>
       <label>Time<input value={form.time} onChange={e=>setForm({...form,time:e.target.value})} placeholder="9:00 PM Prompt"/></label>
       <label>Sunday School year<input value={form.year} onChange={e=>setForm({...form,year:e.target.value})} placeholder="2026"/></label>
      </div>
      <label>Venue<input value={form.venue} onChange={e=>setForm({...form,venue:e.target.value})}/></label>
      <label>Flyer picture, tap to choose (optional)<input type="file" accept="image/*" onChange={pickImage}/></label>
      {form.image&&<><img className="adminImgPreview" src={form.image} alt="Selected upload preview"/><p><button type="button" className="danger" onClick={()=>setForm(f=>({...f,image:""}))}>Remove image</button></p></>}
      <label>Short description, small text people see first<textarea rows="3" value={form.description} onChange={e=>setForm({...form,description:e.target.value})}/></label>
      <label>Full text, everything you want to say<textarea rows="7" value={form.body} onChange={e=>setForm({...form,body:e.target.value})}/></label>
      <div className="row">
       <button className="adminBigBtn" disabled={publishing} aria-disabled={publishing}>{publishing?(form._id?"Saving… please wait, do not tap again":"Publishing… please wait, do not tap again"):form._id?"✓ Save changes":"✓ Publish, put it on the website"}</button>
       <button type="button" className="adminCancelBtn" disabled={publishing} onClick={cancelForm}>✕ Cancel, do not {form._id?"change":"upload"}</button>
      </div>
     </form>
    </section>}

    {section==="editions"&&<section className="adminCard" id="editions">{backBar()}
     <p className="kicker dark">Sunday School</p>
     <h2>Sunday School years</h2>
     <p>The 19 Sunday School 2026 lessons are built into the site. Import them into the database to edit them here, or add a new yearly edition such as 2027.</p>
     <p className="row"><button type="button" onClick={import2026}>Import Sunday School 2026 lessons</button>
      <button type="button" className="ghost" onClick={()=>importKind("import-editions","Sunday School editions")}>Import default editions (2026 &amp; 2027)</button></p>
     <p className="adminHelp">Importing copies the built-in items into the database so you can edit or delete them. Once imported, deleting an item removes it from the website for good, it will not come back by itself.</p>
     <form onSubmit={saveEdition}>
      <div className="adminGrid2">
       <label>Year<input required value={edition.year} onChange={e=>setEdition({...edition,year:e.target.value})} placeholder="2027"/></label>
       <label>Title<input required value={edition.title} onChange={e=>setEdition({...edition,title:e.target.value})} placeholder="Sunday School 2027"/></label>
      </div>
      <label>Description<textarea rows="2" value={edition.description} onChange={e=>setEdition({...edition,description:e.target.value})}/></label>
      <div className="row">
       <button disabled={savingEdition}>{savingEdition?"Saving… please wait":edition._id?"Save edition":"Add edition"}</button>
       <button type="button" className="adminCancelBtn" disabled={savingEdition} onClick={cancelEdition}>✕ Cancel</button>
      </div>
     </form>
     {editions.length?<div className="adminList" style={{marginTop:26}}>{editions.map(e=><div className="adminItem" key={e._id}>
       <span className="adminTag">{e.year}</span>
       <span className="adminItemMain"><b>{e.title}</b><small>{e.description||"Sunday School edition"}</small></span>
       <span className="adminActions"><button className="ghost" onClick={()=>{setEdition(e);setEditionStart(e);}}>Edit</button><button className="danger" onClick={()=>remove(e._id,"edition")}>Delete</button></span>
      </div>)}</div>
      :<div className="adminEmpty" style={{marginTop:26}}><b>No editions in the database yet</b>The built-in 2026 lessons still show on the public site. Import them above to edit.</div>}
    </section>}

    {section==="content"&&<section className="adminCard" id="content">{backBar()}
     <p className="kicker dark">Library</p>
     <h2>Published items</h2>
     <p>Programs, 21 Days book days, lessons, messages, announcements and biography in the database. Edit or delete anything here.</p>
     <div className="adminToolbar">
      <select aria-label="Filter by section" value={filter} onChange={e=>setFilter(e.target.value)}>
       <option value="all">All sections</option>
       {Object.entries(TYPE_LABELS).map(([value,label])=><option key={value} value={value}>{label}</option>)}
      </select>
      <input aria-label="Search published content" value={query} onChange={e=>setQuery(e.target.value)} placeholder="Search title, category or year"/>
     </div>
     <div className="adminBulkBar">
      <label className="adminCheck"><input type="checkbox" checked={allVisibleSelected} disabled={!visible.length}
        onChange={e=>setSelected(e.target.checked?[...new Set([...selected,...visible.map(c=>c._id)])]:selected.filter(id=>!visible.some(c=>c._id===id)))}/>
        Select all shown ({visible.length})</label>
      <span>{selected.length} selected</span>
      {selected.length>0&&<button type="button" className="ghost" onClick={()=>setSelected([])}>Clear selection</button>}
      <button type="button" className="danger" disabled={!selected.length} onClick={removeSelected}>Delete selected{selected.length?` (${selected.length})`:""}</button>
     </div>
     {visible.length?<div className="adminList">{visible.map(c=><div className={`adminItem${selected.includes(c._id)?" picked":""}`} key={c._id}>
       <input className="adminPick" type="checkbox" aria-label={`Select ${c.title} for deletion`} checked={selected.includes(c._id)} onChange={()=>toggleSelect(c._id)}/>
       <span className="adminTag">{TYPE_LABELS[c.type]||c.type}</span>
       <span className="adminItemMain"><b>{c.title}</b><small>{[c.category,c.year,c.date,c.time,c.image?`image ${fmtMB(c.imageSize||(String(c.image).startsWith("data:")?c.image.length:0))}`:null].filter(Boolean).join(" · ")||"Published"}</small></span>
       <span className="adminActions">
        <button className="ghost" onClick={()=>startEdit(c)}>Edit</button>
        <button className="danger" onClick={()=>remove(c._id)}>Delete</button>
       </span>
      </div>)}</div>
      :<div className="adminEmpty"><b>{content.length?"Nothing matches that search":"Nothing uploaded yet"}</b>{content.length?"Try another section or search term.":"Published items will show here once you add them above."}</div>}
    </section>}

    {section==="logs"&&<section className="adminCard" id="logs">{backBar()}
     <p className="kicker dark">Accountability</p>
     <h2>Activity record</h2>
     <p>Who published, edited, deleted or signed in, and when. Logs auto-trim to the latest 500, and you can clear them all to free space.</p>
     <div className="adminBulkBar"><span>{logs.length} log(s) shown</span>
      <button type="button" className="danger" disabled={!logs.length} onClick={clearLogs}>Clear all logs</button></div>
     {logs.length?<div className="adminTableWrap"><table><thead><tr><th>When</th><th>Who</th><th>Action</th><th>Detail</th></tr></thead>
      <tbody>{logs.map(l=><tr key={l._id}><td>{new Date(l.at).toLocaleString()}</td><td>{l.actor}</td><td>{l.action}</td><td>{l.detail}</td></tr>)}</tbody></table></div>
      :<div className="adminEmpty"><b>No activity logged yet</b>Admin actions will be recorded here.</div>}
    </section>}
   </main>
  </div>
  <nav className="adminBottomNav" aria-label="Admin quick menu">
   {[["overview","Home"],["publish","Upload"],["enquiries",unreadEnquiries?`Enquiries (${unreadEnquiries})`:"Enquiries"],["content","Published"]].map(([id,label])=>
    <button key={id} type="button" className={section===id?"on":""} onClick={()=>id==="overview"?backHome():go(id)}><span>{label}</span></button>)}
  </nav>
 </div>;
}
