import { MongoClient, ObjectId } from "mongodb";
let clientPromise;
export async function getDb(){
  if(!process.env.MONGODB_URI) return null;
  try{
    if(!clientPromise){ const c=new MongoClient(process.env.MONGODB_URI,{serverSelectionTimeoutMS:4000}); clientPromise=c.connect(); }
    const client=await clientPromise; return client.db(process.env.MONGODB_DB||"drfm");
  }catch(e){ clientPromise=null; console.error("MongoDB unavailable",e.message); return null; }
}
export { ObjectId };
export const seedPrograms=[{slug:"cross-over-night-2026",title:"Cross Over Night",category:"Program",date:"2026-12-31",time:"9:00 PM Prompt",venue:"No 9 Umusedeli, Kwale, Delta State",description:"Theme: Crossing Over From Stagnation. Join us as we cross over into 2027, our Year of Open Door.",image:"/flyer.svg",createdAt:new Date("2026-12-29")}];
export async function listContent(type){
  const db=await getDb(); if(!db) return type==="programs"?seedPrograms:[];
  try{ const rows=await db.collection("content").find({type}).sort({createdAt:-1}).limit(100).toArray();
    const mapped=rows.map(r=>({...r,_id:String(r._id)}));
    return type==="programs"&&mapped.length===0?seedPrograms:mapped;
  }catch{ return type==="programs"?seedPrograms:[]; }
}
export async function listEditions(){
  const db=await getDb(); const base=[{year:2026,title:"Sunday School 2026",description:"The 2026 Sunday School edition."},{year:2027,title:"Sunday School 2027",description:"The 2027 Sunday School edition — our Year of Open Door."}];
  if(!db) return base;
  try{ const rows=await db.collection("editions").find({}).sort({year:1}).toArray();
    if(!rows.length) return base;
    const years=new Set(rows.map(r=>r.year));
    return [...rows.map(r=>({...r,_id:String(r._id)})),...base.filter(b=>!years.has(b.year))].sort((a,b)=>a.year-b.year);
  }catch{ return base; }
}
export async function logActivity(actor,action,detail){
  const db=await getDb(); if(!db) return;
  try{ await db.collection("logs").insertOne({actor,action,detail,at:new Date()}); }catch{}
}
