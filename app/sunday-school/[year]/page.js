import Link from "next/link";
import {Shell,PageHero,Empty} from "../../../components/Site";
import {listContent,listEditions} from "../../../lib/db";
export const dynamic="force-dynamic";
export default async function Edition({params}){
  const {year}=await params;
  const editions=await listEditions();
  const ed=editions.find(e=>String(e.year)===String(year));
  const lessons=(await listContent("lessons")).filter(l=>String(l.year)===String(year));
  return <Shell>
    <PageHero kicker="Sunday School" title={ed?ed.title:`Sunday School ${year}`} text={ed?ed.description:""}/>
    <section className="section">
      {lessons.length
        ? <><p className="lead darkLead">{lessons.length} lesson{lessons.length===1?"":"s"} — tap any lesson to read it in full: memory verse, meditations, conclusion and questions.</p>
          <div className="lessonList">{lessons.map(l=>
            <Link className="lessonRow" key={l._id||l.slug} href={`/sunday-school/${year}/${l.slug}`}>
              <span className="lessonNum">{l.lessonNumber?String(l.lessonNumber).padStart(2,"0"):"✦"}</span>
              <span className="lessonRowText"><b>{l.title}</b><small>{l.description}</small></span>
              <span className="lessonArrow">→</span>
            </Link>)}
          </div></>
        : <Empty title={`${year} lessons coming soon`} text="Sunday School lessons for this edition will appear here once they are uploaded."/>}
    </section>
  </Shell>;
}
