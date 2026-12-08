import {
  animate,
  AnimatePresence,
  motion,
  useInView,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import {
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  CalendarDays,
  Download,
  HandCoins,
  HandHeart,
  Heart,
  Quote,
  Users,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { EventCard, FocusCard, NewsCard, ProjectCard } from "../components/cards";
import { Seo } from "../components/PublicLayout";
import {
  Badge,
  ButtonLink,
  Container,
  DemoNotice,
  EmptyState,
  Eyebrow,
  FeatureIcon,
  ImageWithFallback,
  InlineLink,
  Reveal,
  SectionHeading,
} from "../components/ui";
import { usePublicCms as useCms } from "../context/CmsContext";
import { photos } from "../data/seed";
import { downloadResource, formatDate } from "../lib/utils";
import type { ResourceRecord } from "../types";

function Hero() {
  const { settings } = useCms();
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const imageY = useTransform(scrollYProgress, [0, 1], ["0%", "7%"]);
  const secondLine = settings.heroTitleLine2 || "Amplifying every voice.";
  const emphasis = secondLine.match(/^(.*?)(every voice\.?)$/i);
  return (
    <section ref={ref} className="home-hero" aria-labelledby="hero-heading">
      <motion.div style={reduce ? undefined : { y: imageY }} className="hero-photograph">
        <ImageWithFallback
          src={settings.heroImage || photos.hero}
          alt={settings.heroImageAlt || "Children learning together"}
          className="h-full w-full object-cover"
          eager
        />
      </motion.div>
      <div className="hero-scrim" />
      <div className="hero-composition">
        <motion.div
          className="hero-kicker"
          initial={reduce ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.4 }}
        >
          <span aria-hidden="true" />
          Child rights <i aria-hidden="true" /> Bangladesh
          <span aria-hidden="true" />
        </motion.div>
        <h1 id="hero-heading" className="hero-title">
          <motion.span
            className="hero-title-line"
            initial={reduce ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55 }}
          >
            {settings.heroTitleLine1 || "Protecting childhood."}
          </motion.span>
          <motion.span
            className="hero-title-line"
            initial={reduce ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.07 }}
          >
            {emphasis ? (
              <>
                {emphasis[1]}
                <em className="voice-emphasis">
                  {emphasis[2]}
                  <svg viewBox="0 0 276 13" preserveAspectRatio="none" aria-hidden="true">
                    <path d="M3 8.1C68 1.7 181-.5 273 5.7c-75-1.2-171 1-253 6.1L3 8.1Z" fill="currentColor" />
                  </svg>
                </em>
              </>
            ) : (
              secondLine
            )}
          </motion.span>
        </h1>
        <motion.p
          className="hero-description"
          initial={reduce ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.12 }}
        >
          {settings.heroDescription}
        </motion.p>
        <motion.div
          className="hero-actions"
          initial={reduce ? false : { opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.18 }}
        >
          <ButtonLink to="/about#story" arrow>
            Our Story
          </ButtonLink>
          <ButtonLink to="/get-involved" variant="glass">
            <Heart size={17} strokeWidth={1.8} aria-hidden="true" />
            Join Our Mission
          </ButtonLink>
        </motion.div>
      </div>
      <a href="#introduction" className="hero-discover">
        <span>Discover our work</span>
        <ArrowDown size={14} aria-hidden="true" />
      </a>
    </section>
  );
}

const storyTabs = ["Our story", "Our mission", "Our vision", "Core values"];

