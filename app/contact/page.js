import Link from "next/link";
import { Shell, PageHero, ContactSection } from "../../components/Site";
import Reveal from "../../components/Reveal";
import { getSettings } from "../../lib/settings";
export const dynamic = "force-dynamic";
export const metadata = {
  title: "Contact & Enquiries — Divine Reconciliation Faith MIN., Kwale",
  description: "Contact Divine Reconciliation Faith MIN., No 9 Umusedeli, Kwale, Delta State. Send an enquiry or prayer request, or worship with us: Wednesday Faith Clinic 5pm, Friday Bible Study 5pm, Sunday Service 9am.",
};

export default async function Contact() {
  const s = await getSettings();
  return <Shell>
    <PageHero kicker="Contact" title={s.contactHeading} text={s.contactIntro} />
    <Reveal><ContactSection s={s} heading={false} /></Reveal>
    <Reveal><section className="section">
      <p className="kicker dark">Weekly Services</p><h2>{s.servicesHeading}</h2>
      <div className="servicesGrid">
        {(s.services || []).map((x, i) => <article className={`serviceCard${/sunday/i.test(x.day) ? " featured" : ""}`} key={i}><span className="serviceDay">{x.day}</span><h3>{x.name}</h3><p className="serviceTime">{x.time}</p><p>{x.description}</p></article>)}
      </div>
      <p style={{ marginTop: 28 }}><Link className="btn" href="/visit">Plan Your Visit</Link><Link className="btn outlineDark" href="/programs">See Programs</Link></p>
    </section></Reveal>
  </Shell>;
}
