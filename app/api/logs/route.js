import {NextResponse} from "next/server";
import {getDb} from "../../../lib/db";
import {currentAdmin} from "../../../lib/auth";
export async function GET(){const user=await currentAdmin();if(!user)return NextResponse.json({error:"Unauthorized"},{status:401});
 const db=await getDb();if(!db)return NextResponse.json({logs:[],db:false});
 const logs=await db.collection("logs").find({}).sort({at:-1}).limit(200).toArray();
 return NextResponse.json({logs:logs.map(r=>({...r,_id:String(r._id),at:r.at}))});}
