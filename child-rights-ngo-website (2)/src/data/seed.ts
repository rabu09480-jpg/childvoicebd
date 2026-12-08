import type {
  BaseRecord,
  BeneficiaryRecord,
  EventRecord,
  FocusRecord,
  GalleryRecord,
  MediaRecord,
  NewsRecord,
  PageRecord,
  PartnerRecord,
  ProjectRecord,
  ResourceRecord,
  Settings,
  StoryRecord,
  TeamRecord,
} from "../types";

export const nowIso = () => new Date().toISOString();
export const uid = (prefix = "item") =>
  `${prefix}_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 9)}`;
const day = 86400000;
const ago = (days: number) => new Date(Date.now() - days * day).toISOString();
const ahead = (days: number, hour = 10) => {
  const date = new Date(Date.now() + days * day);
  date.setHours(hour, 0, 0, 0);
  return date.toISOString();
};
const base = (id: string): BaseRecord => ({ id, createdAt: ago(90), updatedAt: ago(2), isDemo: true });

export const photos = {
  hero: "https://images.pexels.com/photos/20556421/pexels-photo-20556421.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1100&w=1900",
  classroom: "https://images.pexels.com/photos/3231359/pexels-photo-3231359.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=900&w=1400",
  learning: "https://images.pexels.com/photos/17149627/pexels-photo-17149627.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=900&w=1400",
  girls: "https://images.pexels.com/photos/14370665/pexels-photo-14370665.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=900&w=1400",
  teacher: "https://images.pexels.com/photos/22616347/pexels-photo-22616347.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=900&w=1400",
  play: "https://images.pexels.com/photos/11344264/pexels-photo-11344264.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=900&w=1400",
  friends: "https://images.pexels.com/photos/37365936/pexels-photo-37365936.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=900&w=1400",
  workshop: "https://images.pexels.com/photos/19799772/pexels-photo-19799772.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=900&w=1400",
  community: "https://images.pexels.com/photos/19349336/pexels-photo-19349336.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=900&w=1400",
  nutrition: "https://images.pexels.com/photos/16039757/pexels-photo-16039757.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=900&w=1400",
  climate: "https://images.pexels.com/photos/39037915/pexels-photo-39037915.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=900&w=1400",
  students: "https://images.pexels.com/photos/32628278/pexels-photo-32628278.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=900&w=1400",
  joy: "https://images.pexels.com/photos/36324133/pexels-photo-36324133.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=900&w=1400",
  desk: "https://images.pexels.com/photos/33168452/pexels-photo-33168452.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=900&w=1400",
  schoolboys: "https://images.pexels.com/photos/33313769/pexels-photo-33313769.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=900&w=1400",
};

export const settingsSeed: Settings = {
  id: "settings",
  orgName: "ChildVoice Bangladesh",
  shortName: "ChildVoice",
  tagline: "Every child. Every right. Every day.",
  description:
    "A child rights and social development platform working toward safe, inclusive and hopeful childhoods across Bangladesh.",
  email: "hello@childvoice.example",
  phone: "+880 1XXX-XXXXXX",
  address: "Dhaka, Bangladesh · Office address to be added",
  officeHours: "Sunday–Thursday, 9:00–17:00 (demo hours)",
  footerText:
    "We put children’s safety, dignity and participation at the centre of everything we do. Demonstration website content is editable in the admin panel.",
  safeguardingEmail: "safeguarding@childvoice.example",
  socials: {
    facebook: "https://www.facebook.com/",
    linkedin: "https://www.linkedin.com/",
    youtube: "https://www.youtube.com/",
    instagram: "https://www.instagram.com/",
  },
  storyTitle: "Built around the voices of children",
  storyBody:
    "ChildVoice Bangladesh is a demonstration organisation profile created to show how a child rights nonprofit can communicate its work with clarity and care. Our approach brings children, families, educators and communities into the same conversation—because lasting change is built together. Replace this editable introduction with your verified organisational history before publishing.",
  mission:
    "To uphold every child’s right to safety, education, health and participation by strengthening families, supporting communities and enabling young people to lead meaningful change.",
  vision:
    "A Bangladesh where every child grows up safe, heard and respected, with equal opportunity to learn, thrive and shape their own future.",
  values: [
    { title: "Child first", description: "The best interests, safety and dignity of the child guide every decision." },
    { title: "Meaningful participation", description: "Children help shape the programmes and decisions that affect their lives." },
    { title: "Equity & inclusion", description: "We actively remove barriers linked to gender, disability, poverty and location." },
    { title: "Do no harm", description: "We assess risk, protect privacy and act on safeguarding concerns without delay." },
    { title: "Local partnership", description: "Sustainable solutions are built with communities, not simply delivered to them." },
    { title: "Accountability", description: "We listen, learn and make our decisions open to appropriate scrutiny." },
  ],
  impact: [
    { id: "children", label: "Children reached", value: 12500, suffix: "+", note: "Editable demonstration value" },
    { id: "campaigns", label: "Rights campaigns", value: 48, suffix: "", note: "Editable demonstration value" },
    { id: "communities", label: "Communities engaged", value: 86, suffix: "", note: "Editable demonstration value" },
    { id: "volunteers", label: "Active volunteers", value: 320, suffix: "+", note: "Editable demonstration value" },
    { id: "projects", label: "Completed projects", value: 27, suffix: "", note: "Editable demonstration value" },
  ],
  donationInfo:
    "Online payments are not connected in this demonstration. Submit a donation enquiry and the team can follow up with verified giving options.",
  heroTitleLine1: "Protecting childhood.",
  heroTitleLine2: "Amplifying every voice.",
  heroDescription: "We work to protect children’s rights, strengthen safe learning and help young people shape a more inclusive future—with families and communities beside them.",
  heroImage: "https://images.pexels.com/photos/20556421/pexels-photo-20556421.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1100&w=1900",
  heroImageAlt: "Children smiling and learning together at school",
  ctaTitle: "A safer, fairer childhood begins with what we choose to do next.",
  ctaText: "Add your voice, share your skills or start a conversation about partnership. Together, we can make children’s rights part of everyday life.",
  seoTitle: "ChildVoice Bangladesh | Every child. Every right.",
  seoDescription:
    "A child rights, protection, education and youth empowerment organisation platform for Bangladesh.",
};

