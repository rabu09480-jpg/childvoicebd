import { ArrowLeft, CalendarDays, Check, Clock, Copy, MapPin, Search, Users, X } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { Link, useLocation, useParams, useSearchParams } from "react-router-dom";
import { EventCard, NewsCard, ProjectCard } from "../components/cards";
import { Seo } from "../components/PublicLayout";
import {
  Badge,
  ButtonLink,
  CheckItem,
  Container,
  DemoNotice,
  EmptyState,
  ImageWithFallback,
  InlineLink,
  PageHero,
  Reveal,
  SafeHtml,
  SectionHeading,
} from "../components/ui";
import { usePublicCms as useCms } from "../context/CmsContext";
import { photos } from "../data/seed";
import { formatDate, formatDateTime, stripHtml } from "../lib/utils";

export function ProjectsPage() {
  const { data } = useCms();
  const [params, setParams] = useSearchParams();
  const [query, setQuery] = useState("");
  const status = params.get("status") ?? "All";
  const focus = params.get("focus") ?? "All";
  const categories = useMemo(
    () => ["All", ...new Set(data.projects.map((item) => item.focus))],
    [data.projects],
  );
  const filtered = data.projects.filter(
    (project) =>
      (status === "All" || project.status === status) &&
      (focus === "All" || project.focus === focus) &&
      `${project.title} ${project.summary} ${project.location}`.toLowerCase().includes(query.toLowerCase()),
  );
  const setFilter = (key: string, value: string) => {
    const next = new URLSearchParams(params);
    if (value === "All") next.delete(key);
    else next.set(key, value);
    setParams(next, { replace: true });
  };
  return (
    <>
      <Seo
        title="Our Projects"
        description="Explore filterable demonstration projects across child rights, education, protection, youth and climate action."
      />
      <PageHero
        eyebrow="Our projects"
        title="Local action, clear goals, honest status"
        text="Search the demonstration portfolio by focus area and project stage. Each project includes intended participants, locations, goals and monitoring areas."
        image={photos.learning}
      />
      <section className="section-space-sm">
        <Container>
          <DemoNotice>
            All initial projects are editable demonstration records. Their locations, targets and status are
            illustrative—not verified delivery claims.
          </DemoNotice>
          <div className="filter-toolbar mt-8 grid gap-3 rounded-xl bg-canvas p-4 md:grid-cols-[1fr_210px_240px]">
            <div className="relative">
              <Search className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-stone-400" />
              <input
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Search by project or location…"
                className="h-12 w-full rounded-lg border border-stone-200 bg-white pl-11 pr-4 text-sm outline-none focus:border-brand-action"
                aria-label="Search projects"
              />
            </div>
            <select
              value={focus}
              onChange={(event) => setFilter("focus", event.target.value)}
              className="h-12 min-w-0 rounded-lg border border-stone-200 bg-white px-3 text-sm outline-none focus:border-brand-action"
              aria-label="Filter by focus area"
            >
              {categories.map((item) => (
                <option key={item} value={item}>
                  {item === "All" ? "All focus areas" : item}
                </option>
              ))}
            </select>
            <select
              value={status}
              onChange={(event) => setFilter("status", event.target.value)}
              className="h-12 min-w-0 rounded-lg border border-stone-200 bg-white px-3 text-sm outline-none focus:border-brand-action"
              aria-label="Filter by project status"
            >
              {["All", "Ongoing", "Completed", "Upcoming"].map((item) => (
                <option key={item} value={item}>
                  {item === "All" ? "All project statuses" : item}
                </option>
              ))}
            </select>
          </div>
          <div className="mt-7 flex items-center justify-between">
            <p className="text-sm text-stone-500">
              <strong className="text-stone-800">{filtered.length}</strong> project
              {filtered.length === 1 ? "" : "s"}
            </p>
            {(query || focus !== "All" || status !== "All") && (
              <button
                onClick={() => {
                  setQuery("");
                  setParams({}, { replace: true });
                }}
                className="flex items-center gap-1 text-xs font-bold text-brand-action"
              >
                <X className="h-3.5 w-3.5" />
                Reset filters
              </button>
            )}
          </div>
          {filtered.length ? (
            <div className="mt-6 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {filtered.map((project, index) => (
                <Reveal key={project.id} delay={(index % 3) * 0.05}>
                  <ProjectCard project={project} />
                </Reveal>
              ))}
            </div>
          ) : (
            <div className="mt-6">
              <EmptyState
                title="No projects match your filters"
                text="Try a different status, focus area or search term."
              />
            </div>
          )}
        </Container>
      </section>
    </>
  );
}