function Introduction() {
  const { settings } = useCms();
  const [active, setActive] = useState(0);
  const tabButtons = useRef<(HTMLButtonElement | null)[]>([]);
  return (
    <section id="introduction" className="story-introduction">
      <Container>
        <div className="story-spread">
          <figure className="story-figure">
            <div className="story-photograph">
              <ImageWithFallback
                src={photos.workshop}
                alt="Children learning photography together with a mentor in Bangladesh"
                className="h-full w-full object-cover"
              />
            </div>
            <figcaption>
              <span aria-hidden="true" />
              Safety <b>·</b> Education <b>·</b> Participation <b>·</b> Dignity
            </figcaption>
          </figure>
          <div className="story-intro-copy">
            <Eyebrow>About ChildVoice</Eyebrow>
            <h2 className="story-heading">{settings.storyTitle}</h2>
            <div className="story-tabs" role="tablist" aria-label="About ChildVoice">
              {storyTabs.map((label, index) => (
                <button
                  key={label}
                  ref={(el) => {
                    tabButtons.current[index] = el;
                  }}
                  id={`story-tab-${index}`}
                  role="tab"
                  aria-selected={active === index}
                  aria-controls={`story-panel-${index}`}
                  tabIndex={active === index ? 0 : -1}
                  onClick={() => setActive(index)}
                  onKeyDown={(event) => {
                    const next =
                      event.key === "ArrowRight"
                        ? (index + 1) % 4
                        : event.key === "ArrowLeft"
                          ? (index + 3) % 4
                          : event.key === "Home"
                            ? 0
                            : event.key === "End"
                              ? 3
                              : -1;
                    if (next >= 0) {
                      event.preventDefault();
                      setActive(next);
                      tabButtons.current[next]?.focus();
                    }
                  }}
                >
                  {label}
                </button>
              ))}
            </div>
            {[settings.storyBody, settings.mission, settings.vision, settings.values].map(
              (content, index) => (
                <div
                  key={index}
                  id={`story-panel-${index}`}
                  role="tabpanel"
                  aria-labelledby={`story-tab-${index}`}
                  hidden={active !== index}
                  className="story-panel"
                >
                  {typeof content === "string" ? (
                    <p>{content}</p>
                  ) : (
                    <dl className="story-value-list">
                      {content.map((value) => (
                        <div key={value.title}>
                          <dt>{value.title}</dt>
                          <dd>{value.description}</dd>
                        </div>
                      ))}
                    </dl>
                  )}
                </div>
              ),
            )}
            <ButtonLink to="/about" variant="text" arrow>
              Who we are
            </ButtonLink>
          </div>
        </div>
      </Container>
    </section>
  );
}

function ScrollNarrative() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const clip = useTransform(scrollYProgress, [0.25, 0.72], ["inset(100% 0% 0% 0%)", "inset(0% 0% 0% 0%)"]);
  const firstOpacity = useTransform(scrollYProgress, [0, 0.3, 0.48], [1, 1, 0]);
  const secondOpacity = useTransform(scrollYProgress, [0.43, 0.62, 1], [0, 1, 1]);
  const firstY = useTransform(scrollYProgress, [0, 0.5], [0, -40]);
  const secondY = useTransform(scrollYProgress, [0.42, 0.7], [45, 0]);
  const scale = useTransform(scrollYProgress, [0, 1], [1.08, 1]);
  if (reduce)
    return (
      <section ref={ref} className="relative bg-navy py-24 text-white">
        <Container>
          <SectionHeading
            light
            eyebrow="Why our work connects"
            title="Safety creates the space to learn. Learning opens the way to lead."
            text="Our programmes connect protection, education and participation because children’s lives are never divided into neat categories."
          />
          <div className="mt-10 grid gap-4 sm:grid-cols-2">
            <ImageWithFallback
              src={photos.classroom}
              alt="Children participating in class"
              className="h-80 w-full rounded-xl object-cover"
            />
            <ImageWithFallback
              src={photos.friends}
              alt="Children enjoying friendship"
              className="h-80 w-full rounded-xl object-cover"
            />
          </div>
        </Container>
      </section>
    );
  return (
    <section ref={ref} className="relative h-[155svh] bg-deep">
      <div className="sticky top-0 h-[85svh] overflow-hidden">
        <motion.div style={{ scale }} className="absolute inset-0">
          <ImageWithFallback
            src={photos.classroom}
            alt="Schoolgirls listening and participating in a classroom"
            className="h-full w-full object-cover"
          />
        </motion.div>
        <motion.div style={{ clipPath: clip }} className="absolute inset-0">
          <ImageWithFallback
            src={photos.friends}
            alt="Children embracing and enjoying friendship outdoors"
            className="h-full w-full object-cover"
          />
        </motion.div>
        <div className="absolute inset-0 bg-deep/55" />
        <Container className="relative flex h-full items-center">
          <div className="max-w-3xl text-white">
            <Eyebrow light>Childhood is connected</Eyebrow>
            <div className="narrative-copy-stack">
              <motion.div style={{ opacity: firstOpacity, y: firstY }}>
                <h2>When a child feels safe, learning becomes possible.</h2>
                <p>
                  Protection is not a separate service. It is the foundation for curiosity, confidence and
                  connection.
                </p>
              </motion.div>
              <motion.div style={{ opacity: secondOpacity, y: secondY }}>
                <h2>When a child is heard, a community moves forward.</h2>
                <p>
                  Participation turns young people from passive recipients into partners in lasting change.
                </p>
              </motion.div>
            </div>
          </div>
        </Container>
        <div className="absolute bottom-8 left-1/2 h-16 w-px -translate-x-1/2 bg-white/20">
          <motion.div style={{ scaleY: scrollYProgress }} className="h-full w-full origin-top bg-white" />
        </div>
      </div>
    </section>
  );
}

