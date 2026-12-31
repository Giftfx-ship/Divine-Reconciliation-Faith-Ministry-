import Link from "next/link";
import {Shell,PageHero} from "../../components/Site";
import {listEditions} from "../../lib/db";
export const dynamic="force-dynamic";
export default async function SundaySchool(){const editions=await listEditions();return <Shell><PageHero kicker="Sunday School" title="Sunday School Editions" text="Choose a year to open its lessons. The full Sunday School Manual 2026 is here — 19 lessons with memory verses, meditations, conclusions and questions. New editions are added by the church."/><section className="section"><div className="grid">{editions.map(e=><Link className="card editionCard" key={e.year} href={`/sunday-school/${e.year}`}><div><small>Edition {e.year}</small><h3>{e.title}</h3><p>{e.description}</p><b>Open lessons →</b></div></Link>)}</div></section></Shell>}