export function ProjectDetailPage() {
  const { slug } = useParams();
  const { data } = useCms();
  const project = data.projects.find((item) => item.slug === slug);
  if (!project)
    return (
      <section className="py-28">
        <Container>
          <EmptyState
            title="Project not found"
            text="This project may be unpublished or the address may be incorrect."
            action={
              <ButtonLink to="/projects" variant="outline">
                Back to projects
              </ButtonLink>
            }
          />
        </Container>
      </section>
    );
  const related = data.projects
    .filter((item) => item.id !== project.id && item.focus === project.focus)
    .slice(0, 2);
  return (
    <>
      <Seo title={project.title} description={project.summary} image={project.image} />
      <section className="bg-navy py-16 text-white lg:py-20">
        <Container>
          <Link
            to="/projects"
            className="inline-flex items-center gap-2 text-xs font-bold text-white/65 hover:text-white"
          >
            <ArrowLeft className="h-4 w-4" />
            All projects
          </Link>
          <div className="mt-10 grid items-end gap-10 lg:grid-cols-[1.15fr_.85fr]">
            <div>
              <div className="flex flex-wrap gap-2">
                <Badge
                  tone={
                    project.status === "Ongoing" ? "green" : project.status === "Upcoming" ? "amber" : "gray"
                  }
                >
                  {project.status}
                </Badge>
                <Badge tone="blue">{project.focus}</Badge>
              </div>
              <h1 className="mt-6 text-balance text-4xl font-semibold leading-[1.1] tracking-[-0.045em] sm:text-5xl lg:text-6xl">
                {project.title}
              </h1>
              <p className="mt-6 max-w-2xl text-lg leading-8 text-white/70">{project.summary}</p>
            </div>
            <div className="grid gap-4 rounded-xl border border-white/15 bg-white/5 p-6 text-sm sm:grid-cols-2 lg:grid-cols-1">
              <div>
                <span className="text-xs text-white/45">Demonstration period</span>
                <p className="mt-1 font-bold">{project.period}</p>
              </div>
              <div>
                <span className="text-xs text-white/45">Location</span>
                <p className="mt-1 font-bold">{project.location}</p>
              </div>
            </div>
          </div>
        </Container>
      </section>
      <section className="py-14 lg:py-20">
        <Container>
          <div className="grid gap-12 lg:grid-cols-[1.25fr_.75fr]">
            <div>
              <ImageWithFallback
                src={project.image}
                alt={project.imageAlt}
                className="aspect-[16/10] w-full rounded-xl object-cover"
                eager
              />
              <div className="mt-10">
                <DemoNotice>
                  Demonstration project profile. Replace illustrative goals and outcome areas with verified
                  plans and reporting.
                </DemoNotice>
                <h2 className="mt-8 text-3xl font-semibold tracking-[-0.035em] text-ink">
                  About this project
                </h2>
                <p className="mt-4 text-base leading-8 text-stone-600">{project.description}</p>
                <SafeHtml html={project.body} className="mt-5" />
                <h2 className="mt-10 text-2xl font-semibold tracking-[-0.03em] text-ink">Project goals</h2>
                <ul className="mt-5 space-y-4 text-sm leading-7 text-stone-700">
                  {project.goals.map((goal) => (
                    <CheckItem key={goal}>{goal}</CheckItem>
                  ))}
                </ul>
              </div>
            </div>
            <aside>
              <div className="sticky top-28 space-y-5">
                <div className="rounded-xl bg-canvas p-6">
                  <h2 className="text-lg font-bold text-ink">Project at a glance</h2>
                  <dl className="mt-5 space-y-5 text-sm">
                    <div className="flex gap-3">
                      <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-brand-action" />
                      <div>
                        <dt className="text-xs text-stone-400">Location</dt>
                        <dd className="mt-1 font-semibold text-stone-700">{project.location}</dd>
                      </div>
                    </div>
                    <div className="flex gap-3">
                      <Users className="mt-0.5 h-4 w-4 shrink-0 text-brand-action" />
                      <div>
                        <dt className="text-xs text-stone-400">Intended participants</dt>
                        <dd className="mt-1 font-semibold text-stone-700">{project.beneficiaries}</dd>
                      </div>
                    </div>
                    <div className="flex gap-3">
                      <CalendarDays className="mt-0.5 h-4 w-4 shrink-0 text-brand-action" />
                      <div>
                        <dt className="text-xs text-stone-400">Target</dt>
                        <dd className="mt-1 font-semibold text-stone-700">{project.target}</dd>
                      </div>
                    </div>
                  </dl>
                </div>
                <div className="rounded-xl border border-stone-200 p-6">
                  <h2 className="font-bold text-ink">Monitoring & learning areas</h2>
                  <ul className="mt-4 space-y-3 text-sm leading-6 text-stone-600">
                    {project.outcomes.map((outcome) => (
                      <li key={outcome} className="flex gap-2">
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-warm" />
                        {outcome}
                      </li>
                    ))}
                  </ul>
                </div>
                <ButtonLink
                  to={`/contact?type=Partnership&project=${encodeURIComponent(project.title)}`}
                  className="w-full"
                  arrow
                >
                  Ask about this project
                </ButtonLink>
              </div>
            </aside>
          </div>
          {related.length > 0 && (
            <div className="mt-20 border-t border-stone-200 pt-12">
              <SectionHeading eyebrow="Related work" title="Explore another project" />
              <div className="mt-7 grid gap-6 md:grid-cols-2">
                {related.map((item) => (
                  <ProjectCard key={item.id} project={item} />
                ))}
              </div>
            </div>
          )}
        </Container>
      </section>
    </>
  );
}