function ImpactNumber({ value, suffix }: { value: number; suffix: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });
  const reduce = useReducedMotion();
  const [display, setDisplay] = useState(reduce ? value : 0);
  useEffect(() => {
    if (!inView) return;
    if (reduce) {
      setDisplay(value);
      return;
    }
    const controls = animate(0, value, {
      duration: 1.4,
      ease: "easeOut",
      onUpdate: (latest) => setDisplay(Math.round(latest)),
    });
    return () => controls.stop();
  }, [inView, value, reduce]);
  return (
    <span ref={ref}>
      {display.toLocaleString()}
      {suffix}
    </span>
  );
}

function StoryCarousel() {
  const { data } = useCms();
  const stories = data.stories;
  const [active, setActive] = useState(0);
  if (!stories.length)
    return (
      <EmptyState title="Stories are being prepared" text="Published community stories will appear here." />
    );
  const story = stories[active % stories.length];
  return (
    <div>
      <DemoNotice>
        Illustrative composite stories and stock photography—not verified beneficiary case studies. Replace
        only with consented, safeguarding-reviewed accounts.
      </DemoNotice>
      <div className="story-carousel">
        <AnimatePresence mode="wait">
          <motion.article
            key={story.id}
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -25 }}
            transition={{ duration: 0.35 }}
            className="grid lg:grid-cols-2"
          >
            <div className="carousel-image">
              <ImageWithFallback
                src={story.image}
                alt={story.imageAlt}
                className="h-full w-full object-cover"
              />
            </div>
            <div className="flex flex-col justify-center p-7 sm:p-10 lg:p-12">
              <Quote className="h-9 w-9 text-warm" fill="currentColor" strokeWidth={0} />
              <blockquote className="mt-5 text-2xl font-medium leading-[1.45] tracking-[-0.025em] text-ink">
                “{story.quote}”
              </blockquote>
              <p className="mt-6 text-sm font-bold text-brand-action">{story.person}</p>
              <p className="mt-1 text-xs text-stone-500">{story.location}</p>
              <p className="mt-5 text-sm leading-7 text-stone-600">{story.summary}</p>
              <div className="mt-6">
                <InlineLink to={`/success-stories#${story.slug}`}>Read the full story</InlineLink>
              </div>
            </div>
          </motion.article>
        </AnimatePresence>
      </div>
      <div className="mt-6 flex items-center justify-between">
        <div className="flex gap-2">
          {stories.map((item, index) => (
            <button
              key={item.id}
              onClick={() => setActive(index)}
              className="inline-flex min-h-8 min-w-6 items-center justify-center"
              aria-pressed={index === active}
              aria-label={`Show story ${index + 1}`}
            >
              <span
                className={`block h-1.5 rounded-full transition-all ${index === active ? "w-6 bg-brand-action" : "w-1.5 bg-stone-300"}`}
              />
            </button>
          ))}
        </div>
        <div className="flex gap-2">
          <button
            onClick={() => setActive((active - 1 + stories.length) % stories.length)}
            className="flex h-11 w-11 items-center justify-center rounded-full border border-stone-300 text-stone-600 hover:border-brand-action hover:text-brand-action"
            aria-label="Previous story"
          >
            <ArrowLeft className="h-4 w-4" />
          </button>
          <button
            onClick={() => setActive((active + 1) % stories.length)}
            className="flex h-11 w-11 items-center justify-center rounded-full border border-stone-300 text-stone-600 hover:border-brand-action hover:text-brand-action"
            aria-label="Next story"
          >
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </div>
    </div>
  );
}

