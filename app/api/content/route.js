import {NextResponse} from "next/server";
import {getDb,ObjectId,logActivity,seedLessons2026,seedPrograms,seedEditions,getFlags,setFlag} from "../../../lib/db";
import {currentAdmin} from "../../../lib/auth";
import {storeImage,deleteImages,imageRefId,isDataUrl,imagesStorageStats} from "../../../lib/imagesDb";
import {seedFastingProgram,seedFastingDays} from "../../../lib/fastingBook";
const slugify=s=>String(s||"item").toLowerCase().trim().replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"")+"-"+Date.now().toString(36);
// Anti-spam: repeated Publish taps (laggy phone) must not create copies.
// Same type + normalized title/date/body inside 10 minutes returns the
// item that already exists instead of inserting a duplicate.
const norm=s=>String(s||"").toLowerCase().replace(/\s+/g," ").trim();
const sameContent=(a,b)=>norm(a.type)===norm(b.type)&&norm(a.title)===norm(b.title)&&norm(a.date)===norm(b.date)&&norm(a.body)===norm(b.body);
async function requireAdmin(){const user=await currentAdmin(); if(!user) throw new Error("unauthorized"); return user;}
export async function GET(req){
 const user=await currentAdmin(); if(!user)return NextResponse.json({error:"Unauthorized"},{status:401});
 const db=await getDb(); if(!db)return NextResponse.json({content:[],editions:[],db:false});
 const content=await db.collection("content").find({}).sort({createdAt:-1}).limit(200).toArray();
 const editions=await db.collection("editions").find({}).sort({year:1}).toArray();
 let storage=null;
 try{ const s=await db.stats();
   let imageBytes=0,imageCount=0;
   try{ const agg=await db.collection("content").aggregate([{$match:{image:{$regex:"^data:"}}},{$group:{_id:null,bytes:{$sum:{$strLenBytes:"$image"}},count:{$sum:1}}}]).toArray();
     if(agg[0]){imageBytes=agg[0].bytes||0;imageCount=agg[0].count||0;} }catch{}
   storage={dataSize:s.dataSize||0,storageSize:s.storageSize||0,indexSize:s.indexSize||0,totalSize:(s.storageSize||0)+(s.indexSize||0),objects:s.objects||0,imageBytes,imageCount,limitBytes:512*1024*1024,images:await imagesStorageStats()};
 }catch{ storage=null; }
 const flags=await getFlags(db);
 return NextResponse.json({db:true,storage,flags,content:content.map(r=>({...r,_id:String(r._id)})),editions:editions.map(r=>({...r,_id:String(r._id)}))});
}
export async function POST(req){
 try{const user=await requireAdmin();const db=await getDb();if(!db)return NextResponse.json({error:"Database not connected. Set MONGODB_URI."},{status:503});
 const body=await req.json();
 if(body.kind==="edition"){
   const doc={year:Number(body.year),title:body.title,description:body.description||"",updatedAt:new Date()};
   if(body._id){await db.collection("editions").updateOne({_id:new ObjectId(body._id)},{$set:doc});await logActivity(user,"edition_updated",`${doc.title} (${doc.year})`);}
   else{
     const dupe=await db.collection("editions").findOne({year:doc.year,createdAt:{$gte:new Date(Date.now()-10*60*1000)}});
     if(dupe&&norm(dupe.title)===norm(doc.title))return NextResponse.json({ok:true,duplicate:true,id:String(dupe._id),message:"This was already saved a moment ago, so no duplicate was created."});
     await db.collection("editions").insertOne({...doc,createdAt:new Date()});await logActivity(user,"edition_created",`${doc.title} (${doc.year})`);}
   return NextResponse.json({ok:true});
 }
 if(body.kind==="import-2026"){
   const existing=await db.collection("content").find({type:"lessons",year:2026},{projection:{slug:1}}).toArray();
   const have=new Set(existing.map(r=>r.slug));
   const fresh=seedLessons2026.filter(l=>!have.has(l.slug)).map(({seed,...l})=>({...l,createdAt:new Date(),updatedAt:new Date()}));
   if(fresh.length)await db.collection("content").insertMany(fresh);
   await setFlag(db,"importedLessons2026");
   await logActivity(user,"lessons_imported",`Sunday School 2026: ${fresh.length} lessons imported`);
   return NextResponse.json({ok:true,imported:fresh.length,total:seedLessons2026.length});
 }
 if(body.kind==="import-programs"){
   const existing=await db.collection("content").find({type:"programs"},{projection:{slug:1}}).toArray();
   const have=new Set(existing.map(r=>r.slug));
   const fresh=seedPrograms.filter(pr=>!have.has(pr.slug)).map(({seed,...pr})=>({...pr,createdAt:new Date(),updatedAt:new Date()}));
   if(fresh.length)await db.collection("content").insertMany(fresh);
   await setFlag(db,"importedPrograms");
   await logActivity(user,"programs_imported",`Default programs imported: ${fresh.length}`);
   return NextResponse.json({ok:true,imported:fresh.length,total:seedPrograms.length});
 }
 if(body.kind==="import-fasting-2027"){
   const docs=[{...seedFastingProgram,image:""},...seedFastingDays];
   const existing=await db.collection("content").find({slug:{$in:docs.map(d=>d.slug)}},{projection:{slug:1}}).toArray();
   const have=new Set(existing.map(r=>r.slug));
   const fresh=docs.filter(d=>!have.has(d.slug)).map(({seed,...d})=>({...d,createdAt:new Date(),updatedAt:new Date()}));
   if(fresh.length)await db.collection("content").insertMany(fresh);
   await setFlag(db,"importedFasting2027");
   await logActivity(user,"fasting_book_imported",`21 Days Fasting and Prayer program and book: ${fresh.length} item(s) imported`);
   return NextResponse.json({ok:true,imported:fresh.length,total:docs.length});
 }
 if(body.kind==="import-editions"){
   const existing=await db.collection("editions").find({},{projection:{year:1}}).toArray();
   const have=new Set(existing.map(r=>r.year));
   const fresh=seedEditions.filter(e=>!have.has(e.year)).map(e=>({...e,createdAt:new Date(),updatedAt:new Date()}));
   if(fresh.length)await db.collection("editions").insertMany(fresh);
   await setFlag(db,"importedEditions");
   await logActivity(user,"editions_imported",`Default Sunday School editions imported: ${fresh.length}`);
   return NextResponse.json({ok:true,imported:fresh.length,total:seedEditions.length});
 }
 if(body.image&&body.image.length>3500000)return NextResponse.json({error:"Image too large. Use an image under about 2.5MB."},{status:413});
 if(!body._id&&body.type&&body.title){
   const recent=await db.collection("content").find({type:body.type,createdAt:{$gte:new Date(Date.now()-10*60*1000)}}).sort({createdAt:-1}).limit(50).toArray();
   const dupe=recent.find(r=>sameContent(r,body));
   if(dupe)return NextResponse.json({ok:true,duplicate:true,slug:dupe.slug,id:String(dupe._id),message:"This was already published a moment ago, so no duplicate was created."});
 }
 const existing=body._id?await db.collection("content").findOne({_id:new ObjectId(body._id)},{projection:{image:1,imageId:1,imageSize:1}}):null;
 const oldImageId=existing?.imageId||imageRefId(existing?.image);
 // Images go to the images-only database when configured; the main doc keeps
 // only "/api/images/<id>" + imageId. Unchanged referenced images are kept
 // as-is (no duplicate); cleared/replaced ones cascade-delete the old image.
 let image=body.image||"",imageId=null,imageSize=0,newImageId=null;
 if(isDataUrl(image)){
   const stored=await storeImage(image,body.type||"content");
   if(stored){image=stored.url;imageId=stored.id;imageSize=stored.size;newImageId=stored.id;}
   else imageSize=image.length; // fallback: inline in main DB as before
 }else if(imageRefId(image)){
   imageId=imageRefId(image);
   imageSize=(existing&&oldImageId===imageId)?(existing.imageSize||0):0;
 }
 const doc={type:body.type,title:body.title,category:body.category||"",theme:body.theme||"",date:body.date||"",dateLabel:body.dateLabel||"",time:body.time||"",venue:body.venue||"",year:body.year?Number(body.year):undefined,lessonNumber:body.lessonNumber?Number(body.lessonNumber):undefined,description:body.description||"",body:body.body||"",image,imageId,imageSize,slug:body.slug||slugify(body.title),updatedAt:new Date()};
 try{
   if(body._id){await db.collection("content").updateOne({_id:new ObjectId(body._id)},{$set:doc});await logActivity(user,"content_updated",`${doc.type}: ${doc.title}`);}
   else{await db.collection("content").insertOne({...doc,createdAt:new Date()});await logActivity(user,"content_created",`${doc.type}: ${doc.title}`);}
 }catch(e){ if(newImageId)await deleteImages([newImageId]); throw e; }
 if(oldImageId&&oldImageId!==imageId)await deleteImages([oldImageId]);
 return NextResponse.json({ok:true,slug:doc.slug});
 }catch(e){return NextResponse.json({error:e.message==="unauthorized"?"Unauthorized":e.message},{status:e.message==="unauthorized"?401:500});}
}
export async function DELETE(req){
 try{const user=await requireAdmin();const db=await getDb();if(!db)return NextResponse.json({error:"Database not connected."},{status:503});
 const body=await req.json();const {id,kind}=body;const col=kind==="edition"?"editions":"content";
 if(Array.isArray(body.ids)){ // bulk delete (published content or editions)
   const ids=[...new Set(body.ids.filter(x=>ObjectId.isValid(x)))].map(x=>new ObjectId(x));
   if(!ids.length)return NextResponse.json({error:"No valid items selected."},{status:400});
   const existing=await db.collection(col).find({_id:{$in:ids}},{projection:{title:1,type:1,image:1,imageId:1}}).toArray();
   const res=await db.collection(col).deleteMany({_id:{$in:ids}});
   if(col==="content")await deleteImages(existing.map(r=>r.imageId||imageRefId(r.image)));
   await logActivity(user,kind==="edition"?"editions_bulk_deleted":"content_bulk_deleted",`${res.deletedCount} item(s) deleted: ${existing.slice(0,5).map(r=>r.title).join(", ")}${existing.length>5?"…":""}`);
   return NextResponse.json({ok:true,deleted:res.deletedCount});
 }
 const existing=await db.collection(col).findOne({_id:new ObjectId(id)});
 await db.collection(col).deleteOne({_id:new ObjectId(id)});
 if(col==="content"&&existing)await deleteImages([existing.imageId||imageRefId(existing.image)]);
 await logActivity(user,kind==="edition"?"edition_deleted":"content_deleted",existing?`${existing.type||"edition"}: ${existing.title}`:id);
 return NextResponse.json({ok:true});
 }catch(e){return NextResponse.json({error:e.message==="unauthorized"?"Unauthorized":e.message},{status:e.message==="unauthorized"?401:500});}
}
