import {Shell,PageHero,Empty} from "../../components/Site";
import {listContent} from "../../lib/db";
export const dynamic="force-dynamic";
export default async function Biography(){const rows=await listContent("biography");const bio=rows[0];
return <Shell><PageHero kicker="Biography" title="In Loving Memory"/><section className="section detail">{bio?<>{bio.image&&<img src={bio.image} alt=""/>}<h2>{bio.title}</h2><p className="lead">{bio.description}</p><p>{bio.body}</p></>:<Empty title="Biography coming soon" text="The biography of the late Geo will be shared here with honour and gratitude."/>}</section></Shell>}