export function NewsPage() {
  const { data } = useCms();
  const [params, setParams] = useSearchParams();
  const [query, setQuery] = useState("");
  const category = params.get("category") ?? "All";
  const categories = ["All", ...new Set(data.news.map((item) => item.category))];
  const articles = [...data.news]
    .filter(
      (item) =>
        (category === "All" || item.category === category) &&
        `${item.title} ${item.excerpt} ${item.author}`.toLowerCase().includes(query.toLowerCase()),
    )
    .sort((a, b) => +new Date(b.publishAt) - +new Date(a.publishAt));
  return (
    <>
      <Seo
        title="News & Articles"
        description="Read child rights guidance, programme learning, safeguarding resources and community news."
      />
      <PageHero
        eyebrow="Newsroom"
        title="News, ideas and practical learning"
        text="Search and filter articles from our demonstration editorial library. Every record is manageable from the CMS."
        image={photos.workshop}
      />
      <section className="section-space-sm">
        <Container>
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div className="relative w-full max-w-lg">
              <Search className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-stone-400" />
              <input
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Search articles, topics or authors…"
                className="h-12 w-full rounded-lg border border-stone-300 bg-white pl-11 pr-4 text-sm outline-none focus:border-brand-action"
                aria-label="Search articles"
              />
            </div>
            <p className="text-sm text-stone-500">
              {articles.length} published article{articles.length === 1 ? "" : "s"}
            </p>
          </div>
          <div className="category-tabs" role="group" aria-label="Article categories">
            {categories.map((item) => (
              <button
                key={item}
                onClick={() => {
                  const next = new URLSearchParams(params);
                  if (item === "All") next.delete("category");
                  else next.set("category", item);
                  setParams(next, { replace: true });
                }}
                aria-pressed={category === item}
              >
                {item}
              </button>
            ))}
          </div>
          {articles.length ? (
            <div className="mt-10 grid gap-x-7 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
              {articles.map((article, index) => (
                <Reveal key={article.id} delay={(index % 3) * 0.05}>
                  <NewsCard article={article} />
                </Reveal>
              ))}
            </div>
          ) : (
            <div className="mt-10">
              <EmptyState
                title="No articles found"
                text="Try another category or a broader search term."
                action={
                  <button
                    onClick={() => {
                      setQuery("");
                      setParams({}, { replace: true });
                    }}
                    className="rounded-full border border-brand-action/30 px-5 py-2 text-sm font-bold text-brand-action"
                  >
                    Clear search
                  </button>
                }
              />
            </div>
          )}
        </Container>
      </section>
    </>
  );
}