function ResourceDownloads({ resources }: { resources: ResourceRecord[] }) {
  const [busy, setBusy] = useState("");
  const [error, setError] = useState("");
  const download = async (resource: ResourceRecord) => {
    setBusy(resource.id);
    setError("");
    try {
      await downloadResource(resource);
    } catch {
      setError("The download could not be prepared. Please try again.");
    } finally {
      setBusy("");
    }
  };
  return (
    <div className="divide-y divide-stone-200 border-y border-stone-200">
      {resources.map((resource) => (
        <div
          id={resource.slug}
          key={resource.id}
          className="group grid gap-4 py-6 sm:grid-cols-[100px_1fr_auto] sm:items-center"
        >
          <Badge
            tone={resource.type === "Policy" ? "coral" : resource.type === "Toolkit" ? "amber" : "green"}
          >
            {resource.type}
          </Badge>
          <div>
            <h3 className="font-bold text-ink group-hover:text-brand-action">{resource.title}</h3>
            <p className="mt-1 text-sm text-stone-500">
              {formatDate(resource.publishedAt, { month: "short", year: "numeric" })}
            </p>
          </div>
          <button
            onClick={() => void download(resource)}
            disabled={busy === resource.id}
            className="resource-download"
          >
            <Download className="h-4 w-4" />
            {busy === resource.id ? "Preparing…" : "Download PDF"}
          </button>
        </div>
      ))}
      {error && (
        <p className="py-3 text-sm text-red-700" role="alert">
          {error}
        </p>
      )}
    </div>
  );
}