const paragraphs = (items: string[]) => items.map((item) => `<p>${item}</p>`).join("");

export const pagesSeed: PageRecord[] = [
  {
    ...base("page_privacy"),
    title: "Privacy Policy",
    slug: "privacy-policy",
    excerpt: "How we collect, use, protect and delete personal information.",
    status: "published",
    seoTitle: "Privacy Policy | ChildVoice Bangladesh",
    seoDescription: "Privacy and data protection commitments for children, families and website visitors.",
    body: `<p><strong>Demonstration policy:</strong> this editable template must be reviewed by qualified counsel and adapted to your actual data practices before launch.</p><h2>Our commitment</h2><p>We collect only the information needed for a clear, lawful purpose. Children’s information receives enhanced protection. We never sell personal data or publish beneficiary records.</p><h2>Information we collect</h2><p>Volunteer and contact forms collect the details you choose to submit, such as name, contact information, availability and your message. Newsletter signup stores an email address. Administrative activity is logged for accountability.</p><h2>Children’s data and images</h2><p>Do not submit identifying information about a child through public forms. Names, precise locations, school details, case information and images of children require an appropriate lawful basis, informed consent and a documented safeguarding review. Where possible, we use anonymised or composite examples.</p><h2>Storage and access</h2><p>This demonstration stores content and form submissions in your browser’s IndexedDB database. Access to administrative records is restricted by role. A production deployment should use encrypted transport, secure server-side storage, retention controls, backups and audited authentication.</p><h2>Retention and your choices</h2><p>Information should be kept only as long as necessary, then securely deleted. You may request access, correction or deletion by contacting the organisation using the published contact details. Safeguarding records may require restricted retention under applicable policy and law.</p><h2>Concern about a child</h2><p>If a child is in immediate danger, contact local emergency services or the relevant national child helpline. Do not use this website as an emergency response service.</p>`,
  },
  {
    ...base("page_safeguarding"),
    title: "Child Safeguarding Policy",
    slug: "child-safeguarding-policy",
    excerpt: "Our commitments to prevention, safe reporting, response and accountability.",
    status: "published",
    seoTitle: "Child Safeguarding Policy | ChildVoice Bangladesh",
    seoDescription: "Child safeguarding commitments, reporting routes and safe conduct expectations.",
    body: `<p><strong>Demonstration policy template:</strong> adapt this document to your organisation, referral pathways and applicable Bangladesh law before adoption.</p><h2>Zero tolerance for harm</h2><p>Every child has the right to be safe from abuse, exploitation, neglect, harassment and discrimination. Safeguarding is everyone’s responsibility and applies to staff, volunteers, partners, consultants and visitors.</p><h2>Safe conduct</h2><ul><li>Treat every child with dignity and respect; never humiliate, groom, exploit or use physical punishment.</li><li>Avoid unauthorised one-to-one contact, private transport, gifts, favouritism or unmonitored digital communication.</li><li>Never request, possess or share sexualised images of a child.</li><li>Use two-adult practices, visible spaces and consent-based activities wherever possible.</li><li>Do not promise secrecy when a child shares a concern.</li></ul><h2>Reporting a concern</h2><p>Report concerns promptly to the designated Safeguarding Focal Point through the organisation’s safeguarding email. Share only what is necessary with authorised responders. If a child is in immediate danger, prioritise urgent local emergency support. A child does not need to prove harm before adults take a concern seriously.</p><h2>Response principles</h2><p>We listen without leading questions, record facts objectively, assess immediate safety, explain next steps in age-appropriate language and refer to competent services with informed consent where safe. Retaliation against a person reporting in good faith is prohibited.</p><h2>Recruitment and training</h2><p>Roles involving children require appropriate screening, references, signed codes of conduct, induction and regular safeguarding learning. Partner agreements should define equivalent standards and reporting duties.</p><h2>Images and stories</h2><p>Images and stories require informed, voluntary consent appropriate to age and capacity. Consent can be withdrawn. We avoid full names, exact addresses and details that increase risk. Never let a story or photograph expose a child to stigma or harm.</p><h2>Confidential reporting form notice</h2><p>The public contact form is not an emergency channel. For a sensitive disclosure, request a confidential conversation without including case details in the form.</p>`,
  },
  {
    ...base("page_ethics"),
    title: "Ethical Storytelling & Image Consent",
    slug: "ethical-storytelling",
    excerpt: "Practical standards for dignified, consent-based communications about children.",
    status: "published",
    seoTitle: "Ethical Storytelling | ChildVoice Bangladesh",
    seoDescription: "Standards for safe and dignified use of children’s images and stories.",
    body: paragraphs([
      "Children and caregivers must understand why a story or image is being collected, where it will appear, how long it will be used and how to withdraw consent.",
      "Participation in communications is always optional and never affects access to services. We use pseudonyms and remove identifying details when disclosure could create risk.",
      "We choose images that show agency, relationships and everyday dignity—not pity, distress or stereotypes. Communication staff complete a safeguarding review before publication.",
    ]),
  },
];

