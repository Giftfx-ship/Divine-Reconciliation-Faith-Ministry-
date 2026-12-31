import lessons from "../data/sunday-school-2026.json";
const base="https://drfm.us.ci";
const slugify=s=>String(s||"lesson").toLowerCase().trim().replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"");
export default function sitemap(){
  const now=new Date();
  const pages=["","/about","/programs","/programs/cross-over-night-2026","/sunday-school","/sunday-school/2026","/sunday-school/2027","/biography","/messages","/announcements","/visit","/contact"];
  const lessonPages=lessons.map(l=>`/sunday-school/2026/lesson-${l.number}-${slugify(l.title)}`);
  return [...pages,...lessonPages].map(p=>({url:base+p,lastModified:now,changeFrequency:p===""?"weekly":"monthly",priority:p===""?1:p.startsWith("/sunday-school/2026/lesson")?0.7:0.8}));
}
