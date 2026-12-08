import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  Check,
  ChevronDown,
  Clock,
  HandCoins,
  HandHeart,
  Mail,
  MapPin,
  Phone,
  ShieldCheck,
  Users,
} from "lucide-react";
import { useState, type FormEvent } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { Field, FormAlert, inputClass, textareaClass } from "../components/forms";
import { Seo } from "../components/PublicLayout";
import { Button, ButtonLink, CheckItem, Container, PageHero, Reveal, SectionHeading } from "../components/ui";
import { usePublicCms as useCms } from "../context/CmsContext";
import { photos } from "../data/seed";
import { isEmail } from "../lib/utils";

const interestOptions = [
  "Education facilitation",
  "Youth & adolescent clubs",
  "Digital safety",
  "Events & logistics",
  "Communications",
  "Research & learning",
  "Climate action",
  "Administration",
];

export function VolunteerPage() {
  const { submitVolunteer, settings } = useCms();
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    age: "",
    location: "",
    availability: "",
    experience: "",
    motivation: "",
  });
  const [interests, setInterests] = useState<string[]>([]);
  const [consent, setConsent] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [state, setState] = useState<"idle" | "loading" | "success" | "error">("idle");
  const update = (key: keyof typeof form, value: string) => {
    setForm((previous) => ({ ...previous, [key]: value }));
    setErrors((previous) => ({ ...previous, [key]: "" }));
  };
  const submit = async (event: FormEvent) => {
    event.preventDefault();
    const next: Record<string, string> = {};
    if (form.name.trim().length < 2) next.name = "Enter your full name.";
    if (!isEmail(form.email)) next.email = "Enter a valid email address.";
    if (form.phone.replace(/\D/g, "").length < 8)
      next.phone = "Enter a valid phone number, including area code.";
    if (Number(form.age) < 18 || Number(form.age) > 100)
      next.age = "Independent volunteer registration is for adults aged 18 or over.";
    if (form.location.trim().length < 2) next.location = "Enter your district or city.";
    if (!interests.length) next.interests = "Choose at least one area of interest.";
    if (!form.availability) next.availability = "Select your general availability.";
    if (form.motivation.trim().length < 30)
      next.motivation = "Tell us a little more (at least 30 characters).";
    if (!consent) next.consent = "Consent is required to process your application.";
    setErrors(next);
    if (Object.keys(next).length) {
      requestAnimationFrame(() => document.querySelector<HTMLElement>('form [aria-invalid="true"]')?.focus());
      return;
    }
    setState("loading");
    try {
      await submitVolunteer({
        name: form.name.trim(),
        email: form.email.trim().toLowerCase(),
        phone: form.phone.trim(),
        age: Number(form.age),
        location: form.location.trim(),
        interests,
        availability: form.availability,
        experience: form.experience.trim(),
        motivation: form.motivation.trim(),
        consent,
      });
      setState("success");
      window.scrollTo({ top: 300, behavior: "smooth" });
    } catch {
      setState("error");
    }
  };
  return (
    <>
      <Seo
        title="Volunteer Registration"
        description="Apply for a screened, supervised adult volunteer opportunity with ChildVoice Bangladesh."
      />
      <PageHero
        eyebrow="Get involved"
        title="Give your time. Grow your impact."
        text="Tell us about your interests and availability. Applications are stored privately and reviewed only by authorised administrators."
        image={photos.students}
      />
      <section className="section-space-sm">
        <Container>
          <div className="grid gap-12 lg:grid-cols-[.7fr_1.3fr] lg:gap-16">
            <div>
              <SectionHeading
                eyebrow="Before you apply"
                title="A safe volunteer journey"
                text="Volunteering with children requires clear boundaries, supervision and realistic expectations. Submitting this form registers your interest; it does not confirm a role."
              />
              <ul className="mt-7 space-y-4 text-sm leading-7 text-stone-600">
                {[
                  "Application review by an authorised team member",
                  "Role discussion and reference/screening checks as appropriate",
                  "Safeguarding induction and signed code of conduct",
                  "Named supervision, feedback and ongoing learning",
                ].map((item) => (
                  <CheckItem key={item}>{item}</CheckItem>
                ))}
              </ul>
              <div className="mt-8 rounded-xl bg-amber-50 p-5 text-sm leading-7 text-amber-900">
                <strong>Under 18?</strong> Independent volunteer applications are for adults. Younger people
                can ask a parent, teacher or guardian about supervised youth activities through our events
                page.
              </div>
              <p className="mt-6 text-xs leading-6 text-stone-500">
                Never include information about a child protection case in this form. For a safeguarding
                concern, request a confidential conversation through the{" "}
                <Link className="font-bold text-brand-action" to="/child-safeguarding-policy">
                  safeguarding policy
                </Link>
                .
              </p>
            </div>
            <div>
              {state === "success" ? (
                <motion.div
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="rounded-2xl border border-emerald-200 bg-emerald-50 p-8 text-center sm:p-12"
                >
                  <span className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-brand-action text-white">
                    <Check className="h-7 w-7" />
                  </span>
                  <h2 className="mt-6 text-2xl font-semibold text-ink">Your application has been saved</h2>
                  <p className="mx-auto mt-4 max-w-md text-sm leading-7 text-emerald-900">
                    Thank you, {form.name.split(" ")[0]}. An authorised administrator can now review your
                    application in the volunteer management module. No role is confirmed until the team
                    contacts you.
                  </p>
                  <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row">
                    <ButtonLink to="/events" variant="outline">
                      Browse events
                    </ButtonLink>
                    <Button
                      onClick={() => {
                        setState("idle");
                        setForm({
                          name: "",
                          email: "",
                          phone: "",
                          age: "",
                          location: "",
                          availability: "",
                          experience: "",
                          motivation: "",
                        });
                        setInterests([]);
                        setConsent(false);
                      }}
                    >
                      Submit another application
                    </Button>
                  </div>
                </motion.div>
              ) : (
                <form
                  onSubmit={submit}
                  noValidate
                  className="public-form rounded-xl border border-stone-200 bg-white p-6 sm:p-8"
                >
                  <h2 className="text-2xl font-semibold tracking-[-0.03em] text-ink">
                    Volunteer registration
                  </h2>
                  <p className="mt-2 text-sm text-stone-500">Fields marked * are required.</p>
                  {state === "error" && (
                    <div className="mt-5">
                      <FormAlert type="error">
                        Your application could not be saved. Check your connection and browser storage
                        permissions, then try again.
                      </FormAlert>
                    </div>
                  )}
                  <div className="mt-7 grid gap-5 sm:grid-cols-2">
                    <Field label="Full name" required error={errors.name}>
                      <input
                        value={form.name}
                        onChange={(event) => update("name", event.target.value)}
                        className={`${inputClass} mt-2`}
                        autoComplete="name"
                      />
                    </Field>
                    <Field label="Email address" required error={errors.email}>
                      <input
                        type="email"
                        value={form.email}
                        onChange={(event) => update("email", event.target.value)}
                        className={`${inputClass} mt-2`}
                        autoComplete="email"
                      />
                    </Field>
                    <Field label="Phone number" required error={errors.phone}>
                      <input
                        type="tel"
                        value={form.phone}
                        onChange={(event) => update("phone", event.target.value)}
                        className={`${inputClass} mt-2`}
                        autoComplete="tel"
                        placeholder="+880…"
                      />
                    </Field>
                    <Field label="Age" required error={errors.age}>
                      <input
                        type="number"
                        min="18"
                        max="100"
                        value={form.age}
                        onChange={(event) => update("age", event.target.value)}
                        className={`${inputClass} mt-2`}
                      />
                    </Field>
                    <Field label="District / city" required error={errors.location}>
                      <input
                        value={form.location}
                        onChange={(event) => update("location", event.target.value)}
                        className={`${inputClass} mt-2`}
                        autoComplete="address-level1"
                      />
                    </Field>
                    <Field label="General availability" required error={errors.availability}>
                      <select
                        value={form.availability}
                        onChange={(event) => update("availability", event.target.value)}
                        className={`${inputClass} mt-2`}
                      >
                        <option value="">Choose availability</option>
                        <option>Weekday daytime</option>
                        <option>Weekday evenings</option>
                        <option>Weekends</option>
                        <option>Flexible / project-based</option>
                        <option>Remote only</option>
                      </select>
                    </Field>
                  </div>
                  <fieldset className="mt-6">
                    <legend className="text-sm font-semibold text-stone-700">
                      Areas of interest <span className="text-red-600">*</span>
                    </legend>
                    <div className="mt-3 grid gap-2 sm:grid-cols-2">
                      {interestOptions.map((interest) => (
                        <label
                          key={interest}
                          className={`flex cursor-pointer items-center gap-3 rounded-lg border px-3 py-3 text-sm transition-colors ${interests.includes(interest) ? "border-brand-action bg-brand-soft text-brand-action" : "border-stone-200 text-stone-600"}`}
                        >
                          <input
                            type="checkbox"
                            checked={interests.includes(interest)}
                            onChange={() => {
                              setInterests((previous) =>
                                previous.includes(interest)
                                  ? previous.filter((item) => item !== interest)
                                  : [...previous, interest],
                              );
                              setErrors((previous) => ({ ...previous, interests: "" }));
                            }}
                            className="h-4 w-4 accent-brand-action"
                          />
                          {interest}
                        </label>
                      ))}
                    </div>
                    {errors.interests && (
                      <p className="mt-2 text-xs text-red-700" role="alert">
                        {errors.interests}
                      </p>
                    )}
                  </fieldset>
                  <div className="mt-6">
                    <Field
                      label="Relevant skills or experience"
                      hint="Optional. Professional qualifications are not required for every role."
                    >
                      <textarea
                        value={form.experience}
                        onChange={(event) => update("experience", event.target.value)}
                        rows={3}
                        className={`${textareaClass} mt-2`}
                      />
                    </Field>
                  </div>
                  <div className="mt-5">
                    <Field label="Why would you like to volunteer?" required error={errors.motivation}>
                      <textarea
                        value={form.motivation}
                        onChange={(event) => update("motivation", event.target.value)}
                        rows={4}
                        className={`${textareaClass} mt-2`}
                        placeholder="Share your motivation and what you hope to contribute…"
                      />
                    </Field>
                  </div>
                  <label className="mt-6 flex cursor-pointer items-start gap-3 text-xs leading-6 text-stone-600">
                    <input
                      type="checkbox"
                      checked={consent}
                      onChange={(event) => {
                        setConsent(event.target.checked);
                        setErrors((previous) => ({ ...previous, consent: "" }));
                      }}
                      className="mt-1 h-4 w-4 shrink-0 accent-brand-action"
                    />
                    <span>
                      I consent to {settings.orgName} storing and reviewing this information for volunteer
                      recruitment. I have read the{" "}
                      <Link to="/privacy-policy" className="font-bold text-brand-action">
                        Privacy Policy
                      </Link>{" "}
                      and understand that roles involving children require screening and safeguarding
                      induction.
                    </span>
                  </label>
                  {errors.consent && (
                    <p className="mt-2 text-xs text-red-700" role="alert">
                      {errors.consent}
                    </p>
                  )}
                  <Button type="submit" disabled={state === "loading"} className="mt-7 min-h-12 w-full">
                    {state === "loading" ? "Saving application…" : "Submit volunteer application"}
                    <ArrowRight className="h-4 w-4" />
                  </Button>
                </form>
              )}
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}