export const focusSeed: FocusRecord[] = [
  ["Child Rights & Protection", "shield", "Safe systems around every child", "Strengthening prevention, reporting and referral so children can live free from violence, abuse and exploitation.", ["Child-friendly reporting", "Positive parenting", "Community protection networks"]],
  ["Child Education", "book-open", "Learning that includes everyone", "Supporting equitable access, foundational learning and safe, engaging education for children facing disadvantage.", ["Learning circles", "Teacher development", "Back-to-school support"]],
  ["Child Marriage Prevention", "heart-handshake", "More time to learn, choose and grow", "Working with adolescents, families and community leaders to delay marriage and expand safe choices for girls.", ["Adolescent clubs", "Family dialogue", "Referral linkages"]],
  ["Mental Health & Wellbeing", "brain", "Every feeling deserves support", "Promoting emotional literacy, trusted adult support and appropriate referral for children and young people.", ["Peer wellbeing circles", "Psychological first aid", "Caregiver guidance"]],
  ["Youth Empowerment", "sparkles", "Young people leading change", "Building leadership, life skills and practical pathways for youth to contribute to their communities.", ["Youth facilitators", "Civic projects", "Skills mentorship"]],
  ["Child Labour Prevention", "hand-heart", "Childhood before work", "Addressing the drivers of hazardous and exploitative work while supporting learning and family resilience.", ["Risk identification", "Education re-entry", "Employer dialogue"]],
  ["Digital Safety", "smartphone", "Confident and safe online", "Helping children and caregivers navigate privacy, cyberbullying, manipulation and healthy digital habits.", ["Digital safety sessions", "Parent guides", "Youth peer educators"]],
  ["Health & Nutrition", "apple", "Strong foundations for growing well", "Connecting practical nutrition, hygiene and health-seeking knowledge with local service referral.", ["Nutrition learning", "Growth awareness", "WASH promotion"]],
  ["Climate Action", "leaf", "A liveable future shaped by youth", "Supporting climate awareness, child-centred preparedness and youth-led local environmental action.", ["School eco-clubs", "Preparedness learning", "Community green action"]],
].map(([title, icon, summary, description, actions], index) => ({
  ...base(`focus_${index + 1}`),
  title: String(title),
  slug: String(title).toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/-$/, ""),
  summary: String(summary),
  description: String(description),
  icon: String(icon),
  color: ["green", "amber", "coral", "blue"][index % 4],
  actions: actions as string[],
  order: index + 1,
  status: "published",
}));

