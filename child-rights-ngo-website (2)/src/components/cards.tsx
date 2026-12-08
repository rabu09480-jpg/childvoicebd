import { ArrowUpRight, CalendarDays, Clock, MapPin, Users } from "lucide-react";
import { Link } from "react-router-dom";
import type { EventRecord, FocusRecord, NewsRecord, ProjectRecord } from "../types";
import { formatDate, formatDateTime } from "../lib/utils";
import { Badge, FeatureIcon, ImageWithFallback, InlineLink } from "./ui";

export function ProjectCard({ project }: { project: ProjectRecord }) {
  const tone = project.status === "Ongoing" ? "green" : project.status === "Upcoming" ? "amber" : "gray";
  return (
    <article className="project-card group flex h-full flex-col overflow-hidden rounded-xl border border-stone-200 bg-white">
      <Link
        to={`/projects/${project.slug}`}
        aria-label={`Explore ${project.title}`}
        className="relative block aspect-[1.65] overflow-hidden bg-stone-100"
      >
        <ImageWithFallback
          src={project.image}
          alt={project.imageAlt}
          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
        />
        <span className={`project-status project-status-${tone}`}>
          <i aria-hidden="true" />
          {project.status}
        </span>
      </Link>
      <div className="flex flex-1 flex-col p-6">
        <p className="text-[11px] font-extrabold uppercase tracking-[0.15em] text-brand-action">
          {project.focus}
        </p>
        <h3 className="mt-2.5 text-[23px] font-bold leading-7 tracking-[-0.035em] text-ink">
          <Link to={`/projects/${project.slug}`} className="hover:text-brand-action">
            {project.title}
          </Link>
        </h3>
        <p className="mt-3 line-clamp-3 text-sm leading-6 text-stone-600">{project.summary}</p>
        <div className="project-meta mt-5 space-y-2 border-t border-stone-200 pt-4 text-xs leading-5 text-stone-500">
          <p className="flex items-center gap-2">
            <MapPin className="h-3.5 w-3.5 text-brand-action" />
            {project.location}
          </p>
          <p className="flex items-center gap-2">
            <Users className="h-3.5 w-3.5 text-brand-action" />
            {project.target}
          </p>
        </div>
        <div className="mt-auto pt-5">
          <InlineLink to={`/projects/${project.slug}`}>Explore project</InlineLink>
        </div>
      </div>
    </article>
  );
}

export function NewsCard({ article, horizontal = false }: { article: NewsRecord; horizontal?: boolean }) {
  if (horizontal)
    return (
      <article className="group grid gap-5 border-b border-stone-200 py-6 first:pt-0 sm:grid-cols-[150px_1fr]">
        <Link
          to={`/news/${article.slug}`}
          className="block aspect-[4/3] overflow-hidden rounded-lg bg-stone-100"
        >
          <ImageWithFallback
            src={article.image}
            alt={article.imageAlt}
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
        </Link>
        <div>
          <div className="flex flex-wrap items-center gap-2 text-xs text-stone-500">
            <Badge tone="blue">{article.category}</Badge>
            <time dateTime={article.publishAt}>
              {formatDate(article.publishAt, { day: "numeric", month: "short", year: "numeric" })}
            </time>
          </div>
          <h3 className="mt-3 text-lg font-bold leading-6 text-ink">
            <Link to={`/news/${article.slug}`} className="hover:text-brand-action">
              {article.title}
            </Link>
          </h3>
          <p className="mt-2 line-clamp-2 text-sm leading-6 text-stone-500">{article.excerpt}</p>
        </div>
      </article>
    );
  return (
    <article className="group flex h-full flex-col">
      <Link
        to={`/news/${article.slug}`}
        className="block aspect-[16/10] overflow-hidden rounded-xl bg-stone-100"
      >
        <ImageWithFallback
          src={article.image}
          alt={article.imageAlt}
          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
      </Link>
      <div className="flex flex-1 flex-col pt-5">
        <div className="flex items-center gap-3 text-xs text-stone-500">
          <span className="font-bold text-brand-action">{article.category}</span>
          <span className="h-1 w-1 rounded-full bg-stone-300" />
          <time dateTime={article.publishAt}>
            {formatDate(article.publishAt, { day: "numeric", month: "short", year: "numeric" })}
          </time>
        </div>
        <h3 className="mt-3 text-xl font-bold leading-7 tracking-[-0.02em] text-ink">
          <Link to={`/news/${article.slug}`} className="hover:text-brand-action">
            {article.title}
          </Link>
        </h3>
        <p className="mt-3 line-clamp-3 text-sm leading-6 text-stone-600">{article.excerpt}</p>
        <div className="mt-auto pt-5">
          <InlineLink to={`/news/${article.slug}`}>Read article</InlineLink>
        </div>
      </div>
    </article>
  );
}