export function ArticlePage() {
  const { slug } = useParams();
  const { data } = useCms();
  const [copied, setCopied] = useState(false);
  const article = data.news.find((item) => item.slug === slug);
  if (!article)
    return (
      <section className="py-28">
        <Container>
          <EmptyState
            title="Article not found"
            text="This article may be a draft, scheduled for later or unpublished."
            action={
              <ButtonLink to="/news" variant="outline">
                Back to newsroom
              </ButtonLink>
            }
          />
        </Container>
      </section>
    );
  const readingTime = Math.max(1, Math.ceil(stripHtml(article.body).trim().split(/\s+/).length / 220));
  const related = data.news
    .filter((item) => item.id !== article.id && item.category === article.category)
    .slice(0, 3);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };
  return (
    <>
      <Seo
        title={article.seoTitle.replace(` | ${"ChildVoice Bangladesh"}`, "")}
        description={article.seoDescription || article.excerpt}
        image={article.image}
      />
      <article>
        <header className="bg-canvas py-14 lg:py-20">
          <Container>
            <div className="mx-auto max-w-4xl text-center">
              <Link to="/news" className="inline-flex items-center gap-2 text-xs font-bold text-brand-action">
                <ArrowLeft className="h-4 w-4" />
                Newsroom
              </Link>
              <div className="mt-7">
                <Badge tone="blue">{article.category}</Badge>
              </div>
              <h1 className="mt-6 text-balance text-4xl font-semibold leading-[1.12] tracking-[-0.045em] text-ink sm:text-5xl">
                {article.title}
              </h1>
              <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-stone-600">{article.excerpt}</p>
              <div className="mt-7 flex flex-wrap items-center justify-center gap-3 text-xs text-stone-500">
                <span className="font-bold text-stone-700">{article.author}</span>
                <span>·</span>
                <time dateTime={article.publishAt}>{formatDate(article.publishAt)}</time>
                <span>·</span>
                <span>{readingTime} min read</span>
              </div>
            </div>
          </Container>
        </header>
        <Container className="py-10 lg:py-14">
          <div className="mx-auto max-w-5xl">
            <ImageWithFallback
              src={article.image}
              alt={article.imageAlt}
              className="aspect-[16/8] w-full rounded-xl object-cover"
              eager
            />
            <p className="mt-3 text-xs text-stone-400">
              Stock photography used for demonstration. Alt text: {article.imageAlt}
            </p>
          </div>
          <div className="mx-auto mt-10 grid max-w-4xl gap-8 lg:grid-cols-[1fr_auto]">
            <SafeHtml html={article.body} className="text-[17px]" />
            <aside>
              <div className="lg:sticky lg:top-28">
                <p className="text-xs font-bold uppercase tracking-wider text-stone-400">
                  Share this article
                </p>
                <button
                  onClick={() => void copy()}
                  className="mt-3 inline-flex min-h-11 items-center gap-2 rounded-full border border-stone-300 px-4 text-xs font-bold text-stone-600 hover:border-brand-action hover:text-brand-action"
                >
                  {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
                  {copied ? "Link copied" : "Copy article link"}
                </button>
                <div className="mt-8 rounded-xl bg-canvas p-5 lg:w-48">
                  <p className="text-xs leading-5 text-stone-500">Have a question about this topic?</p>
                  <div className="mt-3">
                    <InlineLink to={`/contact?subject=${encodeURIComponent(article.title)}`}>
                      Contact us
                    </InlineLink>
                  </div>
                </div>
              </div>
            </aside>
          </div>
        </Container>
      </article>
      {related.length > 0 && (
        <section className="bg-canvas py-16">
          <Container>
            <SectionHeading eyebrow="Continue reading" title="Related articles" />
            <div className="mt-8 grid gap-8 md:grid-cols-3">
              {related.map((item) => (
                <NewsCard key={item.id} article={item} />
              ))}
            </div>
          </Container>
        </section>
      )}
    </>
  );
}