export const projectsSeed: ProjectRecord[] = [
  {
    ...base("project_learning"), title: "Safe Learning Circles", slug: "safe-learning-circles",
    summary: "Neighbourhood learning spaces where children rebuild confidence, foundational skills and trusted peer connections.",
    description: "A demonstration education project design combining after-school academic support with child protection and play.",
    body: paragraphs(["Facilitators use small-group reading, numeracy and creative activities adapted to each learner. Sessions include a predictable safeguarding check-in and clear referral route.", "Parents and teachers join regular learning conversations so support continues beyond the circle. Participation records are restricted to authorised programme staff and never published."]),
    image: photos.learning, imageAlt: "Children learning together around wooden classroom benches", location: "Dhaka & Gazipur (demo locations)", beneficiaries: "Children aged 8–14 and their caregivers", target: "24 learning circles · illustrative target", status: "Ongoing", focus: "Child Education", period: "January 2025 – December 2026", goals: ["Improve foundational reading and numeracy confidence", "Create safe and inclusive peer-learning spaces", "Strengthen caregiver engagement in learning"], outcomes: ["Demo outcome area: attendance and retention", "Demo outcome area: learner confidence", "Demo outcome area: caregiver participation"], featured: true,
  },
  {
    ...base("project_adolescent"), title: "Her Future, Her Voice", slug: "her-future-her-voice",
    summary: "Adolescent-led clubs combining life skills, mentorship and family dialogue to prevent child marriage.",
    description: "An illustrative project model for expanding adolescent girls’ choices and community support.",
    body: paragraphs(["Adolescent facilitators lead structured conversations on rights, consent, negotiation, education pathways and available services. Separate caregiver sessions create room for concerns without blame.", "The model avoids public disclosure of individual cases. Referrals are made through trained staff using locally verified service directories."]),
    image: photos.girls, imageAlt: "Three smiling girls standing together outdoors", location: "Cumilla & Noakhali (demo locations)", beneficiaries: "Adolescent girls, boys, parents and community leaders", target: "40 adolescent clubs · illustrative target", status: "Ongoing", focus: "Child Marriage Prevention", period: "July 2025 – June 2027", goals: ["Increase knowledge of rights and referral options", "Strengthen adolescent agency and peer support", "Support families to keep girls in education"], outcomes: ["Illustrative monitoring: club participation", "Illustrative monitoring: caregiver dialogue", "Illustrative monitoring: completed referrals"], featured: true,
  },
  {
    ...base("project_digital"), title: "Click Safe Bangladesh", slug: "click-safe-bangladesh",
    summary: "Practical digital safety learning for adolescents, teachers and parents—without fear or blame.",
    description: "A demonstration curriculum addressing privacy, cyberbullying, scams, coercion and help-seeking.",
    body: paragraphs(["Scenario-based sessions help young people practise decisions about passwords, friend requests, image sharing and suspicious messages. The curriculum emphasises that a child is never to blame for abuse.", "Teachers receive a simple response protocol and caregivers learn how to listen before setting boundaries together."]),
    image: photos.workshop, imageAlt: "Young people taking part in a guided photography activity", location: "Chattogram & Sylhet (demo locations)", beneficiaries: "Adolescents aged 13–18, teachers and caregivers", target: "60 school sessions · illustrative target", status: "Upcoming", focus: "Digital Safety", period: "September 2026 – August 2027", goals: ["Build practical online safety habits", "Increase confidence to seek help", "Improve adult responses to digital harm"], outcomes: ["Planned baseline and endline learning checks", "Anonymous participant feedback", "Safeguarding review of curriculum"], featured: true,
  },
  {
    ...base("project_wellbeing"), title: "Mindful Youth", slug: "mindful-youth",
    summary: "Peer wellbeing circles and trusted-adult training that make it easier to talk and seek support.",
    description: "An illustrative, non-clinical wellbeing programme with clear boundaries and referral procedures.",
    body: paragraphs(["Trained facilitators guide age-appropriate activities on emotions, stress, friendship and support networks. Peer circles are not therapy and facilitators do not diagnose.", "A supervised referral protocol connects participants to qualified services when additional care is needed."]),
    image: photos.friends, imageAlt: "Three children sharing a joyful embrace outdoors", location: "Rajshahi (demo location)", beneficiaries: "Adolescents, youth and school staff", target: "18 peer circles · illustrative target", status: "Completed", focus: "Mental Health & Wellbeing", period: "January – December 2025", goals: ["Normalise help-seeking", "Strengthen supportive peer relationships", "Equip adults to respond safely"], outcomes: ["Demo completion report required", "Anonymous learning reflections", "Referral protocol review"], featured: false,
  },
  {
    ...base("project_green"), title: "Green Guardians", slug: "green-guardians",
    summary: "Youth-led school eco-clubs turning climate learning into practical neighbourhood action.",
    description: "A demonstration climate action project combining preparedness, stewardship and youth leadership.",
    body: paragraphs(["Student teams identify a local environmental concern, map risks and design a small achievable response. Adult mentors support safety, accessibility and partnership.", "Activities may include native planting, waste reduction or preparedness campaigns; they never place children in hazardous cleanup or disaster response."]),
    image: photos.climate, imageAlt: "Volunteers taking part in an organised community clean-up", location: "Khulna & Barishal (demo locations)", beneficiaries: "School-age children and youth volunteers", target: "30 eco-clubs · illustrative target", status: "Ongoing", focus: "Climate Action", period: "March 2026 – February 2027", goals: ["Increase practical climate literacy", "Support safe youth-led action", "Strengthen school-community collaboration"], outcomes: ["Club action plans", "Safeguarding risk assessments", "Participant-led reflections"], featured: false,
  },
  {
    ...base("project_nutrition"), title: "Nourish & Thrive", slug: "nourish-and-thrive",
    summary: "Family learning on nutrition, hygiene and local health services for stronger early childhood foundations.",
    description: "An illustrative community health education model; not a substitute for clinical diagnosis or treatment.",
    body: paragraphs(["Interactive caregiver sessions use locally available foods and practical demonstrations. Facilitators share clear guidance on when to seek qualified health support.", "Community volunteers are trained not to collect or share children’s health information outside authorised referral channels."]),
    image: photos.nutrition, imageAlt: "A mother feeding her baby outdoors", location: "Rangpur (demo location)", beneficiaries: "Parents, caregivers and children under five", target: "500 caregiver participants · illustrative target", status: "Completed", focus: "Health & Nutrition", period: "April 2024 – March 2025", goals: ["Share practical nutrition knowledge", "Promote hygiene and timely care-seeking", "Improve awareness of local health services"], outcomes: ["Demo project completion documentation", "Caregiver feedback summary", "Referral information review"], featured: false,
  },
];