export function FocusCard({ area, index }: { area: FocusRecord; index: number }) {
  const colors = ["bg-brand-soft text-brand-action", "bg-sky-50 text-navy", "bg-amber-50 text-amber-700"];
  return (
    <Link
      to={`/focus-areas#${area.slug}`}
      className="focus-tile group flex h-full flex-col rounded-xl border border-stone-200 bg-white p-6"
    >
      <div className="flex items-center justify-between">
        <span
          className={`flex h-11 w-11 items-center justify-center rounded-lg ${colors[index % colors.length]}`}
        >
          <FeatureIcon name={area.icon} className="h-6 w-6" />
        </span>
        <span className="text-[11px] font-semibold tabular-nums tracking-widest text-stone-400">
          {String(area.order).padStart(2, "0")}
        </span>
      </div>
      <h3 className="mt-5 text-xl font-bold tracking-[-0.035em] text-ink">{area.title}</h3>
      <p className="mt-2 text-sm leading-6 text-stone-600">{area.summary}</p>
      <span className="mt-auto flex items-center justify-between pt-5 text-xs font-bold text-brand-action">
        Learn about our approach
        <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
      </span>
    </Link>
  );
}

export function EventCard({ event, embedded = false }: { event: EventRecord; embedded?: boolean }) {
  const date = new Date(event.startAt);
  const past = date.getTime() < Date.now();
  return (
    <article
      className={
        embedded
          ? "event-inline"
          : "event-card group grid h-full overflow-hidden rounded-xl border border-stone-200 bg-white sm:grid-cols-[87px_1fr]"
      }
    >
      <div
        className={`event-date flex items-center gap-1.5 px-5 py-4 sm:flex-col sm:justify-center sm:py-6 ${past ? "bg-stone-100 text-stone-500" : "bg-brand-soft text-brand-action"}`}
      >
        <span className="text-3xl font-bold tracking-[-0.05em]">{date.getDate()}</span>
        <span className="text-xs font-extrabold uppercase tracking-[0.16em]">
          {date.toLocaleString("en", { month: "short" })}
        </span>
        <span className="hidden text-xs sm:block">{date.getFullYear()}</span>
      </div>
      <div className="event-copy p-5 sm:p-6">
        <div className="flex flex-wrap items-center gap-2">
          <Badge tone={past ? "gray" : "amber"}>{event.type}</Badge>
          {past && <span className="text-xs text-stone-400">Past activity</span>}
        </div>
        <h3 className="mt-3 text-lg font-bold leading-6 text-ink">{event.title}</h3>
        <p className="mt-2 line-clamp-2 text-sm leading-6 text-stone-600">{event.summary}</p>
        <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-xs text-stone-500">
          <span className="flex items-center gap-1.5">
            <Clock className="h-3.5 w-3.5" />
            {formatDateTime(event.startAt).split(", ").slice(-1)}
          </span>
          <span className="flex items-center gap-1.5">
            <MapPin className="h-3.5 w-3.5" />
            {event.location}
          </span>
        </div>
      </div>
    </article>
  );
}

export function EventMeta({ event }: { event: EventRecord }) {
  return (
    <div className="grid gap-4 rounded-xl bg-canvas p-5 text-sm sm:grid-cols-3">
      <div>
        <CalendarDays className="mb-2 h-5 w-5 text-brand-action" />
        <strong className="block text-ink">Date & time</strong>
        <span className="mt-1 block text-stone-500">{formatDateTime(event.startAt)}</span>
      </div>
      <div>
        <MapPin className="mb-2 h-5 w-5 text-brand-action" />
        <strong className="block text-ink">Location</strong>
        <span className="mt-1 block text-stone-500">{event.location}</span>
      </div>
      <div>
        <Users className="mb-2 h-5 w-5 text-brand-action" />
        <strong className="block text-ink">Capacity</strong>
        <span className="mt-1 block text-stone-500">{event.capacity} participants</span>
      </div>
    </div>
  );
}
