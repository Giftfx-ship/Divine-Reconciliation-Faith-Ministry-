import Link from "next/link";
import { Shell, PageHero, ContactSection } from "../../components/Site";
import Reveal from "../../components/Reveal";
import { getSettings } from "../../lib/settings";
export const dynamic = "force-dynamic";
export const metadata = {
  title: "Contact & Enquiries: Divine Reconciliation Faith MIN., Kwale",
  description: "Contact Divine Reconciliation Faith MIN., No 9 Umusedeli, Kwale, Delta State. Send an enquiry or prayer request, or worship with us: Wednesday Faith Clinic 5pm, Friday Bible Study 5pm, Sunday Service 9am.",
};

export default async function Contact() {
  const s = await getSettings();
  return <Shell>
    <PageHero kicker="Contact" title={s.contactHeading} text={s.contactIntro} />
    <Reveal><ContactSection s={s} heading={false} intro={false} /></Reveal>
    <Reveal><section className="section">
      <p className="kicker dark">Worship With Us</p><h2>Plan your visit</h2>
      <p className="lead darkLead">See our weekly services and what to expect on your first visit.</p>
      <p style={{ marginTop: 28 }}><Link className="btn" href="/visit">Plan Your Visit</Link><Link className="btn outlineDark" href="/programs">See Programs</Link></p>
    </section></Reveal>
  </Shell>;
}