export const newsSeed: NewsRecord[] = [
  ["A child-safe approach to digital consent", "Digital Safety", "Consent is more than a tick box. Here is how facilitators can make online choices clearer, safer and age-appropriate.", photos.workshop, "Young people learning with a photography mentor", 3, true, "ChildVoice Editorial Team", ["Children need clear information about what they are agreeing to, who will see their content and how to change their mind. Consent should be revisited when the purpose or platform changes.", "Facilitators can use realistic scenarios, avoid collecting unnecessary personal details and make help-seeking visible throughout a session. A child’s decision not to participate must never affect access to support."]],
  ["Why play belongs in every learning space", "Education", "Play is not a reward after learning—it is one of the ways children explore, connect and make sense of the world.", photos.play, "Children playing together in an open green field", 8, false, "Programme Learning Desk", ["A predictable routine that includes movement, imagination and collaborative games can help children participate with confidence. Play also gives facilitators another way to notice how a child is feeling.", "Inclusive play means adapting rules and materials, not expecting every child to participate in the same way. Safety and choice remain central."]],
  ["Listening before acting: a guide for community volunteers", "Volunteering", "Five practical habits for respectful community engagement and safer referrals.", photos.community, "Children seated together during a community activity", 14, false, "Volunteer Learning Team", ["Good support begins with listening without judgement or leading questions. Volunteers should understand their role boundaries and know when to involve a trained safeguarding responder.", "Never promise confidentiality you cannot keep, investigate a disclosure yourself, or share case details in informal messaging groups."]],
  ["Designing adolescent clubs that young people want to join", "Youth Participation", "Choice, relevance and shared leadership matter more than a perfect session plan.", photos.students, "School students celebrating together outdoors", 21, false, "Youth Participation Desk", ["Adolescents should have real choices over topics, timing and ways of contributing. Shared facilitation builds ownership but requires training and adult support.", "Regular anonymous feedback helps facilitators notice who is being excluded and adapt without singling anyone out."]],
  ["A caregiver’s guide to responding to cyberbullying", "Digital Safety", "Start with calm, preserve evidence safely and avoid taking away a child’s only source of support.", photos.desk, "A learner concentrating at a classroom desk", 29, false, "ChildVoice Editorial Team", ["A calm response makes it easier for a child to keep talking. Ask what support they want, explain the next steps and avoid public confrontation.", "Save only necessary evidence, use platform reporting tools and seek specialist help if threats, coercion or sexualised images are involved. Never forward harmful images."]],
  ["Six questions for ethical photography in the field", "Safeguarding", "A practical pre-publication check for communications staff and partner organisations.", photos.joy, "Two children smiling together in a rural setting", 38, false, "Safeguarding & Communications", ["Before taking a photograph, confirm voluntary informed consent and consider whether the image could reveal a sensitive location or situation. Offer alternatives such as hands, silhouettes or activities without faces.", "Before publishing, review the caption as carefully as the image. Metadata, school uniforms and background signs can reveal more than intended."]],
  ["Climate learning through local action", "Climate Action", "How small, supervised projects can turn climate anxiety into practical agency.", photos.climate, "Community volunteers working together on an environmental activity", 47, false, "Climate Learning Team", ["Young people often learn best when global issues connect to a place they know. A short risk-mapping walk or waste audit can lead to a focused, achievable action.", "Adults remain responsible for safety. Children should never be placed in hazardous cleanup, flood response or politically unsafe advocacy."]],
  ["New facilitation toolkit: safe and inclusive group agreements", "Resources", "A downloadable starting point for building shared expectations with children and young people.", photos.classroom, "Students participating in a classroom lesson", 56, false, "Learning & Resources", ["A group agreement works best when participants create it in their own words. Include confidentiality limits, ways to pass on an activity and how to ask for help.", "Display the agreement, revisit it regularly and provide a private feedback route for anyone who does not feel safe speaking in the group."]],
].map((item, index) => {
  const [title, category, excerpt, image, imageAlt, daysAgo, featured, author, body] = item;
  return {
    ...base(`news_${index + 1}`), title: String(title), slug: String(title).toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/-$/, ""),
    excerpt: String(excerpt), body: paragraphs(body as string[]), category: String(category), image: String(image), imageAlt: String(imageAlt),
    author: String(author), status: "published", publishAt: ago(Number(daysAgo)), featured: Boolean(featured), seoTitle: `${title} | ChildVoice Bangladesh`, seoDescription: String(excerpt),
  };
});

export const storiesSeed: StoryRecord[] = [
  {
    ...base("story_1"), title: "Finding confidence in the learning circle", slug: "finding-confidence-learning-circle", person: "Illustrative participant profile · pseudonym", location: "Community learning setting", quote: "Now I know it is okay to ask a question, even if I do not know the answer yet.", summary: "An illustrative account showing how patient facilitation and peer encouragement can help a learner participate.", body: paragraphs(["This demonstration story is not a verified beneficiary case. It shows the structure communications teams can use after obtaining informed consent.", "In this scenario, a facilitator notices that a learner stops volunteering answers. Rather than putting them on the spot, the facilitator introduces paired discussion and multiple ways to contribute. Over time, the learner chooses to read a sentence to the group.", "A publishable version should include verified context, meaningful participant voice and no unnecessary identifying detail."]), image: photos.desk, imageAlt: "Illustrative photograph of a child learning at a desk", consentNote: "Illustrative stock photography and composite scenario; not a real beneficiary record.", status: "published",
  },
  {
    ...base("story_2"), title: "A parent conversation changes the plan", slug: "parent-conversation-changes-plan", person: "Illustrative caregiver profile", location: "Adolescent club community", quote: "We started by listening to what our daughter hoped for, instead of only discussing our worries.", summary: "A composite scenario about family dialogue, education and delaying decisions that limit a child’s choices.", body: paragraphs(["This is an illustrative, non-verified story template. No real family is described.", "A caregiver session creates space to discuss fears about safety and social pressure alongside a girl’s own aspirations. With accurate referral information and continued dialogue, the family explores options that support education.", "Ethical publication requires consent from relevant participants and a safeguarding assessment. Outcomes should never be exaggerated or attributed to one conversation alone."]), image: photos.girls, imageAlt: "Illustrative photograph of three girls together outdoors", consentNote: "Illustrative stock photography and composite scenario; no identifying case information.", status: "published",
  },
  {
    ...base("story_3"), title: "Young facilitators make digital safety practical", slug: "young-facilitators-digital-safety", person: "Illustrative youth volunteer profile", location: "School workshop setting", quote: "The best part was practising what to say when something online does not feel right.", summary: "An illustrative youth leadership story about peer learning and safer help-seeking.", body: paragraphs(["This demonstration scenario shows how youth volunteers can contribute within clear role boundaries and adult supervision.", "A young facilitator turns a list of online risks into short role-play activities. Participants practise blocking, reporting and asking a trusted adult for help without sharing real disclosures in front of the group.", "Any real account should recognise the support team, avoid publishing school identifiers without permission and protect participants who share concerns."]), image: photos.workshop, imageAlt: "Illustrative photograph of young people learning outdoors with a mentor", consentNote: "Illustrative stock photography and composite scenario; not a real beneficiary record.", status: "published",
  },
];

