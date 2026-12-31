import {NextResponse} from "next/server";
import {getDb,logActivity} from "../../../lib/db";
import {currentAdmin} from "../../../lib/auth";
export async function GET(){const user=await currentAdmin();if(!user)return NextResponse.json({error:"Unauthorized"},{status:401});
 const db=await getDb();if(!db)return NextResponse.json({logs:[],db:false});
 const logs=await db.collection("logs").find({}).sort({at:-1}).limit(200).toArray();
 return NextResponse.json({logs:logs.map(r=>({...r,_id:String(r._id),at:r.at}))});}

export async function DELETE(){const user=await currentAdmin();if(!user)return NextResponse.json({error:"Unauthorized"},{status:401});
 const db=await getDb();if(!db)return NextResponse.json({error:"Database not connected."},{status:503});
 const res=await db.collection("logs").deleteMany({});
 await logActivity(user,"logs_cleared",`${res.deletedCount} activity log(s) cleared to free space`);
 return NextResponse.json({ok:true,cleared:res.deletedCount});}
