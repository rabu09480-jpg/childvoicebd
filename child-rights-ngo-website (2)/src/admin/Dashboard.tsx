import {
  ArrowRight,
  CalendarDays,
  FileEdit,
  FileText,
  FolderKanban,
  Mail,
  Newspaper,
  Users,
} from "lucide-react";
import { Link } from "react-router-dom";
import { Badge, EmptyState } from "../components/ui";
import { useCms } from "../context/CmsContext";
import { formatDate, formatDateTime } from "../lib/utils";

export default function Dashboard() {
  const { data, session, can } = useCms();
  const drafts =
    data.news.filter((item) => item.status === "draft").length +
    data.pages.filter((item) => item.status === "draft").length +
    data.events.filter((item) => item.status === "draft").length;
  const upcoming = data.events
    .filter((item) => +new Date(item.startAt) >= Date.now())
    .sort((a, b) => +new Date(a.startAt) - +new Date(b.startAt));
  const stats = [
    {
      label: "Published articles",
      value: data.news.filter((item) => item.status === "published").length,
      icon: Newspaper,
      path: "/admin/content/news",
    },
    { label: "Projects", value: data.projects.length, icon: FolderKanban, path: "/admin/content/projects" },
    { label: "Draft content", value: drafts, icon: FileEdit, path: "/admin/content/news" },
    { label: "Media files", value: data.media.length, icon: FileText, path: "/admin/media" },
    ...(can("volunteers")
      ? [
          {
            label: "New volunteer applications",
            value: data.volunteers.filter((item) => item.status === "New").length,
            icon: Users,
            path: "/admin/volunteers",
          },
        ]
      : []),
    ...(can("messages")
      ? [
          {
            label: "Unread messages",
            value: data.messages.filter((item) => item.status === "New").length,
            icon: Mail,
            path: "/admin/messages",
          },
        ]
      : []),
  ];
  const recent = [
    ...data.news.map((item) => ({
      id: item.id,
      title: item.title,
      type: "Article",
      updatedAt: item.updatedAt,
      path: "/admin/content/news",
    })),
    ...data.projects.map((item) => ({
      id: item.id,
      title: item.title,
      type: "Project",
      updatedAt: item.updatedAt,
      path: "/admin/content/projects",
    })),
    ...data.pages.map((item) => ({
      id: item.id,
      title: item.title,
      type: "Page",
      updatedAt: item.updatedAt,
      path: "/admin/content/pages",
    })),
    ...data.events.map((item) => ({
      id: item.id,
      title: item.title,
      type: "Event",
      updatedAt: item.updatedAt,
      path: "/admin/content/events",
    })),
  ]
    .sort((a, b) => +new Date(b.updatedAt) - +new Date(a.updatedAt))
    .slice(0, 6);
  const categories = [...new Set(data.news.map((item) => item.category))]
    .map((category) => ({ category, count: data.news.filter((item) => item.category === category).length }))
    .sort((a, b) => b.count - a.count)
    .slice(0, 6);
  const max = Math.max(1, ...categories.map((item) => item.count));
  return (
    <div>
      <div className="rounded-2xl bg-navy p-6 text-white sm:p-8">
        <p className="text-xs font-bold uppercase tracking-[.16em] text-sky-200">Overview dashboard</p>
        <h1 className="mt-3 text-2xl font-semibold tracking-[-0.03em] sm:text-3xl">
          Welcome back, {session?.name}
        </h1>
        <p className="mt-3 max-w-2xl text-sm leading-6 text-white/65">
          Manage public content, review authorised submissions and keep a clear audit trail. Changes save to
          the shared CMS and update public views immediately.
        </p>
        <div className="mt-5 flex flex-wrap gap-3">
          <Link
            to="/admin/content/news"
            className="inline-flex items-center gap-2 rounded-lg bg-white px-4 py-2.5 text-xs font-bold text-navy hover:bg-sky-50"
          >
            Write an article
            <ArrowRight className="h-4 w-4" />
          </Link>
          <Link
            to="/"
            target="_blank"
            className="inline-flex items-center gap-2 rounded-lg border border-white/20 px-4 py-2.5 text-xs font-bold text-white"
          >
            View public website
          </Link>
        </div>
      </div>
      <div className="mt-6 grid grid-cols-2 gap-3 sm:gap-4 xl:grid-cols-3">
        {stats.map((stat) => (
          <Link
            key={stat.label}
            to={stat.path}
            className="cms-stat group rounded-xl border bg-white p-4 sm:p-5 transition-colors hover:border-brand-action/40"
          >
            <div className="flex items-center justify-between">
              <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-brand-soft text-brand-action">
                <stat.icon className="h-5 w-5" />
              </span>
              <ArrowRight className="h-4 w-4 text-stone-300 transition-transform group-hover:translate-x-1 group-hover:text-brand-action" />
            </div>
            <p className="mt-5 text-3xl font-semibold tracking-[-0.04em] text-stone-900">{stat.value}</p>
            <p className="mt-1 text-xs font-semibold text-stone-500">{stat.label}</p>
          </Link>
        ))}
      </div>
      <div className="mt-6 grid grid-cols-1 gap-6 xl:grid-cols-[minmax(0,1.2fr)_minmax(0,.8fr)]">
        <section className="min-w-0 rounded-xl border bg-white">
          <div className="flex items-center justify-between border-b p-5">
            <div>
              <h2 className="font-bold text-stone-800">Recently updated content</h2>
              <p className="mt-1 text-xs text-stone-400">Across articles, projects, pages and events</p>
            </div>
          </div>
          {recent.length ? (
            <div className="divide-y">
              {recent.map((item) => (
                <Link
                  key={`${item.type}-${item.id}`}
                  to={item.path}
                  className="flex items-center gap-4 p-4 hover:bg-stone-50"
                >
                  <Badge tone="gray">{item.type}</Badge>
                  <span className="min-w-0 flex-1 truncate text-sm font-semibold text-stone-700">
                    {item.title}
                  </span>
                  <time className="hidden text-xs text-stone-400 sm:block">
                    {formatDateTime(item.updatedAt)}
                  </time>
                </Link>
              ))}
            </div>
          ) : (
            <div className="p-5">
              <EmptyState />
            </div>
          )}
        </section>
        <section className="rounded-xl border bg-white p-5">
          <h2 className="font-bold text-stone-800">Editorial categories</h2>
          <p className="mt-1 text-xs text-stone-400">Article records by category</p>
          <div className="mt-6 space-y-4">
            {categories.map((item) => (
              <div key={item.category}>
                <div className="mb-1.5 flex justify-between text-xs">
                  <span className="font-semibold text-stone-600">{item.category}</span>
                  <span className="text-stone-400">{item.count}</span>
                </div>
                <div className="h-2 overflow-hidden rounded-full bg-stone-100">
                  <div
                    className="h-full rounded-full bg-brand-action"
                    style={{ width: `${(item.count / max) * 100}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
      <div className="mt-6 grid gap-6 xl:grid-cols-2">
        <section className="rounded-xl border bg-white p-5">
          <div className="flex items-center justify-between">
            <h2 className="font-bold text-stone-800">Next events</h2>
            <Link to="/admin/content/events" className="text-xs font-bold text-brand-action">
              Manage events
            </Link>
          </div>
          <div className="mt-4 space-y-3">
            {upcoming.slice(0, 3).map((event) => (
              <div key={event.id} className="flex gap-3 rounded-lg bg-stone-50 p-3">
                <CalendarDays className="mt-0.5 h-4 w-4 shrink-0 text-brand-action" />
                <div>
                  <p className="text-sm font-semibold text-stone-700">{event.title}</p>
                  <p className="mt-1 text-xs text-stone-400">
                    {formatDate(event.startAt)} · {event.location}
                  </p>
                </div>
              </div>
            ))}
            {!upcoming.length && (
              <p className="py-6 text-center text-xs text-stone-400">No upcoming events.</p>
            )}
          </div>
        </section>
        {can("logs") ? (
          <section className="rounded-xl border bg-white p-5">
            <div className="flex items-center justify-between">
              <h2 className="font-bold text-stone-800">Latest activity</h2>
              <Link to="/admin/logs" className="text-xs font-bold text-brand-action">
                Full audit log
              </Link>
            </div>
            <div className="mt-4 space-y-4">
              {[...data.logs]
                .sort((a, b) => +new Date(b.createdAt) - +new Date(a.createdAt))
                .slice(0, 4)
                .map((log) => (
                  <div key={log.id} className="border-l-2 border-stone-200 pl-3">
                    <p className="text-xs font-semibold text-stone-700">
                      {log.userName} · {log.action}
                    </p>
                    <p className="mt-1 text-xs text-stone-400">
                      {log.collection} · {log.detail}
                    </p>
                  </div>
                ))}
            </div>
          </section>
        ) : (
          <section className="rounded-xl border bg-canvas p-5">
            <h2 className="font-bold text-stone-800">Your publishing access</h2>
            <p className="mt-3 text-sm leading-6 text-stone-600">
              Your role is <strong>{session?.role.replace("_", " ")}</strong>. Use the modules available in
              the sidebar. Authors’ articles return to draft when saved, ready for editorial review.
            </p>
          </section>
        )}
      </div>
    </div>
  );
}