export function ContactPage() {
  const { submitMessage, settings } = useCms();
  const [params] = useSearchParams();
  const initialType = params.get("type") ?? "General enquiry";
  const context = params.get("event") ?? params.get("project") ?? params.get("subject") ?? "";
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    type: initialType,
    subject: context ? `${initialType}: ${context}` : "",
    message: context ? `I would like to enquire about ${context}.` : "",
  });
  const [consent, setConsent] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [state, setState] = useState<"idle" | "loading" | "success" | "error">("idle");
  const update = (key: keyof typeof form, value: string) => {
    setForm((previous) => ({ ...previous, [key]: value }));
    setErrors((previous) => ({ ...previous, [key]: "" }));
  };
  const submit = async (event: FormEvent) => {
    event.preventDefault();
    const next: Record<string, string> = {};
    if (form.name.trim().length < 2) next.name = "Enter your name.";
    if (!isEmail(form.email)) next.email = "Enter a valid email address.";
    if (form.subject.trim().length < 3) next.subject = "Add a short subject.";
    if (form.message.trim().length < 20)
      next.message = "Please provide at least 20 characters so we can help.";
    if (!consent) next.consent = "Please consent to private message storage.";
    setErrors(next);
    if (Object.keys(next).length) {
      requestAnimationFrame(() => document.querySelector<HTMLElement>('form [aria-invalid="true"]')?.focus());
      return;
    }
    setState("loading");
    try {
      await submitMessage({
        ...form,
        name: form.name.trim(),
        email: form.email.trim().toLowerCase(),
        phone: form.phone.trim(),
        subject: form.subject.trim(),
        message: form.message.trim(),
        consent,
      });
      setState("success");
    } catch {
      setState("error");
    }
  };
  return (
    <>
      <Seo
        title="Contact Us"
        description="Contact ChildVoice Bangladesh about programmes, partnerships, events, donations and general enquiries."
      />
      <PageHero
        eyebrow="Contact us"
        title="Let’s start a useful conversation"
        text="Ask about our work, partnership opportunities, events or ways to contribute. Messages are saved privately for authorised administrators."
        image={photos.community}
      />
      <section className="section-space-sm">
        <Container>
          <div className="grid gap-12 lg:grid-cols-[.75fr_1.25fr] lg:gap-16">
            <div>
              <SectionHeading
                eyebrow="Get in touch"
                title="We’re listening"
                text="Use the form for non-urgent enquiries. These are placeholder contact details and must be replaced before launch."
              />
              <div className="mt-8 space-y-5">
                {[
                  { icon: MapPin, label: "Office", value: settings.address },
                  { icon: Mail, label: "Email", value: settings.email },
                  { icon: Phone, label: "Phone", value: settings.phone },
                  { icon: Clock, label: "Office hours", value: settings.officeHours },
                ].map((item) => (
                  <div key={item.label} className="flex gap-4">
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-brand-soft text-brand-action">
                      <item.icon className="h-5 w-5" />
                    </span>
                    <div>
                      <p className="text-xs font-bold uppercase tracking-wider text-stone-400">
                        {item.label}
                      </p>
                      <p className="mt-1 text-sm leading-6 text-stone-700">{item.value}</p>
                    </div>
                  </div>
                ))}
              </div>
              <div className="mt-9 rounded-xl border border-orange-200 bg-orange-50 p-5">
                <ShieldCheck className="h-6 w-6 text-orange-700" />
                <h3 className="mt-3 font-bold text-orange-950">Worried about a child’s safety?</h3>
                <p className="mt-2 text-sm leading-6 text-orange-900">
                  If a child is in immediate danger, contact local emergency support. Do not place names,
                  disclosures or case details in this public form. Request a confidential conversation
                  instead.
                </p>
                <Link
                  to="/child-safeguarding-policy"
                  className="mt-3 inline-block text-xs font-bold text-orange-950 underline"
                >
                  Read reporting guidance
                </Link>
              </div>
            </div>
            <div>
              {state === "success" ? (
                <div className="rounded-2xl border border-emerald-200 bg-emerald-50 p-8 sm:p-10">
                  <FormAlert type="success">
                    <strong className="block text-lg">Your message has been saved.</strong>
                    <span className="mt-1 block">
                      An authorised administrator can review it in the Contact Messages module. This demo does
                      not send email automatically.
                    </span>
                  </FormAlert>
                  <Button
                    className="mt-6"
                    onClick={() => {
                      setState("idle");
                      setForm({
                        name: "",
                        email: "",
                        phone: "",
                        type: "General enquiry",
                        subject: "",
                        message: "",
                      });
                      setConsent(false);
                    }}
                  >
                    Send another message
                  </Button>
                </div>
              ) : (
                <form
                  onSubmit={submit}
                  noValidate
                  className="public-form rounded-xl border border-stone-200 p-6 sm:p-8"
                >
                  <h2 className="text-2xl font-semibold text-ink">Send a message</h2>
                  {state === "error" && (
                    <div className="mt-5">
                      <FormAlert type="error">The message could not be saved. Please try again.</FormAlert>
                    </div>
                  )}
                  <div className="mt-6 grid gap-5 sm:grid-cols-2">
                    <Field label="Your name" required error={errors.name}>
                      <input
                        value={form.name}
                        onChange={(event) => update("name", event.target.value)}
                        className={`${inputClass} mt-2`}
                        autoComplete="name"
                      />
                    </Field>
                    <Field label="Email address" required error={errors.email}>
                      <input
                        type="email"
                        value={form.email}
                        onChange={(event) => update("email", event.target.value)}
                        className={`${inputClass} mt-2`}
                        autoComplete="email"
                      />
                    </Field>
                    <Field label="Phone (optional)">
                      <input
                        type="tel"
                        value={form.phone}
                        onChange={(event) => update("phone", event.target.value)}
                        className={`${inputClass} mt-2`}
                        autoComplete="tel"
                      />
                    </Field>
                    <Field label="Enquiry type">
                      <select
                        value={form.type}
                        onChange={(event) => update("type", event.target.value)}
                        className={`${inputClass} mt-2`}
                      >
                        {[
                          "General enquiry",
                          "Partnership",
                          "Donation",
                          "Event registration",
                          "Media enquiry",
                          "Volunteering",
                          "Safeguarding callback request",
                        ].map((item) => (
                          <option key={item}>{item}</option>
                        ))}
                      </select>
                    </Field>
                  </div>
                  <div className="mt-5">
                    <Field label="Subject" required error={errors.subject}>
                      <input
                        value={form.subject}
                        onChange={(event) => update("subject", event.target.value)}
                        className={`${inputClass} mt-2`}
                      />
                    </Field>
                  </div>
                  <div className="mt-5">
                    <Field
                      label="How can we help?"
                      required
                      error={errors.message}
                      hint="Do not include sensitive or identifying information about a child."
                    >
                      <textarea
                        value={form.message}
                        onChange={(event) => update("message", event.target.value)}
                        rows={6}
                        className={`${textareaClass} mt-2`}
                      />
                    </Field>
                  </div>
                  <label className="mt-5 flex items-start gap-3 text-xs leading-6 text-stone-600">
                    <input
                      type="checkbox"
                      checked={consent}
                      onChange={(event) => {
                        setConsent(event.target.checked);
                        setErrors((previous) => ({ ...previous, consent: "" }));
                      }}
                      className="mt-1 h-4 w-4 accent-brand-action"
                    />
                    <span>
                      I consent to the private storage and administrative review of this message in line with
                      the{" "}
                      <Link to="/privacy-policy" className="font-bold text-brand-action">
                        Privacy Policy
                      </Link>
                      .
                    </span>
                  </label>
                  {errors.consent && (
                    <p className="mt-2 text-xs text-red-700" role="alert">
                      {errors.consent}
                    </p>
                  )}
                  <Button
                    type="submit"
                    disabled={state === "loading"}
                    className="mt-6 min-h-12 w-full sm:w-auto"
                  >
                    {state === "loading" ? "Saving message…" : "Send message"}
                    <ArrowRight className="h-4 w-4" />
                  </Button>
                </form>
              )}
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}

