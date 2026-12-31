import Link from "next/link";
import {Shell,PageHero,Empty} from "../../../../components/Site";
import {listContent} from "../../../../lib/db";
import {ReadingProgress} from "../../../../components/ScrollTools";
export const dynamic="force-dynamic";

function LessonBody({body}){
  if(!body) return null;
  const blocks=String(body).split(/\n{2,}/).map(b=>b.trim()).filter(Boolean);
  return <div className="lessonBody">{blocks.map((block,i)=>{
    if(block.startsWith("## ")){
      const [head,...rest]=block.split("\n");
      const title=head.replace(/^##\s*/,"");
      const cls=/memory verse/i.test(title)?"verseCallout":/question/i.test(title)?"questionsBox":/conclusion/i.test(title)?"conclusionBox":"";
      return <div key={i} className={cls}><h3>{title}</h3>
        {rest.join("\n").split("\n").filter(Boolean).map((line,j)=><p key={j}>{line}</p>)}</div>;
    }
    return <div key={i}>{block.split("\n").filter(Boolean).map((line,j)=><p key={j}>{line}</p>)}</div>;
  })}</div>;
}

export default async function Lesson({params}){
  const {year,slug}=await params;
  const lessons=(await listContent("lessons")).filter(l=>String(l.year)===String(year));
  const idx=lessons.findIndex(l=>l.slug===slug);
  const lesson=lessons[idx];
  if(!lesson) return <Shell><PageHero kicker="Sunday School" title={`Sunday School ${year}`}/>
    <section className="section"><Empty title="Lesson coming soon" text="This lesson is not available yet."/>
    <p><Link href={`/sunday-school/${year}`}><b>← All {year} lessons</b></Link></p></section></Shell>;
  const prev=lessons[idx-1], next=lessons[idx+1];
  return <Shell><ReadingProgress/>
    <PageHero kicker={`Sunday School ${year}`} title={lesson.title} text={lesson.description}/>
    <section className="section detail">
      <div className="meta lessonMeta"><span>Sunday School {year}</span>{lesson.lessonNumber&&<span>Lesson {lesson.lessonNumber} of {lessons.length}</span>}<span>Memory verse · Meditations · Questions</span></div>
      {lesson.image&&<img src={lesson.image} alt={lesson.title}/>}
      <LessonBody body={lesson.body}/>
      <div className="lessonNav">
        <span>{prev&&<Link href={`/sunday-school/${year}/${prev.slug}`}><b>← {prev.title}</b></Link>}</span>
        <Link href={`/sunday-school/${year}`}><b>All {year} lessons</b></Link>
        <span>{next&&<Link href={`/sunday-school/${year}/${next.slug}`}><b>{next.title} →</b></Link>}</span>
      </div>
    </section>
  </Shell>;
}