export const eventsSeed: EventRecord[] = [
  { ...base("event_1"), title: "Child Safeguarding Orientation for Volunteers", slug: "child-safeguarding-orientation", summary: "An interactive introduction to safe conduct, boundaries and reporting responsibilities.", description: "For new and prospective volunteers. Includes scenario practice, code of conduct review and a confidential question route. Participation does not replace role-specific screening.", startAt: ahead(12), endAt: ahead(12, 13), location: "Dhaka", venue: "Community training venue · details shared after confirmation", type: "Training", image: photos.community, imageAlt: "Community learning session with participants seated together", status: "published", registrationOpen: true, capacity: 30 },
  { ...base("event_2"), title: "Parents’ Digital Safety Circle", slug: "parents-digital-safety-circle", summary: "Practical, non-judgemental guidance on privacy, cyberbullying and family agreements.", description: "Caregivers will practise calm responses, privacy checks and shared family rules. Please do not bring or disclose a child’s case details in the group.", startAt: ahead(25, 15), endAt: ahead(25, 17), location: "Online", venue: "Secure meeting link shared with confirmed participants", type: "Workshop", image: photos.workshop, imageAlt: "Mentor guiding young people during a practical activity", status: "published", registrationOpen: true, capacity: 45 },
  { ...base("event_3"), title: "Youth Climate Action Lab", slug: "youth-climate-action-lab", summary: "Turn a local environmental concern into a safe, achievable youth-led action plan.", description: "A full-day design lab for youth facilitators and adult mentors. Teams leave with a draft action plan, risk checklist and simple learning measures.", startAt: ahead(42, 9), endAt: ahead(42, 16), location: "Chattogram", venue: "Venue to be confirmed", type: "Youth Lab", image: photos.climate, imageAlt: "Volunteers collaborating on a community environmental activity", status: "published", registrationOpen: true, capacity: 40 },
  { ...base("event_4"), title: "Teachers’ Wellbeing & Referral Workshop", slug: "teachers-wellbeing-referral-workshop", summary: "Role boundaries, supportive listening and referral practice for school staff.", description: "This non-clinical session helps teachers recognise concerns, respond without judgement and use a verified referral pathway. It does not train participants to diagnose or provide therapy.", startAt: ahead(60, 10), endAt: ahead(60, 14), location: "Rajshahi", venue: "Venue to be confirmed", type: "Training", image: photos.teacher, imageAlt: "Teacher guiding an interactive classroom lesson", status: "published", registrationOpen: false, capacity: 35 },
  { ...base("event_5"), title: "Community Learning Circle Showcase", slug: "community-learning-circle-showcase", summary: "A past demonstration activity focused on learner-led creative expression.", description: "This past-event record demonstrates how teams can document activities without publishing children’s names, school identifiers or personal records.", startAt: ago(18), endAt: ago(18), location: "Gazipur", venue: "Community learning venue", type: "Community Activity", image: photos.learning, imageAlt: "Children participating together in a learning space", status: "published", registrationOpen: false, capacity: 60 },
  { ...base("event_6"), title: "Ethical Storytelling Practice Session", slug: "ethical-storytelling-practice-session", summary: "A past communications workshop on consent, dignity and safe publication.", description: "Participants reviewed example captions and photographs, identified risks and practised explaining consent in accessible language.", startAt: ago(42), endAt: ago(42), location: "Dhaka", venue: "Training room", type: "Workshop", image: photos.joy, imageAlt: "Children smiling together in an illustrative stock photograph", status: "published", registrationOpen: false, capacity: 24 },
];

export const beneficiariesSeed: BeneficiaryRecord[] = [
  { ...base("beneficiary_1"), title: "Children", ageRange: "0–18 years", description: "Age-appropriate, inclusive support centred on safety, development, learning and participation.", support: ["Early childhood development", "Learning and play", "Protection and participation"], icon: "smile", order: 1, status: "published" },
  { ...base("beneficiary_2"), title: "Adolescents", ageRange: "10–19 years", description: "Safe spaces to build agency, life skills, wellbeing and informed choices during a critical life stage.", support: ["Adolescent clubs", "Peer support", "Rights and life skills"], icon: "users", order: 2, status: "published" },
  { ...base("beneficiary_3"), title: "Youth", ageRange: "18–35 years", description: "Volunteer and leadership pathways that connect purpose with practical community action.", support: ["Facilitation skills", "Mentorship", "Youth-led projects"], icon: "sparkles", order: 3, status: "published" },
  { ...base("beneficiary_4"), title: "Parents & Families", ageRange: "Caregivers and family members", description: "Respectful learning and dialogue that strengthens care, protection and support at home.", support: ["Positive parenting", "Digital safety", "Service information"], icon: "home", order: 4, status: "published" },
  { ...base("beneficiary_5"), title: "Teachers", ageRange: "Educators and school staff", description: "Practical tools for inclusive classrooms, safe responses and learner wellbeing.", support: ["Teacher learning", "Safeguarding practice", "Referral guidance"], icon: "book-open", order: 5, status: "published" },
  { ...base("beneficiary_6"), title: "Vulnerable Communities", ageRange: "Community-wide", description: "Locally shaped action with communities facing exclusion, poverty, climate risk or limited services.", support: ["Community networks", "Inclusive access", "Local partnerships"], icon: "hand-heart", order: 6, status: "published" },
];