export default function Home() {
  const { data, settings } = useCms();
  const featuredProjects = [...data.projects]
    .sort((a, b) => Number(b.featured) - Number(a.featured))
    .slice(0, 3);
  const articles = [...data.news].sort((a, b) => +new Date(b.publishAt) - +new Date(a.publishAt));
  const featured = articles.find((item) => item.featured) ?? articles[0];
  const upcoming = data.events
    .filter((event) => new Date(event.startAt).getTime() >= Date.now())
    .sort((a, b) => +new Date(a.startAt) - +new Date(b.startAt));
  const past = data.events
    .filter((event) => new Date(event.startAt).getTime() < Date.now())
    .sort((a, b) => +new Date(b.startAt) - +new Date(a.startAt));
  const [eventTab, setEventTab] = useState<"upcoming" | "past">("upcoming");
  return (
    <>
      <Seo />
      <Hero />
      <Introduction />
      <ScrollNarrative />
      <section className="bg-canvas section-space">
        <Container>
          <Reveal className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
            <SectionHeading
              eyebrow="Our focus areas"
              title="Nine connected ways to protect childhood"
              text="From protection and learning to digital safety and climate action, our approach responds to the whole child and the community around them."
            />
            <ButtonLink to="/focus-areas" variant="outline" arrow className="shrink-0">
              View all focus areas
            </ButtonLink>
          </Reveal>
          {data.focus.length ? (
            <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {data.focus.slice(0, 9).map((area, index) => (
                <Reveal key={area.id} delay={(index % 3) * 0.06}>
                  <FocusCard area={area} index={index} />
                </Reveal>
              ))}
            </div>
          ) : (
            <div className="mt-10">
              <EmptyState />
            </div>
          )}
        </Container>
      </section>
      <section className="section-space">
        <Container>
          <Reveal className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
            <SectionHeading
              eyebrow="Our projects"
              title="Ideas translated into local action"
              text="Explore our demonstration project portfolio, including locations, intended participants, goals and current status."
            />
            <ButtonLink to="/projects" variant="outline" arrow className="shrink-0">
              All projects
            </ButtonLink>
          </Reveal>
          <div className="mt-7">
            <DemoNotice>
              Project records are realistic demonstration content. Locations and targets are illustrative, not
              claims of delivered work.
            </DemoNotice>
          </div>
          {featuredProjects.length ? (
            <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {featuredProjects.map((project, index) => (
                <Reveal key={project.id} delay={index * 0.08}>
                  <ProjectCard project={project} />
                </Reveal>
              ))}
            </div>
          ) : (
            <div className="mt-10">
              <EmptyState title="No published projects" />
            </div>
          )}
        </Container>
      </section>
      <section className="bg-navy py-20 text-white lg:py-24">
        <Container>
          <Reveal>
            <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
              <SectionHeading
                light
                eyebrow="Our impact · demo dashboard"
                title="Measure what matters. Report it honestly."
                text="These counters are intentionally editable demonstration values. They are not organisational achievements."
              />
              <DemoNotice dark>
                Replace every figure with verified data and a documented reporting method.
              </DemoNotice>
            </div>
            <div className="mt-12 grid grid-cols-2 gap-y-10 border-y border-white/15 py-10 sm:grid-cols-3 lg:grid-cols-5">
              {settings.impact.map((item) => (
                <div
                  key={item.id}
                  className="px-3 first:pl-0 lg:border-r lg:border-white/15 lg:px-7 lg:last:border-0"
                >
                  <p className="text-4xl font-semibold tracking-[-0.05em] text-sky-200 sm:text-5xl">
                    <ImpactNumber value={item.value} suffix={item.suffix} />
                  </p>
                  <p className="mt-3 text-sm font-bold text-white">{item.label}</p>
                  <p className="mt-1 text-[10px] leading-4 text-white/45">{item.note}</p>
                </div>
              ))}
            </div>
          </Reveal>
        </Container>
      </section>
      <section className="section-space">
        <Container>
          <Reveal>
            <SectionHeading
              align="center"
              eyebrow="Who we work with"
              title="Children at the centre. Communities around them."
              text="We design support with the people it is intended for, recognising different ages, abilities, identities and lived experiences."
            />
          </Reveal>
          <div className="participant-grid">
            {data.beneficiaries.map((item, index) => (
              <Reveal key={item.id} delay={(index % 3) * 0.05} className="h-full">
                <div className="participant-cell h-full">
                  <div className="flex items-center justify-between">
                    <FeatureIcon name={item.icon} className="h-7 w-7 text-brand-action" />
                    <span className="text-[10px] font-bold uppercase tracking-wider text-stone-400">
                      {item.ageRange}
                    </span>
                  </div>
                  <h3 className="mt-6 text-xl font-bold text-ink">{item.title}</h3>
                  <p className="mt-3 text-sm leading-6 text-stone-600">{item.description}</p>
                </div>
              </Reveal>
            ))}
          </div>
          <div className="mt-8 text-center">
            <ButtonLink to="/beneficiaries" variant="text" arrow>
              How we support each group
            </ButtonLink>
          </div>
        </Container>
      </section>
      <section className="bg-canvas section-space">
        <Container>
          <Reveal className="flex items-end justify-between gap-6">
            <SectionHeading eyebrow="Latest news & articles" title="Ideas, guidance and field learning" />
            <ButtonLink to="/news" variant="outline" arrow className="hidden shrink-0 sm:inline-flex">
              Visit the newsroom
            </ButtonLink>
          </Reveal>
          {featured ? (
            <div className="mt-12 grid gap-12 lg:grid-cols-[1.2fr_.8fr]">
              <Reveal>
                <article className="group">
                  <Link
                    to={`/news/${featured.slug}`}
                    className="block aspect-[16/10] overflow-hidden rounded-xl"
                  >
                    <ImageWithFallback
                      src={featured.image}
                      alt={featured.imageAlt}
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                  </Link>
                  <div className="mt-6 flex items-center gap-3 text-xs text-stone-500">
                    <Badge tone="amber">Featured</Badge>
                    <span>{featured.category}</span>
                    <span>·</span>
                    <time>{formatDate(featured.publishAt)}</time>
                  </div>
                  <h3 className="mt-4 text-3xl font-semibold leading-tight tracking-[-0.035em] text-ink">
                    <Link to={`/news/${featured.slug}`} className="hover:text-brand-action">
                      {featured.title}
                    </Link>
                  </h3>
                  <p className="mt-4 text-base leading-7 text-stone-600">{featured.excerpt}</p>
                  <p className="mt-4 text-xs font-bold text-stone-500">By {featured.author}</p>
                  <div className="mt-5">
                    <InlineLink to={`/news/${featured.slug}`}>Read more</InlineLink>
                  </div>
                </article>
              </Reveal>
              <Reveal delay={0.1}>
                <div>
                  {articles
                    .filter((item) => item.id !== featured.id)
                    .slice(0, 4)
                    .map((article) => (
                      <NewsCard key={article.id} article={article} horizontal />
                    ))}
                </div>
              </Reveal>
            </div>
          ) : (
            <div className="mt-10">
              <EmptyState title="No published articles" />
            </div>
          )}
          <div className="mt-8 sm:hidden">
            <ButtonLink to="/news" variant="outline" arrow>
              Visit the newsroom
            </ButtonLink>
          </div>
        </Container>
      </section>
      <section className="section-space">
        <Container>
          <Reveal>
            <SectionHeading
              eyebrow="Success stories"
              title="Change, told with dignity"
              text="Community stories should centre agency, protect privacy and never turn a child’s experience into organisational property."
            />
          </Reveal>
          <Reveal delay={0.1} className="mt-10">
            <StoryCarousel />
          </Reveal>
        </Container>
      </section>
      <section className="bg-canvas section-space">
        <Container>
          <Reveal className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
            <SectionHeading
              eyebrow="Events & activities"
              title="Learn, connect and take part"
              text="Join practical workshops and community activities designed around safe, inclusive participation."
            />
            <div className="flex rounded-full border border-stone-300 bg-white p-1">
              <button
                onClick={() => setEventTab("upcoming")}
                aria-pressed={eventTab === "upcoming"}
                className={`rounded-full px-5 py-2.5 text-xs font-bold transition-colors ${eventTab === "upcoming" ? "bg-brand-action text-white" : "text-stone-600"}`}
              >
                Upcoming
              </button>
              <button
                onClick={() => setEventTab("past")}
                aria-pressed={eventTab === "past"}
                className={`rounded-full px-5 py-2.5 text-xs font-bold transition-colors ${eventTab === "past" ? "bg-brand-action text-white" : "text-stone-600"}`}
              >
                Past activities
              </button>
            </div>
          </Reveal>
          <AnimatePresence mode="wait">
            <motion.div
              key={eventTab}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              className="mt-10 grid gap-5 lg:grid-cols-2"
            >
              {(eventTab === "upcoming" ? upcoming : past).slice(0, 4).map((event) => (
                <Link id={event.slug} key={event.id} to={`/events#${event.slug}`}>
                  <EventCard event={event} />
                </Link>
              ))}
              {!(eventTab === "upcoming" ? upcoming : past).length && (
                <div className="lg:col-span-2">
                  <EmptyState
                    title={eventTab === "upcoming" ? "No upcoming events" : "No past activities"}
                    text="Please check back soon for new programme updates."
                  />
                </div>
              )}
            </motion.div>
          </AnimatePresence>
          <div className="mt-8">
            <ButtonLink to="/events" variant="text" arrow>
              View full events calendar
            </ButtonLink>
          </div>
        </Container>
      </section>
      <section id="partners" className="scroll-mt-28 border-b border-stone-200 py-16">
        <Container>
          <Reveal>
            <div className="text-center">
              <Eyebrow>Partners & supporters</Eyebrow>
              <h2 className="text-2xl font-semibold tracking-[-0.03em] text-ink">
                Change is a shared responsibility
              </h2>
              <p className="mx-auto mt-3 max-w-2xl text-sm leading-6 text-stone-500">
                The entries below are editable placeholders only. No current partnership or endorsement is
                claimed.
              </p>
            </div>
            <div className="partner-list">
              {data.partners.map((partner) => (
                <div key={partner.id} className="partner-identity" title={partner.description}>
                  {partner.logo ? (
                    <ImageWithFallback
                      src={partner.logo}
                      alt={`${partner.name} logo`}
                      className="h-12 w-full object-contain"
                    />
                  ) : (
                    <span className="partner-initials">
                      {partner.name
                        .split(" ")
                        .map((word) => word[0])
                        .join("")
                        .slice(0, 2)}
                    </span>
                  )}
                  <span className="mt-3 text-xs font-bold text-stone-600">{partner.name}</span>
                  <span className="mt-1 text-[9px] uppercase tracking-wide text-stone-400">
                    {partner.isDemo ? "Placeholder" : partner.category}
                  </span>
                </div>
              ))}
            </div>
          </Reveal>
        </Container>
      </section>
      <section className="section-space">
        <Container>
          <Reveal>
            <SectionHeading
              align="center"
              eyebrow="Get involved"
              title="Bring your time, skills and solidarity"
              text="There are many ways to stand beside children. Choose a starting point and we will help you find a safe, meaningful role."
            />
          </Reveal>
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {[
              {
                icon: HandHeart,
                title: "Volunteer",
                text: "Apply for a screened, supervised volunteer opportunity.",
                link: "/volunteer",
                action: "Register interest",
              },
              {
                icon: Users,
                title: "Partner with us",
                text: "Explore values-aligned programme and institutional collaboration.",
                link: "/contact?type=Partnership",
                action: "Start a conversation",
              },
              {
                icon: HandCoins,
                title: "Support the mission",
                text: "Make a donation enquiry and request verified giving options.",
                link: "/get-involved#donate",
                action: "Ways to give",
              },
              {
                icon: CalendarDays,
                title: "Join an activity",
                text: "Take part in community learning, workshops and events.",
                link: "/events",
                action: "Browse events",
              },
            ].map((item, index) => (
              <Reveal key={item.title} delay={index * 0.06}>
                <Link
                  to={item.link}
                  className="involvement-option group flex h-full min-h-[250px] flex-col rounded-xl border border-stone-200 p-7 transition-colors hover:border-brand-action/40 hover:bg-canvas"
                >
                  <item.icon className="h-7 w-7 text-brand-action" strokeWidth={1.6} />
                  <h3 className="mt-7 text-xl font-bold text-ink">{item.title}</h3>
                  <p className="mt-3 text-sm leading-6 text-stone-600">{item.text}</p>
                  <span className="mt-auto flex items-center gap-2 pt-6 text-xs font-bold text-brand-action">
                    {item.action}
                    <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
                  </span>
                </Link>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>
      <section className="bg-canvas section-space">
        <Container>
          <div className="grid gap-10 lg:grid-cols-[.8fr_1.2fr] lg:gap-20">
            <Reveal>
              <SectionHeading
                eyebrow="Resources & publications"
                title="Practical knowledge, free to use"
                text="Download demonstration policies, toolkits and reporting templates. Uploaded publications are also available from the CMS."
              />
              <div className="mt-7">
                <ButtonLink to="/resources" variant="outline" arrow>
                  Browse all resources
                </ButtonLink>
              </div>
            </Reveal>
            <Reveal delay={0.1}>
              <ResourceDownloads resources={data.resources.slice(0, 4)} />
            </Reveal>
          </div>
        </Container>
      </section>
      <section className="relative overflow-hidden bg-brand-action py-20 text-white lg:py-24">
        <div className="absolute -right-20 -top-28 h-96 w-96 rounded-full border-[70px] border-white/5" />
        <Container className="relative">
          <Reveal className="grid items-center gap-8 lg:grid-cols-[1fr_auto]">
            <div>
              <Eyebrow light>Stand with every child</Eyebrow>
              <h2 className="max-w-4xl text-balance text-4xl font-semibold leading-[1.1] tracking-[-0.045em] sm:text-5xl">
                {settings.ctaTitle}
              </h2>
              <p className="mt-5 max-w-2xl text-base leading-7 text-white/75">{settings.ctaText}</p>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row lg:flex-col">
              <ButtonLink to="/volunteer" variant="white" arrow>
                Join Our Mission
              </ButtonLink>
              <ButtonLink to="/contact" variant="glass">
                Contact Us
              </ButtonLink>
            </div>
          </Reveal>
        </Container>
      </section>
    </>
  );
}
