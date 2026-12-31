// Default website copy. Everything here is editable/deletable (reset) from
// Admin → Website. These defaults are the fallback so the site never breaks
// when the database is empty or unreachable.
export const DEFAULT_SETTINGS = {
  // Church / header / footer
  churchName: "Divine Reconciliation Faith MIN.",
  brandLine1: "Divine Reconciliation",
  brandLine2: "Faith MIN. · Revolution By Revelation",
  tagline: "Revolution By Revelation",
  address: "No 9 Umusedeli, Kwale, Delta State",
  footerTheme: "2027 · My Year of Open Doors",
  marqueeText: "REVOLUTION BY REVELATION ✦ MY YEAR OF OPEN DOORS ✦",
  footerVerse: "“I have set before you an open door, and no one can shut it.” — Revelation 3:8",
  // Hero
  heroKicker: "Divine Reconciliation Faith MIN. · Kwale",
  heroTitle: "2027\nMy Year of\nOpen Doors",
  heroVerse: "“I have set before you an open door, and no one can shut it.”",
  heroVerseRef: "Revelation 3:8",
  heroVideoEnabled: true,
  heroVideoUrl: "https://videos.pexels.com/video-files/15039379/15039379-hd_1280_720_60fps.mp4",
  verseStrip: "Lift up your heads, O ye gates; and be ye lift up, ye everlasting doors; and the King of glory shall come in.",
  verseStripRef: "Psalms 24:9–10",
  // Welcome
  welcomeHeading: "Reconciling hearts.\nRaising people of faith.",
  welcomeLead: "Divine Reconciliation Faith MIN. is a church family at No 9 Umusedeli, Kwale, Delta State — built on the Word of God, prayer, and the revelation of Jesus Christ.",
  welcomeBody: "Whether you are joining us for a program, growing through Sunday School, or visiting for the first time, there is a place for you here. Come as you are, and grow with us in the Word, year by year.",
  // Pastor
  pastorHeading: "Meet Our Pastor",
  pastorName: "Apostle Gift Nwodu",
  pastorTitle: "Pastor · Divine Reconciliation Faith Ministry, Kwale",
  pastorBio: "Apostle Gift Nwodu is the pastor of Divine Reconciliation Faith Ministry in Kwale, Delta State — a man of the Word and prayer, given to the revelation of Jesus Christ. Under his leadership the ministry stands on one cry: Revolution By Revelation — hearts reconciled to God, lives transformed by truth, and a people raised in faith.\n\nWeek after week, through Faith Clinic, Bible Study and Sunday Service, he teaches believers to know God for themselves, walk in faith without fear, and step through every door God opens. His heartbeat is reconciliation: people restored to God, families strengthened, and a church family growing together in the Word.",
  pastorPhoto: "",
  pastorPhone: "",
  pastorWhatsApp: "",
  pastorSocials: "",
  pastorPlaceholder: "Apostle Gift Nwodu is the pastor of Divine Reconciliation Faith Ministry, Kwale — a man of the Word and prayer, raising people of faith through the revelation of Jesus Christ: Revolution By Revelation.",
  // Weekly services
  servicesHeading: "Join us every week",
  servicesLead: "Three gatherings, one family — at No 9 Umusedeli, Kwale, Delta State.",
  services: [
    { day: "Wednesday", name: "Faith Clinic", time: "5:00 PM", description: "Midweek faith, prayer and the Word — come and be strengthened." },
    { day: "Friday", name: "Bible Study", time: "5:00 PM", description: "Digging deep into Scripture together, revelation upon revelation." },
    { day: "Sunday", name: "Sunday Service", time: "9:00 AM", description: "Our main gathering — worship, the Word, prayer and Sunday School." },
  ],
  // What we do
  whatHeading: "Grow. Pray. Reconcile.",
  whatItems: [
    { title: "The Word", text: "Teaching that brings revelation and transforms lives through Jesus Christ.", linkLabel: "Messages →", href: "/messages" },
    { title: "Sunday School", text: "Year-by-year lessons for every believer — the full 2026 manual is now on this site.", linkLabel: "Open lessons →", href: "/sunday-school" },
    { title: "Programs", text: "Special programs and gatherings announced by the church — flyers and full details as they come.", linkLabel: "See programs →", href: "/programs" },
    { title: "Reconciliation", text: "Hearts reconciled to God and to one another — the heartbeat of this ministry.", linkLabel: "Our story →", href: "/about" },
  ],
  // 2027 declaration
  declarationKicker: "2027 Declaration",
  declarationHeading: "My Year of Open Doors",
  declarationCaption: "The 2027 declaration artwork of Divine Reconciliation Faith MIN. — Revolution By Revelation.",
  declarationVerse1: "“I know thy works: behold, I have set before thee an open door, and no man can shut it.”",
  declarationRef1: "Revelation 3:8",
  declarationVerse2: "“Lift up your heads, O ye gates; and be ye lift up, ye everlasting doors; and the King of glory shall come in.”",
  declarationRef2: "Psalms 24:9–10",
  // Sunday School on homepage
  ssHomeHeading: "Grow in the Word, year by year",
  ssHomeLead: "The complete Sunday School Manual 2026 — all 19 lessons, from The Mystery of Faith to Self Worth — is now readable lesson by lesson.",
  lessonGroupsHeading: "19 lessons, one year of growth",
  lessonGroupsLead: "Every lesson from the manual, arranged for reading on your phone — tap a theme and open the lesson in full.",
  lessonGroupItems: [
    { num: "01–03", title: "Faith & the Word", text: "The Mystery of Faith · Keys to Knowing God · The Efficacy of the Word", linkLabel: "Lesson 1 →", href: "/sunday-school/2026/lesson-1-the-mystery-of-faith" },
    { num: "04–06", title: "Purity & the Church", text: "Stay Pure · Hypocrites in the Church · Overcoming Barrenness", linkLabel: "Lesson 4 →", href: "/sunday-school/2026/lesson-4-stay-pure" },
    { num: "07–14", title: "Marriage & Family", text: "Marriage Status · Unity in Marriage · Parental Responsibilities · Ravish Your Spouse · Marriage Influencers", linkLabel: "Lesson 7 →", href: "/sunday-school/2026/lesson-7-marriage-status" },
    { num: "15–19", title: "Life, Grace & Eternity", text: "Health Care · Dealing with Addictions · Law and Grace · Honour God · Workplace Ministry · Hell · Self-Worth", linkLabel: "Lesson 19 →", href: "/sunday-school/2026/lesson-19-self-worth" },
  ],
  // Biography teaser + page
  bioTeaserHeading: "Honouring a life of faith",
  bioTeaserLead: "The biography of the late Geo will be published here — a life and legacy worth remembering.",
  bioHeroTitle: "In Loving Memory",
  bioEmptyTitle: "Biography coming soon",
  bioEmptyText: "The biography of the late Geo will be shared here with honour and gratitude.",
  // Journey + prayer
  journeyHeading: "Walking into open doors",
  journeyLead: "2027 does not start by accident. We declare the Word over the year, gather for programs as they are announced, and grow through it lesson by lesson.",
  journeyItems: [
    { title: "Programs", text: "Special programs are published by the church with flyers, dates and full details. Check the Programs page for the latest announcement.", linkLabel: "See programs →", href: "/programs" },
    { title: "The Declaration", text: "2027 is My Year of Open Doors. “Behold, I have set before thee an open door, and no man can shut it” (Revelation 3:8). We lift up our heads, O ye gates (Psalms 24:9–10).", linkLabel: "About the ministry →", href: "/about" },
    { title: "Grow in the Word", text: "The Sunday School Manual 2026 is fully on this site — 19 lessons from The Mystery of Faith to Self-Worth, each with a memory verse, meditations, conclusion and questions.", linkLabel: "Start Lesson 1 →", href: "/sunday-school/2026" },
    { title: "Stay Connected", text: "Programs, messages and announcements are published here as they come. The 2027 Sunday School edition will be added by the church in its season.", linkLabel: "Announcements →", href: "/announcements" },
  ],
  prayerHeading: "Lord, open the doors",
  prayerText: "Father, in this our Year of Open Doors, we thank You for the door You have set before us that no one can shut. Lift up our heads, O ye gates, and let the King of glory come in. Where there was stagnation, bring movement. Where there were closed doors, bring favour, wisdom and grace. Reconcile our hearts to You, teach us by Your Word, and let every family represented here walk through the doors You open — in Jesus’ name. Amen.",
  // First time / FAQ
  firstHeading: "What to expect",
  firstItems: [
    { title: "A warm welcome", text: "You will be received as family at No 9 Umusedeli, Kwale, Delta State — come as you are.", linkLabel: "", href: "" },
    { title: "The Word & prayer", text: "Teaching and prayer centred on Jesus Christ — Revolution By Revelation.", linkLabel: "", href: "" },
    { title: "Sunday School", text: "Structured lessons that build believers year by year, now readable here on the site.", linkLabel: "Editions →", href: "/sunday-school" },
    { title: "Programs", text: "Special gatherings are announced on the Programs page as they come.", linkLabel: "Programs →", href: "/programs" },
  ],
  faqHeading: "Good to know",
  faqItems: [
    { q: "What are the weekly service times?", a: "Wednesday Faith Clinic 5:00 PM, Friday Bible Study 5:00 PM, and Sunday Service 9:00 AM — at No 9 Umusedeli, Kwale, Delta State." },
    { q: "Where is the church located?", a: "No 9 Umusedeli, Kwale, Delta State. You are welcome to worship with us." },
    { q: "Where can I read Sunday School lessons?", a: "Right here — open the Sunday School 2026 edition and choose any of the 19 lessons. The 2027 edition will be added by the church." },
    { q: "What is the 2027 theme?", a: "2027 is our Year of Open Doors — “I have set before you an open door, and no one can shut it” (Revelation 3:8)." },
    { q: "Can I send a prayer request or enquiry?", a: "Yes — use the Contact page to send an enquiry or prayer request, or email drfmworldwide@gmail.com. You can also call or WhatsApp 0806 094 3981." },
    { q: "Can I read the lessons on my phone?", a: "Yes. Every 2026 lesson opens as its own page with the memory verse, meditations, conclusion and questions, with next/previous lesson buttons at the end." },
    { q: "When will the 2027 Sunday School edition appear?", a: "The 2027 edition — our Year of Open Doors — will be published here by the church. Until then it shows as coming soon." },
    { q: "How do I see upcoming programs?", a: "Visit the Programs page for flyers and program details as they are published." },
  ],
  // Visit band (homepage + about)
  visitBandHeading: "No 9 Umusedeli,\nKwale, Delta State",
  visitBandLead: "Wednesday Faith Clinic 5pm · Friday Bible Study 5pm · Sunday Service 9am. You are welcome to worship with us — come expecting an open door.",
  // About page
  aboutHeroText: "Revolution By Revelation — No 9 Umusedeli, Kwale, Delta State.",
  aboutHeading: "A family reconciled to God",
  aboutLead: "We are a church in Kwale, Delta State, committed to the preaching of the Word, prayer, and the transformation of lives through Jesus Christ.",
  aboutBody: "Our name carries our assignment: Divine Reconciliation — hearts reconciled to God, and people reconciled to one another. Our tagline carries our method: Revolution By Revelation — lives changed as the Word of God is revealed and believed.\n\nOur 2027 declaration is My Year of Open Doors — trusting God for open doors that no one can shut (Revelation 3:8; Psalms 24:9–10).",
  pillarsHeading: "What we stand on",
  pillarItems: [
    { title: "The Word", text: "Teaching that brings revelation and transforms lives through Jesus Christ — the foundation of everything we do.", linkLabel: "Messages →", href: "/messages" },
    { title: "Prayer", text: "A praying church — declaring the Word over our year and trusting God for open doors.", linkLabel: "Programs →", href: "/programs" },
    { title: "Sunday School", text: "Year-by-year lessons that build believers from the mystery of faith to self-worth — the full 2026 manual is on this site.", linkLabel: "2026 lessons →", href: "/sunday-school/2026" },
    { title: "Reconciliation", text: "Hearts reconciled to God and to one another — in marriages, families, the church and the workplace.", linkLabel: "Unity in Marriage →", href: "/sunday-school/2026/lesson-8-unity-in-marriage" },
  ],
  rememberingLead: "The biography of the late Geo will be published here — a life and legacy worth remembering with honour and gratitude. The vision he carried lives on in the ministry today.",
  // Visit page
  visitHeroTitle: "You are welcome here",
  visitHeroText: "Join us at Divine Reconciliation Faith MIN. — Revolution By Revelation.",
  visitHeading: "No 9 Umusedeli,\nKwale, Delta State",
  visitLead: "That is home. Whether it is your first visit or you are returning, there is a place for you here.",
  visitBody: "Weekly services: Wednesday Faith Clinic 5:00 PM, Friday Bible Study 5:00 PM, and Sunday Service 9:00 AM. Special program dates are posted on the Programs page as they are announced.",
  expectHeading: "What to expect",
  expectItems: [
    { title: "A warm welcome", text: "You will be received as family. Come as you are — and bring someone with you.", linkLabel: "", href: "" },
    { title: "The Word & prayer", text: "Teaching and prayer centred on Jesus Christ, in the spirit of Revolution By Revelation.", linkLabel: "Messages →", href: "/messages" },
    { title: "Sunday School", text: "Grow lesson by lesson. The full 2026 manual — 19 lessons — is readable here before and after you visit.", linkLabel: "Open lessons →", href: "/sunday-school/2026" },
    { title: "Open Doors", text: "2027 is our Year of Open Doors. Come expecting God to open doors no one can shut (Revelation 3:8).", linkLabel: "About us →", href: "/about" },
  ],
  visitFaqItems: [
    { q: "Where exactly is the church?", a: "No 9 Umusedeli, Kwale, Delta State." },
    { q: "How do I know program dates and times?", a: "Weekly services are Wednesday Faith Clinic 5:00 PM, Friday Bible Study 5:00 PM and Sunday Service 9:00 AM. Special programs are published on the Programs page and Announcements as they are announced." },
    { q: "Can I follow Sunday School from home?", a: "Yes — every lesson of the 2026 edition is readable on this site, lesson by lesson." },
    { q: "What is the church theme for 2027?", a: "My Year of Open Doors — “I have set before you an open door, and no one can shut it” (Revelation 3:8)." },
  ],
  // Listing pages
  programsHeroText: "Flyers and details for upcoming programs, posted by the church.",
  programsEmptyTitle: "Programs coming soon",
  programsEmptyText: "New programs will be published here soon — flyers, dates and full details. Check back soon, and join us every week: Wednesday Faith Clinic 5:00 PM, Friday Bible Study 5:00 PM, Sunday Service 9:00 AM.",
  messagesHeading: "Latest messages",
  messagesEmptyTitle: "Messages coming soon",
  messagesEmptyText: "New messages will appear here once they are uploaded.",
  announcementsHeading: "Church announcements",
  announcementsEmptyTitle: "Announcements coming soon",
  announcementsEmptyText: "Church announcements will appear here once they are uploaded.",
  ssHeroText: "Choose a year to open its lessons. The full Sunday School Manual 2026 is here — 19 lessons with memory verses, meditations, conclusions and questions. New editions are added by the church.",
  ssHowHeading: "Grow year by year",
  ssHowItems: [
    { title: "Choose an edition", text: "Each year has its own edition. The complete Sunday School Manual 2026 is here now; the 2027 edition — our Year of Open Doors — will be added by the church.", linkLabel: "", href: "" },
    { title: "Open a lesson", text: "Every lesson opens as its own page: memory verse, Bible text, introduction, meditations, conclusion and questions.", linkLabel: "", href: "" },
    { title: "Read & reflect", text: "Read on your phone at your own pace, meditate on the memory verse, and answer the questions at the end of each lesson.", linkLabel: "", href: "" },
    { title: "Continue", text: "Use the next/previous buttons to move through the manual from Lesson 1, The Mystery of Faith, to Lesson 19, Self-Worth.", linkLabel: "", href: "" },
  ],
  ssHighlightsHeading: "Inside the 2026 manual",
  ssHighlightsLead: "Faith and the Word, purity and the church, marriage and family, health, grace, honour, workplace ministry and eternity — 19 lessons for the whole of life.",
  ssHighlightItems: [
    { title: "Faith & the Word", text: "The Mystery of Faith · Keys to Knowing God · The Efficacy of the Word", linkLabel: "Lesson 1 →", href: "/sunday-school/2026/lesson-1-the-mystery-of-faith" },
    { title: "Marriage & Family", text: "Marriage Status · Unity in Marriage · Parental Responsibilities · Ravish Your Spouse", linkLabel: "Lesson 7 →", href: "/sunday-school/2026/lesson-7-marriage-status" },
    { title: "Life & Eternity", text: "Law and Grace · Honour God · Workplace Ministry · Hell · Self-Worth", linkLabel: "Lesson 19 →", href: "/sunday-school/2026/lesson-19-self-worth" },
  ],
  // Mission / vision / values
  missionHeading: "Why we exist",
  missionTitle: "Our Mission",
  missionText: "To reconcile hearts to God through the preaching of the Word, prayer, and the revelation of Jesus Christ — raising people of faith who walk through every door God opens.",
  visionTitle: "Our Vision",
  visionText: "A church family in Kwale and beyond where lives are transformed by revelation: marriages strengthened, families restored, and believers equipped year by year through Sunday School and the Word.",
  valuesItems: [
    { title: "The Word first", text: "Everything we do stands on Scripture — revelation that produces revolution in real lives.", linkLabel: "", href: "" },
    { title: "Prayer", text: "We pray before we move. Faith Clinic, Bible Study and Sunday Service all make room to seek God together.", linkLabel: "", href: "" },
    { title: "Family", text: "No one grows alone here. We welcome, we follow up, and we grow lesson by lesson, year by year.", linkLabel: "", href: "" },
    { title: "Open doors", text: "In our Year of Open Doors we trust God for favour, wisdom and grace — doors no one can shut (Revelation 3:8).", linkLabel: "", href: "" },
  ],
  // Ministries
  ministriesHeading: "Serve and grow with us",
  ministriesLead: "There is a place to belong and a place to serve. These are the arms of the ministry — speak with us after any service to get involved.",
  ministriesItems: [
    { title: "Sunday School", text: "Teachers and students growing through the yearly manual — 19 lessons in the 2026 edition alone.", linkLabel: "Open lessons →", href: "/sunday-school" },
    { title: "Prayer & Faith Clinic", text: "Midweek prayer and faith teaching every Wednesday, 5:00 PM. Come with your requests; leave strengthened.", linkLabel: "Plan a visit →", href: "/visit" },
    { title: "Bible Study", text: "Friday evenings digging deep into Scripture together — questions welcome, revelation guaranteed.", linkLabel: "Plan a visit →", href: "/visit" },
    { title: "Programs & Events", text: "Special gatherings announced here with flyers and full details as they come.", linkLabel: "See programs →", href: "/programs" },
    { title: "Messages & Media", text: "Teaching from the pulpit, published here so you can listen, read and share with family.", linkLabel: "Messages →", href: "/messages" },
    { title: "Announcements", text: "Church news, program updates and important information for the family.", linkLabel: "Announcements →", href: "/announcements" },
  ],
  // Testimonies + Give
  testimoniesHeading: "Stories of open doors",
  testimoniesLead: "Testimonies from the family will be shared here — doors God has opened, prayers answered, lives reconciled.",
  testimoniesEmptyTitle: "Testimonies coming soon",
  testimoniesEmptyText: "Your story could be the first one here. Share your testimony with the church and it will be published with your permission.",
  giveHeading: "Partner with the vision",
  giveText: "Giving details will be published here by the church. Until then, you can give in person at any of our weekly services — Wednesday Faith Clinic, Friday Bible Study, or Sunday Service at No 9 Umusedeli, Kwale.",
  // Contact & enquiries (email/phone editable in admin)
  contactHeading: "Talk to us",
  contactIntro: "Questions about visiting, programs, Sunday School or prayer? Send us an enquiry and the church will get back to you. You are also welcome to worship with us in person at No 9 Umusedeli, Kwale, Delta State.",
  contactEmail: "drfmworldwide@gmail.com",
  contactPhone: "0806 094 3981",
  contactWhatsApp: "https://wa.me/2348060943981",
  contactFormHeading: "Send an enquiry",
  contactFormText: "Fill in the form and your message goes straight to the church office inbox here on the website.",
  contactSuccessText: "Thank you — we have received your enquiry. The church will get back to you soon. God bless you, and we look forward to worshipping with you.",
};

