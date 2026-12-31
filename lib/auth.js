import crypto from "crypto";
import { cookies } from "next/headers";
const secret=()=>process.env.SESSION_SECRET||"dev-only-change-me";
export function hashPassword(pw,salt=crypto.randomBytes(16).toString("hex")){
  const hash=crypto.scryptSync(pw,salt,64).toString("hex"); return `${salt}:${hash}`;
}
export function verifyPassword(pw,stored){
  if(!stored||!stored.includes(":")) return false;
  const [salt,hash]=stored.split(":"); const test=crypto.scryptSync(pw,salt,64);
  return crypto.timingSafeEqual(Buffer.from(hash,"hex"),test);
}
function sign(data){ return crypto.createHmac("sha256",secret()).update(data).digest("base64url"); }
export async function createSession(user){
  const payload=Buffer.from(JSON.stringify({user,exp:Date.now()+1000*60*60*24*7})).toString("base64url");
  const token=`${payload}.${sign(payload)}`;
  (await cookies()).set("drfm_admin",token,{httpOnly:true,sameSite:"lax",secure:process.env.NODE_ENV==="production",path:"/",maxAge:60*60*24*7});
}
export async function clearSession(){ (await cookies()).delete("drfm_admin"); }
export async function currentAdmin(){
  const token=(await cookies()).get("drfm_admin")?.value; if(!token) return null;
  const [payload,sig]=token.split("."); if(!payload||sign(payload)!==sig) return null;
  try{ const data=JSON.parse(Buffer.from(payload,"base64url").toString()); return data.exp>Date.now()?data.user:null; }catch{ return null; }
}
