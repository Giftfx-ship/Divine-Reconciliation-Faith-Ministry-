import {NextResponse} from "next/server";
import {getDb,logActivity} from "../../../lib/db";
import {verifyPassword,hashPassword,createSession,clearSession,currentAdmin} from "../../../lib/auth";
const attempts=new Map();
export async function GET(){const user=await currentAdmin();return NextResponse.json({user});}
export async function POST(req){
 const ip=req.headers.get("x-forwarded-for")||"local"; const now=Date.now();
 const rec=attempts.get(ip)||{n:0,until:0}; if(rec.until>now)return NextResponse.json({error:"Too many attempts. Try again later."},{status:429});
 const {username,password,action}=await req.json();
 if(action==="logout"){await clearSession();return NextResponse.json({ok:true});}
 const db=await getDb(); let ok=false;
 if(db){const admin=await db.collection("admins").findOne({username});
   if(admin) ok=verifyPassword(password,admin.passwordHash);
   else if(process.env.ADMIN_USERNAME&&username===process.env.ADMIN_USERNAME&&process.env.ADMIN_PASSWORD&&password===process.env.ADMIN_PASSWORD){
     await db.collection("admins").insertOne({username,passwordHash:hashPassword(password),createdAt:new Date()}); ok=true;
   }
 } else if(process.env.ADMIN_USERNAME&&username===process.env.ADMIN_USERNAME&&password===process.env.ADMIN_PASSWORD) ok=true;
 if(!ok){rec.n++; if(rec.n>=8){rec.until=now+15*60*1000;rec.n=0;} attempts.set(ip,rec);
   await logActivity(username||"unknown","login_failed","Failed admin login attempt");
   return NextResponse.json({error:"Invalid username or password."},{status:401});}
 attempts.delete(ip); await createSession(username); await logActivity(username,"login","Admin logged in");
 return NextResponse.json({ok:true,user:username});
}