export const resourcesSeed: ResourceRecord[] = [
  { ...base("resource_1"), title: "Child Safeguarding Policy — Template", slug: "child-safeguarding-policy-template", type: "Policy", description: "An editable policy framework covering conduct, reporting, response, recruitment and safe communications.", publishedAt: ago(5), fileName: "child-safeguarding-policy-template.pdf", content: "CHILD SAFEGUARDING POLICY — DEMONSTRATION TEMPLATE\n\n1. Commitment\nEvery child has the right to safety, dignity and protection from abuse, exploitation, neglect and discrimination.\n\n2. Expected conduct\nUse visible, accountable practices. Never humiliate, exploit, groom or physically punish a child. Avoid unauthorised private or digital contact.\n\n3. Reporting\nReport concerns promptly to the designated safeguarding focal point. Do not investigate yourself or promise absolute secrecy. Immediate danger requires urgent local emergency support.\n\n4. Response\nListen calmly, record facts, assess immediate safety and refer through authorised pathways. Share information only on a need-to-know basis.\n\n5. Safer recruitment\nUse role-appropriate screening, references, induction, a signed code of conduct and continuing learning.\n\nThis demonstration template requires legal and contextual review before adoption.", status: "published" },
  { ...base("resource_2"), title: "Ethical Images & Consent Checklist", slug: "ethical-images-consent-checklist", type: "Toolkit", description: "A two-stage field and publication checklist for dignified, consent-based storytelling.", publishedAt: ago(11), fileName: "ethical-images-consent-checklist.pdf", content: "ETHICAL IMAGES & CONSENT CHECKLIST\n\nBEFORE COLLECTION\n• Explain purpose, platforms, duration and withdrawal options.\n• Obtain informed, voluntary consent appropriate to age and capacity.\n• Offer a no-image option without affecting services.\n• Assess whether location, clothing or background details create risk.\n\nBEFORE PUBLICATION\n• Reconfirm that consent covers this use.\n• Remove identifying metadata and unnecessary personal details.\n• Use dignified captions that centre agency rather than pity.\n• Complete a safeguarding review for sensitive contexts.\n\nNever publish a beneficiary record as a communications story.", status: "published" },
  { ...base("resource_3"), title: "Volunteer Orientation Toolkit", slug: "volunteer-orientation-toolkit", type: "Toolkit", description: "A practical agenda and discussion prompts for safe, inclusive volunteer induction.", publishedAt: ago(20), fileName: "volunteer-orientation-toolkit.pdf", content: "VOLUNTEER ORIENTATION TOOLKIT\n\nWELCOME AND PURPOSE\nIntroduce organisational values, volunteer role boundaries and available supervision.\n\nSAFEGUARDING PRACTICE\nDiscuss safe conduct, two-adult practices, digital boundaries, gifts, transport and reporting. Use scenarios rather than asking for personal disclosures.\n\nINCLUSION\nIdentify physical, language, sensory and social barriers. Agree how volunteers will ask about and respond to access needs.\n\nFEEDBACK AND SUPPORT\nExplain check-ins, confidential concerns, incident reporting and how volunteers can end their role safely.\n\nClose with signed role expectations and a named supervisor.", status: "published" },
  { ...base("resource_4"), title: "Adolescent Digital Safety Discussion Guide", slug: "adolescent-digital-safety-discussion-guide", type: "Research", description: "Scenario-based facilitation notes for privacy, coercion, cyberbullying and help-seeking.", publishedAt: ago(32), fileName: "adolescent-digital-safety-discussion-guide.pdf", content: "ADOLESCENT DIGITAL SAFETY DISCUSSION GUIDE\n\nFACILITATION PRINCIPLES\nDo not ask participants to disclose personal experiences publicly. Emphasise that responsibility for abuse lies with the person causing harm.\n\nSCENARIO: UNKNOWN CONTACT\nDiscuss warning signs, blocking, preserving necessary evidence and seeking adult support. Never ask participants to contact the person during the session.\n\nSCENARIO: IMAGE PRESSURE\nReinforce the right to say no. If an image is shared, do not forward it. Seek specialist safeguarding support.\n\nSCENARIO: CYBERBULLYING\nExplore bystander choices, platform reporting and the risks of public retaliation.\n\nClose every session with visible, locally verified help routes.", status: "published" },
  { ...base("resource_5"), title: "Annual Report Structure — 2026 Template", slug: "annual-report-structure-2026-template", type: "Annual Report", description: "A transparent reporting structure with sections for finance, safeguarding, learning and verified results.", publishedAt: ago(48), fileName: "annual-report-structure-2026-template.pdf", content: "ANNUAL REPORT STRUCTURE — 2026 DEMONSTRATION TEMPLATE\n\n1. Message from leadership\n2. Mission, governance and operating context\n3. Programme objectives and verified outputs\n4. Outcomes, methods, limitations and disaggregation\n5. Safeguarding and accountability summary\n6. Financial statements and funding sources\n7. Partnerships and appreciation\n8. Priorities for the coming year\n\nDo not report estimated figures as verified achievements. Explain methodology, reporting period, data limitations and independent assurance where applicable.", status: "published" },
  { ...base("resource_6"), title: "Community Referral Pathway Template", slug: "community-referral-pathway-template", type: "Policy", description: "A controlled-document template for mapping verified local services and escalation routes.", publishedAt: ago(65), fileName: "community-referral-pathway-template.pdf", content: "COMMUNITY REFERRAL PATHWAY — CONTROLLED TEMPLATE\n\nDocument owner, verification date and next review date must be completed before use.\n\nSERVICE MAPPING\nRecord verified emergency, health, psychosocial, education, legal and protection services. Restrict sensitive contact details to authorised staff.\n\nREFERRAL STEPS\nAssess immediate safety; explain options; seek informed consent where safe; contact the appropriate service; record only necessary facts; agree safe follow-up.\n\nQUALITY CHECK\nTest contact details regularly. Remove outdated entries. Never post confidential pathways or individual case records on public channels.", status: "published" },
];