// Admin form schema: groups of fields. type: text | textarea | rows | image
const T = (key, label) => ({ key, label, type: "text" });
const TOGGLE = (key, label) => ({ key, label, type: "toggle" });
const TA = (key, label) => ({ key, label, type: "textarea" });
const ROWS = (key, label, rowFields) => ({ key, label, type: "rows", rowFields });
const LINKROW = [["title", "Title"], ["text", "Text"], ["linkLabel", "Link label"], ["href", "Link (e.g. /programs)"]];
export const SETTINGS_GROUPS = [
  { id: "church", title: "Church, header & footer", fields: [T("churchName", "Church name"), T("brandLine1", "Header name line 1"), T("brandLine2", "Header name line 2"), T("tagline", "Tagline"), T("address", "Address"), T("footerTheme", "Footer theme line"), T("marqueeText", "Scrolling marquee text (homepage band)"), TA("footerVerse", "Footer verse")] },
  { id: "contact", title: "Contact & enquiries", fields: [T("contactHeading", "Contact heading"), TA("contactIntro", "Contact intro text"), T("contactEmail", "Enquiry email (shown as Email us button when filled)"), T("contactPhone", "Phone number (optional, shown when filled)"), T("contactWhatsApp", "WhatsApp number or link (optional, shown when filled)"), T("contactFormHeading", "Enquiry form heading"), TA("contactFormText", "Enquiry form text"), TA("contactSuccessText", "Thank-you message after sending")] },
  { id: "hero", title: "Homepage hero", fields: [TOGGLE("heroVideoEnabled", "Show faint worship video behind the hero"), T("heroVideoUrl", "Background video link (mp4 — clear it to remove the video)"), T("heroKicker", "Small line above title"), TA("heroTitle", "Big title (one line per row, last line highlighted)"), TA("heroVerse", "Hero verse"), T("heroVerseRef", "Hero verse reference"), TA("verseStrip", "Verse strip text"), T("verseStripRef", "Verse strip reference")] },
  { id: "welcome", title: "Welcome section", fields: [TA("welcomeHeading", "Heading (one line per row)"), TA("welcomeLead", "Lead paragraph"), TA("welcomeBody", "Body paragraph")] },
  { id: "pastor", title: "Pastor section", fields: [T("pastorHeading", "Section heading"), T("pastorName", "Pastor name"), T("pastorTitle", "Title (e.g. Pastor)"), TA("pastorBio", "Bio"), { key: "pastorPhoto", label: "Pastor photo (under 2.5MB)", type: "image" }, T("pastorPhone", "Phone (optional)"), T("pastorWhatsApp", "WhatsApp number (optional)"), TA("pastorSocials", "Social links, one per line: Label | https://…"), TA("pastorPlaceholder", "Short text (shown if bio is cleared)")] },
  { id: "services", title: "Weekly services", fields: [T("servicesHeading", "Heading"), TA("servicesLead", "Lead paragraph"), ROWS("services", "Services (add / edit / remove rows)", [["day", "Day"], ["name", "Service name"], ["time", "Time"], ["description", "Description"]])] },
  { id: "whatwedo", title: "What we do", fields: [T("whatHeading", "Heading"), ROWS("whatItems", "Items", LINKROW)] },
  { id: "declaration", title: "2027 declaration", fields: [T("declarationKicker", "Small line"), T("declarationHeading", "Heading"), TA("declarationCaption", "Sticker caption"), TA("declarationVerse1", "Verse 1"), T("declarationRef1", "Reference 1"), TA("declarationVerse2", "Verse 2"), T("declarationRef2", "Reference 2")] },
  { id: "journey", title: "Journey & prayer", fields: [T("journeyHeading", "Journey heading"), TA("journeyLead", "Journey lead"), ROWS("journeyItems", "Journey items", LINKROW), T("prayerHeading", "Prayer heading"), TA("prayerText", "Prayer text")] },
  { id: "lessonsHome", title: "Sunday School on homepage", fields: [T("ssHomeHeading", "Heading"), TA("ssHomeLead", "Lead paragraph"), T("lessonGroupsHeading", "Lesson groups heading"), TA("lessonGroupsLead", "Lesson groups lead"), ROWS("lessonGroupItems", "Lesson groups", [["num", "Numbers (e.g. 01–03)"], ...LINKROW])] },
  { id: "biography", title: "Biography", fields: [T("bioTeaserHeading", "Homepage heading"), TA("bioTeaserLead", "Homepage text"), T("bioHeroTitle", "Biography page title"), T("bioEmptyTitle", "Coming-soon title"), TA("bioEmptyText", "Coming-soon text")] },
  { id: "firsttime", title: "First time here", fields: [T("firstHeading", "Heading"), ROWS("firstItems", "Items", LINKROW)] },
  { id: "faq", title: "Homepage questions (FAQ)", fields: [T("faqHeading", "Heading"), ROWS("faqItems", "Questions", [["q", "Question"], ["a", "Answer"]])] },
  { id: "visitband", title: "Visit band", fields: [TA("visitBandHeading", "Heading (one line per row)"), TA("visitBandLead", "Text")] },
  { id: "about", title: "About page", fields: [TA("aboutHeroText", "Top text"), T("aboutHeading", "Heading"), TA("aboutLead", "Lead paragraph"), TA("aboutBody", "Body (blank line = new paragraph)"), T("pillarsHeading", "Pillars heading"), ROWS("pillarItems", "Pillars", LINKROW), TA("rememberingLead", "Remembering text")] },
  { id: "visit", title: "Visit page", fields: [T("visitHeroTitle", "Page title"), TA("visitHeroText", "Top text"), TA("visitHeading", "Address heading (one line per row)"), TA("visitLead", "Lead paragraph"), TA("visitBody", "Body paragraph"), T("expectHeading", "What-to-expect heading"), ROWS("expectItems", "What-to-expect items", LINKROW), ROWS("visitFaqItems", "Visit questions", [["q", "Question"], ["a", "Answer"]])] },
  { id: "mission", title: "Mission, vision & values", fields: [T("missionHeading", "Heading"), T("missionTitle", "Mission title"), TA("missionText", "Mission text"), T("visionTitle", "Vision title"), TA("visionText", "Vision text"), ROWS("valuesItems", "Values", LINKROW)] },
  { id: "ministries", title: "Ministries", fields: [T("ministriesHeading", "Heading"), TA("ministriesLead", "Lead paragraph"), ROWS("ministriesItems", "Ministries", LINKROW)] },
  { id: "testimonies", title: "Testimonies & giving", fields: [T("testimoniesHeading", "Testimonies heading"), TA("testimoniesLead", "Testimonies lead"), T("testimoniesEmptyTitle", "Testimonies coming-soon title"), TA("testimoniesEmptyText", "Testimonies coming-soon text"), T("giveHeading", "Giving heading"), TA("giveText", "Giving text")] },
  { id: "pages", title: "Programs / Messages / Announcements / Sunday School pages", fields: [TA("programsHeroText", "Programs page top text"), T("programsEmptyTitle", "Programs coming-soon title"), TA("programsEmptyText", "Programs coming-soon text"), T("messagesHeading", "Messages heading"), T("messagesEmptyTitle", "Messages coming-soon title"), TA("messagesEmptyText", "Messages coming-soon text"), T("announcementsHeading", "Announcements heading"), T("announcementsEmptyTitle", "Announcements coming-soon title"), TA("announcementsEmptyText", "Announcements coming-soon text"), TA("ssHeroText", "Sunday School page top text"), T("ssHowHeading", "How-it-works heading"), ROWS("ssHowItems", "How-it-works items", LINKROW), T("ssHighlightsHeading", "Highlights heading"), TA("ssHighlightsLead", "Highlights lead"), ROWS("ssHighlightItems", "Highlight items", LINKROW)] },
];
export const SETTINGS_KEYS = new Set(SETTINGS_GROUPS.flatMap(g => g.fields.map(f => f.key)));
