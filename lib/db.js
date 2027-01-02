import { MongoClient, ObjectId } from "mongodb";
import sundaySchool2026 from "../data/sunday-school-2026.json";
import { seedFastingProgram, FASTING_PROGRAM_SLUG } from "./fastingBook";
let clientPromise;
export async function getDb(){
  if(!process.env.MONGODB_URI) return null;
  try{
    if(!clientPromise){ const c=new MongoClient(process.env.MONGODB_URI,{serverSelectionTimeoutMS:4000}); clientPromise=c.connect(); }
    const client=await clientPromise; return client.db(process.env.MONGODB_DB||"drfm");
  }catch(e){ clientPromise=null; console.error("MongoDB unavailable",e.message); return null; }
}
export { ObjectId };
export const seedPrograms=[seedFastingProgram]; // 21 Days program is built in until imported into admin (flag importedFasting2027).
export const seedEditions=[{year:2026,title:"Sunday School 2026",description:"The complete Sunday School Manual 2026, all 19 lessons."},{year:2027,title:"Sunday School 2027",description:"The 2027 Sunday School edition, our Year of Open Doors. Lessons coming soon."}];
// Flags (settings doc) turn seed fallbacks OFF once defaults are imported into
// the database, so deleting an imported program/lesson/edition never resurrects it.
export async function getFlags(db){
  try{ const doc=await db.collection("settings").findOne({_id:"site"},{projection:{flags:1}}); return doc?.flags||{}; }catch{ return {}; }
}
export async function setFlag(db,key){
  await db.collection("settings").updateOne({_id:"site"},{$set:{[`flags.${key}`]:true,updatedAt:new Date()}},{upsert:true});
}

const slugifyTitle=s=>String(s||"lesson").toLowerCase().trim().replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"");
export function lessonBody(l){
  const parts=[];
  if(l.memoryVerse)parts.push(`## Memory Verse\n"${l.memoryVerse}"${l.memoryVerseReference?`: ${l.memoryVerseReference}`:""}`);
  if(l.textReference)parts.push(`## Text\n${l.textReference}`);
  if(l.introduction)parts.push(`## Introduction\n${l.introduction}`);
  if(l.aim)parts.push(`## Aim\n${l.aim}`);
  for(const m of l.meditations||[])parts.push(`## ${m.heading}\n${m.body}`);
  if(l.conclusion)parts.push(`## Conclusion\n${l.conclusion}`);
  if(l.questions?.length)parts.push(`## Questions\n${l.questions.map((q,i)=>`${i+1}. ${q}`).join("\n")}`);
  return parts.join("\n\n");
}
export const seedLessons2026=(sundaySchool2026||[]).map(l=>({
  type:"lessons",year:2026,lessonNumber:l.number,
  slug:`lesson-${l.number}-${slugifyTitle(l.title)}`,
  title:`Lesson ${l.number}: ${l.title}`,
  category:"Sunday School 2026",date:"",time:"",venue:"",
  description:l.textReference?`Text: ${l.textReference}`:"",
  body:lessonBody(l),image:"",seed:true,
}));
function sortLessons(rows){return [...rows].sort((a,b)=>(Number(a.year)||0)-(Number(b.year)||0)||(Number(a.lessonNumber)||parseInt(String(a.title).match(/Lesson\s+(\d+)/i)?.[1])||999)-(Number(b.lessonNumber)||parseInt(String(b.title).match(/Lesson\s+(\d+)/i)?.[1])||999));}
function mergeSeedLessons(rows){
  const slugs=new Set(rows.map(r=>r.slug));
  return sortLessons([...rows,...seedLessons2026.filter(l=>!slugs.has(l.slug))]);
}
export async function listContent(type){
  const db=await getDb();
  if(!db) return type==="lessons"?mergeSeedLessons([]):type==="programs"?[seedFastingProgram]:[];
  try{ const rows=await db.collection("content").find({type}).sort({createdAt:-1}).limit(500).toArray();
    const mapped=rows.map(r=>({...r,_id:String(r._id)}));
    const flags=await getFlags(db);
    if(type==="lessons")return flags.importedLessons2026?sortLessons(mapped):mergeSeedLessons(mapped);
    if(type==="programs"&&!flags.importedFasting2027){
      const existing=mapped.find(r=>r.slug===FASTING_PROGRAM_SLUG);
      if(!existing)mapped.unshift(seedFastingProgram);
      else if(!existing.image)existing.image=seedFastingProgram.image;
    }
    // Display safety: identical copies (repeated Publish taps) show once.
    const seen=new Set();
    return mapped.filter(r=>{
      const key=[String(r.title||"").toLowerCase().replace(/\s+/g," ").trim(),
                 String(r.date||"").trim(),
                 String(r.body||"").toLowerCase().replace(/\s+/g," ").trim()].join("|");
      if(seen.has(key))return false;
      seen.add(key);return true;
    });
  }catch{ return type==="lessons"?mergeSeedLessons([]):type==="programs"?[seedFastingProgram]:[]; }
}
export async function listEditions(){
  const db=await getDb(); const base=seedEditions;
  if(!db) return base;
  try{ const rows=await db.collection("editions").find({}).sort({year:1}).toArray();
    const flags=await getFlags(db);
    if(flags.importedEditions) return rows.map(r=>({...r,_id:String(r._id)})).sort((a,b)=>a.year-b.year);
    if(!rows.length) return base;
    const years=new Set(rows.map(r=>r.year));
    return [...rows.map(r=>({...r,_id:String(r._id)})),...base.filter(b=>!years.has(b.year))].sort((a,b)=>a.year-b.year);
  }catch{ return base; }
}
export async function logActivity(actor,action,detail){
  const db=await getDb(); if(!db) return;
  try{ await db.collection("logs").insertOne({actor,action,detail,at:new Date()});
    // Keep only the latest 500 log entries so logs never eat database space.
    const old=await db.collection("logs").find({},{projection:{_id:1}}).sort({at:-1,_id:-1}).skip(500).limit(1000).toArray();
    if(old.length)await db.collection("logs").deleteMany({_id:{$in:old.map(r=>r._id)}});
  }catch{}
}