const faqs = [
  {
    q: "Can I volunteer without previous NGO experience?",
    a: "Yes, depending on the role. We value reliability, respect and willingness to learn. Roles involving direct work with children require appropriate screening, training and supervision; some specialist roles require verified qualifications.",
  },
  {
    q: "Does submitting a volunteer form confirm my place?",
    a: "No. It registers your interest privately. An authorised team member must review the application and discuss availability, role expectations and screening before any placement is confirmed.",
  },
  {
    q: "Can my organisation propose a partnership?",
    a: "Yes. Use the partnership enquiry route and outline your organisation, proposed contribution, location and safeguarding arrangements. Any public use of names or logos requires separate approval.",
  },
  {
    q: "Can I donate through this website?",
    a: "Online payments are not connected in this demonstration. A donation enquiry saves your request privately so verified giving options can be shared. Never send card or banking credentials through the contact form.",
  },
  {
    q: "How do you protect children in volunteer activities?",
    a: "Activities should use role-appropriate screening, safeguarding induction, clear codes of conduct, supervised environments, accessible reporting routes and informed consent. Volunteers must not publish photographs or stories from activities independently.",
  },
];

export function GetInvolvedPage() {
  const { settings } = useCms();
  const [openFaq, setOpenFaq] = useState(0);
  return (
    <>
      <Seo
        title="Get Involved"
        description="Volunteer, partner, make a donation enquiry or join community activities in support of children’s rights."
      />
      <PageHero
        eyebrow="Get involved"
        title="Your solidarity can take many forms"
        text="Choose a meaningful way to contribute. We will help match your time, skills or resources to safe and genuine organisational needs."
        image={photos.climate}
      >
        <ButtonLink to="/volunteer" arrow>
          Register as a volunteer
        </ButtonLink>
      </PageHero>
      <section className="section-space-sm">
        <Container>
          <div className="grid gap-6 md:grid-cols-3">
            {[
              {
                icon: HandHeart,
                title: "Volunteer",
                text: "Contribute time and skills through a screened, supervised role.",
                to: "/volunteer",
                action: "Start an application",
              },
              {
                icon: Users,
                title: "Partner",
                text: "Build a values-aligned collaboration with clear responsibilities and safeguarding standards.",
                to: "/contact?type=Partnership",
                action: "Discuss partnership",
              },
              {
                icon: HandCoins,
                title: "Donate",
                text: "Request verified giving information through a private donation enquiry.",
                to: "/contact?type=Donation",
                action: "Make an enquiry",
              },
            ].map((item, index) => (
              <Reveal key={item.title} delay={index * 0.07}>
                <div className="flex h-full flex-col rounded-2xl border border-stone-200 p-8">
                  <item.icon className="h-8 w-8 text-brand-action" strokeWidth={1.5} />
                  <h2 className="mt-7 text-2xl font-semibold text-ink">{item.title}</h2>
                  <p className="mt-4 text-sm leading-7 text-stone-600">{item.text}</p>
                  <div className="mt-auto pt-7">
                    <ButtonLink to={item.to} variant="outline" arrow>
                      {item.action}
                    </ButtonLink>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
          <div
            id="donate"
            className="mt-16 scroll-mt-28 grid gap-8 rounded-2xl bg-navy p-8 text-white sm:p-10 lg:grid-cols-[1fr_auto] lg:items-center"
          >
            <div>
              <p className="text-xs font-extrabold uppercase tracking-[.18em] text-sky-200">
                Donation information
              </p>
              <h2 className="mt-4 text-3xl font-semibold tracking-[-0.035em]">
                Give with clarity and confidence
              </h2>
              <p className="mt-4 max-w-2xl text-sm leading-7 text-white/70">{settings.donationInfo}</p>
            </div>
            <ButtonLink to="/contact?type=Donation" variant="secondary" arrow>
              Request giving options
            </ButtonLink>
          </div>
        </Container>
      </section>
      <section className="bg-canvas section-space-sm">
        <Container>
          <div className="grid gap-12 lg:grid-cols-[.7fr_1.3fr]">
            <SectionHeading
              eyebrow="Frequently asked"
              title="Good questions are welcome"
              text="Clear expectations help make participation useful, inclusive and safe."
            />
            <div className="divide-y divide-stone-200 border-y border-stone-200">
              {faqs.map((faq, index) => (
                <div key={faq.q}>
                  <button
                    onClick={() => setOpenFaq(openFaq === index ? -1 : index)}
                    className="flex w-full items-center justify-between gap-4 py-5 text-left text-sm font-bold text-ink"
                    aria-expanded={openFaq === index}
                  >
                    {faq.q}
                    <ChevronDown
                      className={`h-4 w-4 shrink-0 text-brand-action transition-transform ${openFaq === index ? "rotate-180" : ""}`}
                    />
                  </button>
                  <AnimatePresence initial={false}>
                    {openFaq === index && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        className="overflow-hidden"
                      >
                        <p className="pb-6 pr-8 text-sm leading-7 text-stone-600">{faq.a}</p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ))}
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
