import { ChevronLeft, ChevronRight, Download, Search, X } from "lucide-react";
import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import { Seo } from "../components/PublicLayout";
import {
  Badge,
  ButtonLink,
  CheckItem,
  Container,
  DemoNotice,
  EmptyState,
  FeatureIcon,
  ImageWithFallback,
  Modal,
  PageHero,
  Reveal,
  SafeHtml,
  SectionHeading,
} from "../components/ui";
import { usePublicCms as useCms } from "../context/CmsContext";
import { photos } from "../data/seed";
import { downloadResource, formatDate } from "../lib/utils";
import type { ResourceRecord } from "../types";

export function AboutPage() {
  const { settings } = useCms();
  return (
    <>
      <Seo title="About Us" description={settings.storyBody} image={photos.community} />
      <PageHero
        eyebrow="About us"
        title="A platform for children’s rights—and children’s voices"
        text={settings.description}
        image={photos.community}
      >
        <ButtonLink to="/team" variant="outline" arrow>
          Meet our team
        </ButtonLink>
      </PageHero>
      <section id="story" className="scroll-mt-28 section-space">
        <Container>
          <div className="grid gap-12 lg:grid-cols-2 lg:gap-20">
            <Reveal>
              <div className="relative">
                <ImageWithFallback
                  src={photos.joy}
                  alt="Children smiling together in a rural community setting"
                  className="aspect-[4/5] w-full rounded-xl object-cover"
                />
                <div className="absolute -bottom-5 -right-3 max-w-[250px] rounded-xl bg-warm p-6 text-ink sm:-right-6">
                  <p className="text-2xl font-semibold leading-tight tracking-[-0.03em]">
                    Nothing about children without children.
                  </p>
                </div>
              </div>
            </Reveal>
            <Reveal delay={0.1}>
              <SectionHeading eyebrow="Our story" title={settings.storyTitle} />
              <p className="mt-6 text-base leading-8 text-stone-600">{settings.storyBody}</p>
              <div className="mt-8">
                <DemoNotice>
                  Our history and organisational details are demonstration copy. Add verified founding,
                  governance and registration information in Website Settings before launch.
                </DemoNotice>
              </div>
              <div className="mt-10 grid gap-8 border-t border-stone-200 pt-8 sm:grid-cols-2">
                <div>
                  <h3 className="text-lg font-bold text-ink">Our mission</h3>
                  <p className="mt-3 text-sm leading-7 text-stone-600">{settings.mission}</p>
                </div>
                <div>
                  <h3 className="text-lg font-bold text-ink">Our vision</h3>
                  <p className="mt-3 text-sm leading-7 text-stone-600">{settings.vision}</p>
                </div>
              </div>
              <div className="mt-8">
                <ButtonLink to="/mission-vision" variant="text" arrow>
                  Explore our direction
                </ButtonLink>
              </div>
            </Reveal>
          </div>
        </Container>
      </section>
      <section id="values" className="scroll-mt-28 bg-canvas section-space">
        <Container>
          <Reveal>
            <SectionHeading
              align="center"
              eyebrow="Core values"
              title="Principles we can be held to"
              text="Values matter when they shape daily decisions, programme design and the way we respond when something goes wrong."
            />
          </Reveal>
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {settings.values.map((value, index) => (
              <Reveal key={value.title} delay={(index % 3) * 0.06}>
                <div className="editorial-value h-full">
                  <span className="text-xs font-extrabold text-warm">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <h3 className="mt-5 text-xl font-bold text-ink">{value.title}</h3>
                  <p className="mt-3 text-sm leading-7 text-stone-600">{value.description}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>
      <section className="py-20">
        <Container>
          <div className="grid gap-10 lg:grid-cols-[.7fr_1.3fr]">
            <SectionHeading eyebrow="How we work" title="Listen. Learn. Act. Be accountable." />
            <div className="grid gap-6 sm:grid-cols-2">
              {[
                {
                  n: "01",
                  t: "Listen first",
                  d: "Start with children’s and communities’ own priorities, knowledge and concerns.",
                },
                {
                  n: "02",
                  t: "Design for safety",
                  d: "Assess harm, exclusion and privacy risks before activities begin.",
                },
                {
                  n: "03",
                  t: "Learn in the open",
                  d: "Use feedback and evidence to adapt, including when outcomes fall short.",
                },
                {
                  n: "04",
                  t: "Share responsibility",
                  d: "Build clear roles and referral pathways with local actors and partners.",
                },
              ].map((item) => (
                <div key={item.n} className="border-t-2 border-brand-action pt-5">
                  <span className="text-xs font-bold text-stone-400">{item.n}</span>
                  <h3 className="mt-3 font-bold text-ink">{item.t}</h3>
                  <p className="mt-2 text-sm leading-6 text-stone-600">{item.d}</p>
                </div>
              ))}
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}

export function MissionVisionPage() {
  const { settings } = useCms();
  return (
    <>
      <Seo title="Our Mission & Vision" description={settings.mission} />
      <PageHero
        eyebrow="Mission & vision"
        title="The future we are working toward"
        text="A clear direction, grounded in children’s rights and translated into practical choices across our work."
        image={photos.play}
      />
      <section className="section-space">
        <Container>
          <div className="grid gap-6 lg:grid-cols-2">
            <Reveal>
              <div className="h-full rounded-2xl bg-navy p-8 text-white sm:p-12">
                <span className="text-xs font-extrabold uppercase tracking-[.18em] text-sky-200">
                  Our mission
                </span>
                <p className="mt-8 text-2xl font-medium leading-[1.55] tracking-[-0.025em] sm:text-3xl">
                  {settings.mission}
                </p>
              </div>
            </Reveal>
            <Reveal delay={0.1}>
              <div className="h-full rounded-2xl bg-brand-soft p-8 sm:p-12">
                <span className="text-xs font-extrabold uppercase tracking-[.18em] text-brand-action">
                  Our vision
                </span>
                <p className="mt-8 text-2xl font-medium leading-[1.55] tracking-[-0.025em] text-ink sm:text-3xl">
                  {settings.vision}
                </p>
              </div>
            </Reveal>
          </div>
          <div className="mt-20 grid gap-12 lg:grid-cols-[.75fr_1.25fr]">
            <SectionHeading eyebrow="From intention to action" title="What this means in practice" />
            <div className="grid gap-5 sm:grid-cols-2">
              {[
                "Children participate in decisions that affect them, with age-appropriate information and support.",
                "Safeguarding and do-no-harm analysis begins before programme design, not after an incident.",
                "We address immediate barriers while strengthening the families, institutions and systems around children.",
                "We publish honest learning, distinguish targets from achievements and protect personal data.",
                "We design for disability inclusion, gender equity and meaningful access from the outset.",
                "We build local capacity and partnerships rather than creating unnecessary dependence.",
              ].map((item) => (
                <div key={item} className="border-t border-stone-200 pt-5 text-sm leading-7 text-stone-600">
                  {item}
                </div>
              ))}
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}

export function TeamPage() {
  const { data } = useCms();
  return (
    <>
      <Seo
        title="Our Team"
        description="Meet the demonstration leadership and programme team profiles for ChildVoice Bangladesh."
      />
      <PageHero
        eyebrow="Our people"
        title="Different expertise. One shared responsibility."
        text="A multidisciplinary team structure bringing together programmes, education, safeguarding, youth participation and responsible operations."
        image={photos.teacher}
      />
      <section className="section-space">
        <Container>
          <DemoNotice>
            All names, biographies and role assignments below are fictional demo profiles. Replace them with
            verified staff information and consented photographs.
          </DemoNotice>
          {data.team.length ? (
            <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {[...data.team]
                .sort((a, b) => a.order - b.order)
                .map((member, index) => (
                  <Reveal key={member.id} delay={(index % 3) * 0.06}>
                    <article className="h-full rounded-xl border border-stone-200 bg-white p-7">
                      {member.image ? (
                        <ImageWithFallback
                          src={member.image}
                          alt={member.imageAlt}
                          className="aspect-square w-full rounded-lg object-cover"
                        />
                      ) : (
                        <div className="flex aspect-[4/3] w-full items-center justify-center rounded-lg bg-brand-soft">
                          <span className="flex h-24 w-24 items-center justify-center rounded-full bg-white text-2xl font-semibold text-brand-action shadow-sm">
                            {member.name
                              .split(" ")
                              .map((word) => word[0])
                              .join("")
                              .slice(0, 2)}
                          </span>
                        </div>
                      )}
                      <h2 className="mt-6 text-xl font-bold text-ink">{member.name}</h2>
                      <p className="mt-1 text-xs font-bold text-brand-action">{member.role}</p>
                      <p className="mt-4 text-sm leading-7 text-stone-600">{member.bio}</p>
                      {member.email && (
                        <a
                          href={`mailto:${member.email}`}
                          className="mt-4 inline-block text-xs font-bold text-stone-500 hover:text-brand-action"
                        >
                          {member.email}
                        </a>
                      )}
                    </article>
                  </Reveal>
                ))}
            </div>
          ) : (
            <div className="mt-10">
              <EmptyState title="No published team profiles" />
            </div>
          )}
          <div className="mt-16 rounded-2xl bg-canvas p-8 sm:p-10">
            <SectionHeading
              eyebrow="Join the team"
              title="Purpose needs practical skills"
              text="Volunteer roles are screened, supervised and matched to actual organisational needs. Independent applications are open to adults aged 18 and over."
            />
            <div className="mt-6">
              <ButtonLink to="/volunteer" arrow>
                Volunteer with us
              </ButtonLink>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}

export function FocusAreasPage() {
  const { data } = useCms();
  return (
    <>
      <Seo
        title="Our Focus Areas"
        description="Explore nine connected child rights, education, protection, wellbeing, youth and climate focus areas."
      />
      <PageHero
        eyebrow="Our work"
        title="The whole child. The whole community."
        text="Our nine focus areas are connected by one belief: children thrive when their rights, relationships and environments are supported together."
        image={photos.classroom}
      />
      <section className="section-space-sm">
        <Container>
          <div className="space-y-6">
            {[...data.focus]
              .sort((a, b) => a.order - b.order)
              .map((area, index) => (
                <Reveal key={area.id}>
                  <article
                    id={area.slug}
                    className="scroll-mt-28 grid gap-7 rounded-2xl border border-stone-200 p-7 sm:p-10 lg:grid-cols-[90px_.8fr_1.2fr]"
                  >
                    <div className="flex items-start justify-between lg:block">
                      <span className="flex h-14 w-14 items-center justify-center rounded-full bg-brand-soft text-brand-action">
                        <FeatureIcon name={area.icon} className="h-7 w-7" />
                      </span>
                      <span className="text-xs font-bold text-stone-300 lg:mt-5 lg:block">
                        {String(area.order).padStart(2, "0")}
                      </span>
                    </div>
                    <div>
                      <Badge tone={index % 3 === 1 ? "amber" : "green"}>Focus area</Badge>
                      <h2 className="mt-4 text-2xl font-semibold tracking-[-0.03em] text-ink">
                        {area.title}
                      </h2>
                      <p className="mt-3 text-base font-medium leading-7 text-brand-action">{area.summary}</p>
                    </div>
                    <div>
                      <p className="text-sm leading-7 text-stone-600">{area.description}</p>
                      <ul className="mt-5 space-y-3 text-sm text-stone-700">
                        {area.actions.map((action) => (
                          <CheckItem key={action}>{action}</CheckItem>
                        ))}
                      </ul>
                      <div className="mt-6">
                        <ButtonLink
                          to={`/projects?focus=${encodeURIComponent(area.title)}`}
                          variant="text"
                          arrow
                        >
                          Related projects
                        </ButtonLink>
                      </div>
                    </div>
                  </article>
                </Reveal>
              ))}
          </div>
          {!data.focus.length && <EmptyState />}
        </Container>
      </section>
    </>
  );
}

export function BeneficiariesPage() {
  const { data } = useCms();
  return (
    <>
      <Seo
        title="Who We Support"
        description="Children, adolescents, youth, families, teachers and vulnerable communities at the centre of our work."
      />
      <PageHero
        eyebrow="Beneficiaries & participants"
        title="Support shaped with people, not for them"
        text="We work with children and the people who care for, educate and influence them—while protecting privacy and meaningful choice."
        image={photos.friends}
      />
      <section className="section-space">
        <Container>
          <DemoNotice>
            We publish broad participant groups only. Individual beneficiary records, case files and
            identifying information are never public.
          </DemoNotice>
          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {[...data.beneficiaries]
              .sort((a, b) => a.order - b.order)
              .map((item, index) => (
                <Reveal key={item.id} delay={(index % 2) * 0.07}>
                  <article className="participant-entry h-full">
                    <div className="flex items-center justify-between">
                      <FeatureIcon name={item.icon} className="h-8 w-8 text-brand-action" />
                      <Badge>{item.ageRange}</Badge>
                    </div>
                    <h2 className="mt-7 text-2xl font-semibold tracking-[-0.03em] text-ink">{item.title}</h2>
                    <p className="mt-4 text-sm leading-7 text-stone-600">{item.description}</p>
                    <ul className="mt-6 space-y-3 border-t border-stone-100 pt-5 text-sm text-stone-700">
                      {item.support.map((support) => (
                        <CheckItem key={support}>{support}</CheckItem>
                      ))}
                    </ul>
                  </article>
                </Reveal>
              ))}
          </div>
        </Container>
      </section>
    </>
  );
}

export function SuccessStoriesPage() {
  const { data } = useCms();
  return (
    <>
      <Seo
        title="Success Stories"
        description="Illustrative, safeguarding-aware community story templates centred on dignity and participation."
      />
      <PageHero
        eyebrow="Success stories"
        title="Progress is more than a number"
        text="Stories help us understand how change feels and what made it possible. They must always protect the people who entrust us with their experiences."
        image={photos.joy}
      />
      <section className="section-space-sm">
        <Container>
          <DemoNotice>
            These are explicitly illustrative composite scenarios with stock photography, not real beneficiary
            achievements. Replace them only with verified accounts following documented informed consent.
          </DemoNotice>
          <div className="mt-12 space-y-16">
            {data.stories.map((story, index) => (
              <article
                id={story.slug}
                key={story.id}
                className="scroll-mt-28 grid items-center gap-8 lg:grid-cols-2 lg:gap-14"
              >
                <div className={index % 2 ? "lg:order-2" : ""}>
                  <ImageWithFallback
                    src={story.image}
                    alt={story.imageAlt}
                    className="aspect-[4/3] w-full rounded-xl object-cover"
                  />
                </div>
                <div>
                  <Badge tone="amber">Illustrative story</Badge>
                  <h2 className="mt-5 text-3xl font-semibold leading-tight tracking-[-0.04em] text-ink">
                    {story.title}
                  </h2>
                  <blockquote className="mt-5 border-l-2 border-warm pl-5 text-xl font-medium leading-8 text-brand-action">
                    “{story.quote}”
                  </blockquote>
                  <p className="mt-5 text-xs font-bold text-stone-500">
                    {story.person} · {story.location}
                  </p>
                  <SafeHtml html={story.body} className="mt-5" />
                  <p className="mt-5 rounded-lg bg-stone-50 p-4 text-xs leading-6 text-stone-500">
                    <strong>Safeguarding note:</strong> {story.consentNote}
                  </p>
                </div>
              </article>
            ))}
          </div>
          {!data.stories.length && <EmptyState title="No published stories" />}
        </Container>
      </section>
    </>
  );
}

function ResourceItem({ resource }: { resource: ResourceRecord }) {
  const [state, setState] = useState<"idle" | "loading" | "done" | "error">("idle");
  const get = async () => {
    setState("loading");
    try {
      await downloadResource(resource);
      setState("done");
    } catch {
      setState("error");
    }
  };
  return (
    <article
      id={resource.slug}
      className="resource-entry scroll-mt-28 flex h-full flex-col rounded-xl border border-stone-200 bg-white p-6"
    >
      <div className="flex items-center justify-between">
        <Badge tone={resource.type === "Policy" ? "coral" : resource.type === "Toolkit" ? "amber" : "green"}>
          {resource.type}
        </Badge>
        <span className="text-xs text-stone-400">PDF</span>
      </div>
      <h2 className="mt-5 text-xl font-bold leading-7 text-ink">{resource.title}</h2>
      <p className="mt-3 text-sm leading-7 text-stone-600">{resource.description}</p>
      <p className="mt-4 text-xs text-stone-400">Published {formatDate(resource.publishedAt)}</p>
      <button
        onClick={() => void get()}
        disabled={state === "loading"}
        className="mt-auto inline-flex min-h-11 items-center justify-center gap-2 rounded-lg border border-stone-300 pt-0 text-xs font-bold text-brand-action transition-colors hover:border-brand-action hover:bg-canvas disabled:opacity-50"
      >
        <Download className="h-4 w-4" />
        {state === "loading"
          ? "Preparing PDF…"
          : state === "done"
            ? "Download again"
            : state === "error"
              ? "Try download again"
              : "Download publication"}
      </button>
    </article>
  );
}

export function ResourcesPage() {
  const { data } = useCms();
  const [query, setQuery] = useState("");
  const [type, setType] = useState("All");
  const types = ["All", ...new Set(data.resources.map((item) => item.type))];
  const filtered = data.resources.filter(
    (item) =>
      (type === "All" || item.type === type) &&
      `${item.title} ${item.description}`.toLowerCase().includes(query.toLowerCase()),
  );
  return (
    <>
      <Seo
        title="Resources & Publications"
        description="Download annual report templates, research, policy documents and practical child safeguarding publications."
      />
      <PageHero
        eyebrow="Knowledge hub"
        title="Resources for safer, stronger practice"
        text="Explore downloadable demonstration publications. Uploaded PDFs and generated documents are real files you can save, print and adapt."
        image={photos.desk}
      />
      <section className="section-space-sm">
        <Container>
          <div className="filter-toolbar flex flex-col gap-3 rounded-xl bg-canvas p-4 sm:flex-row">
            <div className="relative flex-1">
              <Search className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-stone-400" />
              <input
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Search publications…"
                className="h-12 w-full rounded-lg border border-stone-200 bg-white pl-11 pr-4 text-sm outline-none focus:border-brand-action"
                aria-label="Search resources"
              />
            </div>
            <select
              value={type}
              onChange={(event) => setType(event.target.value)}
              className="h-12 rounded-lg border border-stone-200 bg-white px-4 text-sm font-semibold text-stone-700 outline-none focus:border-brand-action"
              aria-label="Filter resource type"
            >
              {types.map((item) => (
                <option key={item} value={item}>
                  {item === "All" ? "All publication types" : item}
                </option>
              ))}
            </select>
          </div>
          <div className="mt-8 flex items-center justify-between">
            <p className="text-sm text-stone-500">
              Showing <strong className="text-stone-800">{filtered.length}</strong> publications
            </p>
            {(query || type !== "All") && (
              <button
                onClick={() => {
                  setQuery("");
                  setType("All");
                }}
                className="flex items-center gap-1 text-xs font-bold text-brand-action"
              >
                <X className="h-3.5 w-3.5" />
                Clear filters
              </button>
            )}
          </div>
          {filtered.length ? (
            <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {filtered.map((resource) => (
                <ResourceItem key={resource.id} resource={resource} />
              ))}
            </div>
          ) : (
            <div className="mt-6">
              <EmptyState
                title="No publications found"
                text="Try another search term or resource category."
              />
            </div>
          )}
          <p className="mt-8 text-xs leading-6 text-stone-500">
            Demonstration documents are generated from the editable CMS content. Review legal, technical and
            contextual accuracy before organisational use.
          </p>
        </Container>
      </section>
    </>
  );
}

export function GalleryPage() {
  const { data } = useCms();
  const [selected, setSelected] = useState<{ album: number; image: number } | null>(null);
  const album = selected ? data.galleries[selected.album] : null;
  const image = album && selected ? album.images[selected.image] : null;
  return (
    <>
      <Seo
        title="Photo Gallery"
        description="Illustrative education, community and climate action photo albums."
      />
      <PageHero
        eyebrow="Gallery"
        title="Moments of learning and collective action"
        text="Curated albums use stock photography in this demonstration. Real organisational images require documented consent and safeguarding review."
        image={photos.students}
      />
      <section className="section-space-sm">
        <Container>
          <DemoNotice>
            Stock photography only. Captions do not describe verified ChildVoice activities.
          </DemoNotice>
          <div className="mt-10 space-y-16">
            {data.galleries.map((gallery, albumIndex) => (
              <article key={gallery.id}>
                <div className="mb-6 flex items-end justify-between">
                  <div>
                    <Badge>{gallery.images.length} photographs</Badge>
                    <h2 className="mt-3 text-2xl font-semibold tracking-[-0.03em] text-ink">
                      {gallery.title}
                    </h2>
                    <p className="mt-2 max-w-2xl text-sm leading-6 text-stone-600">{gallery.description}</p>
                  </div>
                </div>
                <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                  {gallery.images.map((item, imageIndex) => (
                    <button
                      key={`${item.url}-${imageIndex}`}
                      onClick={() => setSelected({ album: albumIndex, image: imageIndex })}
                      className="group relative aspect-[4/3] overflow-hidden rounded-lg text-left"
                    >
                      <ImageWithFallback
                        src={item.url}
                        alt={item.alt}
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                      <span className="absolute inset-x-0 bottom-0 bg-deep/75 p-3 text-xs font-medium text-white opacity-0 transition-opacity group-hover:opacity-100">
                        {item.caption}
                      </span>
                    </button>
                  ))}
                </div>
              </article>
            ))}
          </div>
          {!data.galleries.length && <EmptyState title="No published albums" />}
        </Container>
      </section>
      <Modal
        open={Boolean(selected && image)}
        onClose={() => setSelected(null)}
        title={album?.title ?? "Gallery"}
        wide
      >
        {image && album && selected && (
          <div>
            <ImageWithFallback
              src={image.url}
              alt={image.alt}
              className="max-h-[65vh] w-full rounded-lg object-contain bg-stone-100"
            />
            <div className="mt-4 flex items-center justify-between gap-4">
              <p className="text-sm text-stone-600">{image.caption}</p>
              <div className="flex gap-2">
                <button
                  className="rounded-full border p-2"
                  aria-label="Previous image"
                  onClick={() =>
                    setSelected({
                      album: selected.album,
                      image: (selected.image - 1 + album.images.length) % album.images.length,
                    })
                  }
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
                <button
                  className="rounded-full border p-2"
                  aria-label="Next image"
                  onClick={() =>
                    setSelected({ album: selected.album, image: (selected.image + 1) % album.images.length })
                  }
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        )}
      </Modal>
    </>
  );
}

export function CmsPage({ fixedSlug }: { fixedSlug?: string }) {
  const { slug: routeSlug } = useParams();
  const { data } = useCms();
  const slug = fixedSlug ?? routeSlug;
  const page = data.pages.find((item) => item.slug === slug);
  if (!page) return <NotFoundPage />;
  return (
    <>
      <Seo
        title={page.seoTitle || page.title}
        description={page.seoDescription || page.excerpt}
        image={page.image}
      />
      <PageHero eyebrow="ChildVoice Bangladesh" title={page.title} text={page.excerpt} image={page.image} />
      <section className="section-space-sm">
        <Container>
          <div className="mx-auto max-w-4xl">
            <SafeHtml html={page.body} />
            <div className="mt-12 rounded-xl bg-canvas p-6">
              <h2 className="font-bold text-ink">Need clarification?</h2>
              <p className="mt-2 text-sm leading-6 text-stone-600">
                Contact the team without including sensitive information about a child in your message.
              </p>
              <div className="mt-4">
                <ButtonLink to="/contact" variant="outline" arrow>
                  Contact us
                </ButtonLink>
              </div>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}

export function NotFoundPage() {
  return (
    <>
      <Seo title="Page Not Found" />
      <section className="flex min-h-[65vh] items-center bg-canvas">
        <Container>
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-sm font-extrabold uppercase tracking-[.2em] text-brand-action">
              404 · Page not found
            </p>
            <h1 className="mt-5 text-4xl font-semibold tracking-[-0.04em] text-ink sm:text-5xl">
              This page is not available.
            </h1>
            <p className="mt-5 text-base leading-7 text-stone-600">
              It may have been moved, unpublished or the address may be incorrect. Try the homepage or search
              published content from the navigation.
            </p>
            <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
              <ButtonLink to="/" arrow>
                Return home
              </ButtonLink>
              <ButtonLink to="/contact" variant="outline">
                Contact us
              </ButtonLink>
            </div>
            <Link to="/news" className="mt-6 inline-block text-sm font-bold text-brand-action">
              Browse latest articles
            </Link>
          </div>
        </Container>
      </section>
    </>
  );
}
