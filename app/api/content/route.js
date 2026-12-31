import {NextResponse} from "next/server";
import {getDb,ObjectId,logActivity} from "../../../lib/db";
import {currentAdmin} from "../../../lib/auth";
const slugify=s=>String(s||"item").toLowerCase().trim().replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"")+"-"+Date.now().toString(36);
async function requireAdmin(){const user=await currentAdmin(); if(!user) throw new Error("unauthorized"); return user;}
export async function GET(req){
 const user=await currentAdmin(); if(!user)return NextResponse.json({error:"Unauthorized"},{status:401});
 const db=await getDb(); if(!db)return NextResponse.json({content:[],editions:[],db:false});
 const content=await db.collection("content").find({}).sort({createdAt:-1}).limit(200).toArray();
 const editions=await db.collection("editions").find({}).sort({year:1}).toArray();
 return NextResponse.json({db:true,content:content.map(r=>({...r,_id:String(r._id)})),editions:editions.map(r=>({...r,_id:String(r._id)}))});
}
export async function POST(req){
 try{const user=await requireAdmin();const db=await getDb();if(!db)return NextResponse.json({error:"Database not connected. Set MONGODB_URI."},{status:503});
 const body=await req.json();
 if(body.kind==="edition"){
   const doc={year:Number(body.year),title:body.title,description:body.description||"",updatedAt:new Date()};
   if(body._id){await db.collection("editions").updateOne({_id:new ObjectId(body._id)},{$set:doc});await logActivity(user,"edition_updated",`${doc.title} (${doc.year})`);}
   else{await db.collection("editions").insertOne({...doc,createdAt:new Date()});await logActivity(user,"edition_created",`${doc.title} (${doc.year})`);}
   return NextResponse.json({ok:true});
 }
 if(body.image&&body.image.length>3500000)return NextResponse.json({error:"Image too large. Use an image under about 2.5MB."},{status:413});
 const doc={type:body.type,title:body.title,category:body.category||"",date:body.date||"",time:body.time||"",venue:body.venue||"",year:body.year?Number(body.year):undefined,description:body.description||"",body:body.body||"",image:body.image||"",slug:body.slug||slugify(body.title),updatedAt:new Date()};
 if(body._id){await db.collection("content").updateOne({_id:new ObjectId(body._id)},{$set:doc});await logActivity(user,"content_updated",`${doc.type}: ${doc.title}`);}
 else{await db.collection("content").insertOne({...doc,createdAt:new Date()});await logActivity(user,"content_created",`${doc.type}: ${doc.title}`);}
 return NextResponse.json({ok:true,slug:doc.slug});
 }catch(e){return NextResponse.json({error:e.message==="unauthorized"?"Unauthorized":e.message},{status:e.message==="unauthorized"?401:500});}
}
export async function DELETE(req){
 try{const user=await requireAdmin();const db=await getDb();if(!db)return NextResponse.json({error:"Database not connected."},{status:503});
 const {id,kind}=await req.json();const col=kind==="edition"?"editions":"content";
 const existing=await db.collection(col).findOne({_id:new ObjectId(id)});
 await db.collection(col).deleteOne({_id:new ObjectId(id)});
 await logActivity(user,kind==="edition"?"edition_deleted":"content_deleted",existing?`${existing.type||"edition"}: ${existing.title}`:id);
 return NextResponse.json({ok:true});
 }catch(e){return NextResponse.json({error:e.message},{status:401});}
}