export function EventsPage() {
  const { data } = useCms();
  const { hash } = useLocation();
  const [tab, setTab] = useState<"upcoming" | "past">("upcoming");
  const linkedStart = data.events.find((event) => `#${event.slug}` === hash)?.startAt;
  useEffect(() => {
    if (linkedStart) setTab(+new Date(linkedStart) < Date.now() ? "past" : "upcoming");
  }, [linkedStart]);
  const upcoming = data.events
    .filter((item) => +new Date(item.startAt) >= Date.now())
    .sort((a, b) => +new Date(a.startAt) - +new Date(b.startAt));
  const past = data.events
    .filter((item) => +new Date(item.startAt) < Date.now())
    .sort((a, b) => +new Date(b.startAt) - +new Date(a.startAt));
  const events = tab === "upcoming" ? upcoming : past;
  return (
    <>
      <Seo
        title="Events & Activities"
        description="Upcoming child safeguarding training, digital safety workshops, youth activities and past community events."
      />
      <PageHero
        eyebrow="Events & activities"
        title="Spaces to learn, connect and contribute"
        text="Browse upcoming workshops and past demonstration activities. Registration enquiries are saved privately through the contact workflow."
        image={photos.community}
      />
      <section className="section-space-sm">
        <Container>
          <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex rounded-full border border-stone-300 p-1">
              <button
                onClick={() => setTab("upcoming")}
                aria-pressed={tab === "upcoming"}
                className={`rounded-full px-6 py-3 text-xs font-bold ${tab === "upcoming" ? "bg-brand-action text-white" : "text-stone-600"}`}
              >
                Upcoming ({upcoming.length})
              </button>
              <button
                onClick={() => setTab("past")}
                aria-pressed={tab === "past"}
                className={`rounded-full px-6 py-3 text-xs font-bold ${tab === "past" ? "bg-brand-action text-white" : "text-stone-600"}`}
              >
                Past activities ({past.length})
              </button>
            </div>
            <p className="text-xs text-stone-500">Times shown in your browser’s local timezone</p>
          </div>
          <div className="mt-10 space-y-8">
            {events.map((event) => (
              <article
                id={event.slug}
                key={event.id}
                className="scroll-mt-28 overflow-hidden rounded-2xl border border-stone-200"
              >
                <div className="grid lg:grid-cols-[.8fr_1.2fr]">
                  <ImageWithFallback
                    src={event.image}
                    alt={event.imageAlt}
                    className="h-full min-h-[260px] w-full object-cover"
                  />
                  <div className="p-6 sm:p-8">
                    <EventCard event={event} embedded />
                    <p className="mt-5 text-sm leading-7 text-stone-600">{event.description}</p>
                    <div className="mt-5 grid gap-3 rounded-lg bg-canvas p-4 text-xs text-stone-600 sm:grid-cols-2">
                      <p className="flex gap-2">
                        <Clock className="h-4 w-4 shrink-0 text-brand-action" />
                        <span>
                          <strong className="block text-stone-800">Schedule</strong>
                          {formatDateTime(event.startAt)} –{" "}
                          {new Date(event.endAt).toLocaleTimeString("en-GB", {
                            hour: "2-digit",
                            minute: "2-digit",
                          })}
                        </span>
                      </p>
                      <p className="flex gap-2">
                        <MapPin className="h-4 w-4 shrink-0 text-brand-action" />
                        <span>
                          <strong className="block text-stone-800">Venue</strong>
                          {event.venue}
                        </span>
                      </p>
                    </div>
                    <div className="mt-5 flex flex-wrap items-center gap-4">
                      {event.registrationOpen && tab === "upcoming" ? (
                        <ButtonLink
                          to={`/contact?type=Event%20registration&event=${encodeURIComponent(event.title)}`}
                          arrow
                        >
                          Register interest
                        </ButtonLink>
                      ) : (
                        <Badge tone="gray">
                          {tab === "past" ? "Activity completed" : "Registration not open"}
                        </Badge>
                      )}
                      <span className="text-xs text-stone-400">Capacity: {event.capacity}</span>
                    </div>
                  </div>
                </div>
              </article>
            ))}
            {!events.length && (
              <EmptyState
                title={tab === "upcoming" ? "No upcoming events" : "No past activities"}
                text="New activities will appear here when published in the CMS."
              />
            )}
          </div>
        </Container>
      </section>
    </>
  );
}