export const teamSeed: TeamRecord[] = [
  ["Ayesha Rahman", "Executive Director · demo profile", "Provides organisational leadership, governance liaison and strategic direction. Replace this fictional demonstration profile with verified team information.", "AR"],
  ["Tanvir Hasan", "Head of Programmes · demo profile", "Coordinates programme quality, partnerships and learning across education, protection and youth participation.", "TH"],
  ["Nusrat Jahan", "Safeguarding Lead · demo profile", "Maintains safeguarding systems, learning and confidential response coordination. Public contact routes should protect case information.", "NJ"],
  ["Samiul Karim", "Youth Participation Coordinator · demo profile", "Supports youth facilitators, volunteer learning and safe youth-led community action.", "SK"],
  ["Farhana Chowdhury", "Education Specialist · demo profile", "Develops inclusive learning approaches and supports facilitator and teacher professional development.", "FC"],
  ["Rafiqul Islam", "Finance & Operations Manager · demo profile", "Supports responsible operations, procurement, financial controls and organisational compliance.", "RI"],
].map(([name, role, bio, initials], index) => ({ ...base(`team_${index + 1}`), name, role, bio, image: "", imageAlt: `Illustrative initials avatar for ${name}`, email: "", order: index + 1, status: "published", initials } as TeamRecord & { initials: string }));

export const partnersSeed: PartnerRecord[] = [
  ["Education Partner", "Education & learning", "Placeholder for a verified education collaboration. Add an approved logo, agreement context and website."],
  ["Community Partner", "Community development", "Placeholder for a verified local community organisation. No existing partnership is claimed."],
  ["Health Partner", "Health & nutrition", "Placeholder for a verified health or nutrition collaborator with an approved public profile."],
  ["Technology Partner", "Digital safety", "Placeholder for a verified digital safety or technology supporter."],
  ["Institutional Supporter", "Institutional support", "Placeholder for a confirmed supporter. Replace only after receiving logo and name permission."],
  ["Youth Network", "Youth participation", "Placeholder for a verified youth network or adolescent-led collaboration."],
].map(([name, category, description], index) => ({ ...base(`partner_${index + 1}`), name, category, description, logo: "", website: "", order: index + 1, status: "published" }));

const mediaItems: [string, string, string][] = [
  ["Children learning together", photos.learning, "Children seated together in a rustic learning space"],
  ["Classroom participation", photos.classroom, "Schoolgirls participating in a classroom lesson"],
  ["Joyful learning", photos.hero, "Smiling children learning together at school"],
  ["Youth practical workshop", photos.workshop, "Young people learning photography with a mentor"],
  ["Community environmental action", photos.climate, "Volunteers taking part in an organised clean-up"],
  ["Friendship and belonging", photos.friends, "Three children embracing outdoors"],
  ["Play and movement", photos.play, "Children playing together in a field"],
  ["Family nutrition", photos.nutrition, "Mother feeding her baby outdoors"],
];
export const mediaSeed: MediaRecord[] = mediaItems.map(([name, url, alt], index) => ({ ...base(`media_${index + 1}`), name, url, type: "image/jpeg", size: 0, alt, folder: index < 3 ? "Education" : index < 6 ? "Community" : "Programmes", credit: "Pexels stock photography · see source image metadata" }));

export const galleriesSeed: GalleryRecord[] = [
  { ...base("gallery_1"), title: "Learning & Participation", slug: "learning-participation", description: "Illustrative stock album showing education and participatory activities. Replace with consented organisational photography.", cover: photos.classroom, images: [{ url: photos.classroom, alt: "Students listening in class", caption: "Classroom participation · stock photograph" }, { url: photos.learning, alt: "Children learning together", caption: "Shared learning · stock photograph" }, { url: photos.workshop, alt: "Practical mentor-led session", caption: "Learning by doing · stock photograph" }], status: "published" },
  { ...base("gallery_2"), title: "Community & Climate Action", slug: "community-climate-action", description: "Illustrative album for community-led environmental activity. No real project documentation is claimed.", cover: photos.climate, images: [{ url: photos.climate, alt: "Community clean-up volunteers", caption: "Collective action · stock photograph" }, { url: photos.play, alt: "Children playing in a green field", caption: "Space to thrive · stock photograph" }, { url: photos.students, alt: "Students celebrating outdoors", caption: "Youth energy · stock photograph" }], status: "published" },
];

export const seedCollections = {
  pages: pagesSeed,
  news: newsSeed,
  projects: projectsSeed,
  events: eventsSeed,
  stories: storiesSeed,
  focus: focusSeed,
  team: teamSeed,
  partners: partnersSeed,
  beneficiaries: beneficiariesSeed,
  resources: resourcesSeed,
  media: mediaSeed,
  galleries: galleriesSeed,
};
