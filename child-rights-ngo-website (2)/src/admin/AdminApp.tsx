import { AnimatePresence, motion } from "framer-motion";
import {
  BookOpen,
  CalendarDays,
  ChevronRight,
  Database,
  ExternalLink,
  FileText,
  FolderKanban,
  HeartHandshake,
  Image as ImageIcon,
  Images,
  LayoutDashboard,
  LockKeyhole,
  LogOut,
  Mail,
  Menu,
  Newspaper,
  Quote,
  ScrollText,
  Settings,
  ShieldCheck,
  Target,
  UserPlus,
  UsersRound,
  X,
} from "lucide-react";
import { useState, type FormEvent, type ReactNode } from "react";
import { Link, Navigate, NavLink, Route, Routes, useLocation, useParams } from "react-router-dom";
import { FormAlert, inputClass } from "../components/forms";
import { Seo } from "../components/PublicLayout";
import { Button, Logo } from "../components/ui";
import { useCms } from "../context/CmsContext";
import type { CollectionName, Role } from "../types";
import CollectionManager from "./CollectionManager";
import Dashboard from "./Dashboard";
import { MessageManager, VolunteerManager } from "./InboxManager";
import MediaManager from "./MediaManager";
import { ActivityLogs, SettingsManager, UserManager } from "./SettingsUsers";

const roleNames: Record<Role, string> = {
  super_admin: "Super Admin",
  admin: "Admin",
  editor: "Editor",
  author: "Author",
};
interface ModuleLink {
  label: string;
  path: string;
  icon: typeof FileText;
  collection: CollectionName;
}
const contentLinks: ModuleLink[] = [
  { label: "Pages", path: "/admin/content/pages", icon: FileText, collection: "pages" },
  { label: "News & Articles", path: "/admin/content/news", icon: Newspaper, collection: "news" },
  { label: "Projects", path: "/admin/content/projects", icon: FolderKanban, collection: "projects" },
  { label: "Events", path: "/admin/content/events", icon: CalendarDays, collection: "events" },
  { label: "Success Stories", path: "/admin/content/stories", icon: Quote, collection: "stories" },
  { label: "Focus Areas", path: "/admin/content/focus", icon: Target, collection: "focus" },
  { label: "Team", path: "/admin/content/team", icon: UsersRound, collection: "team" },
  { label: "Partners", path: "/admin/content/partners", icon: HeartHandshake, collection: "partners" },
  {
    label: "Beneficiaries",
    path: "/admin/content/beneficiaries",
    icon: UsersRound,
    collection: "beneficiaries",
  },
  { label: "Resources", path: "/admin/content/resources", icon: BookOpen, collection: "resources" },
  { label: "Galleries", path: "/admin/content/galleries", icon: Images, collection: "galleries" },
];

function AdminLogin() {
  const { login } = useCms();
  const [email, setEmail] = useState("admin@childvoice.example");
  const [password, setPassword] = useState("DemoAdmin!2026");
  const [show, setShow] = useState(false);
  const [state, setState] = useState<"idle" | "loading" | "error">("idle");
  const [error, setError] = useState("");
  const submit = async (event: FormEvent) => {
    event.preventDefault();
    setState("loading");
    setError("");
    try {
      await login(email, password);
    } catch (reason) {
      setState("error");
      setError(reason instanceof Error ? reason.message : "Sign in failed.");
    }
  };
  const accounts = [
    { label: "Super Admin", email: "admin@childvoice.example", password: "DemoAdmin!2026" },
    { label: "Editor", email: "editor@childvoice.example", password: "DemoEditor!2026" },
    { label: "Author", email: "author@childvoice.example", password: "DemoAuthor!2026" },
  ];
  return (
    <div className="min-h-screen bg-canvas lg:grid lg:grid-cols-[.85fr_1.15fr]">
      <Seo title="Admin Login" description="Protected ChildVoice content management login." />
      <section className="relative hidden overflow-hidden bg-navy p-12 text-white lg:flex lg:flex-col lg:justify-between">
        <div className="inline-flex self-start">
          <Logo light />
        </div>
        <div className="relative z-10 max-w-lg">
          <p className="text-xs font-extrabold uppercase tracking-[.2em] text-sky-200">ChildVoice CMS</p>
          <h1 className="mt-5 text-5xl font-semibold leading-[1.1] tracking-[-0.045em]">
            One platform.
            <br />
            Every story handled with care.
          </h1>
          <p className="mt-6 text-base leading-8 text-white/65">
            Publish useful content, coordinate programmes and protect private submissions through role-based
            administration.
          </p>
        </div>
        <div className="relative z-10 flex items-center gap-3 text-xs text-white/50">
          <ShieldCheck className="h-5 w-5 text-sky-200" />
          Safeguarding-aware by design
        </div>
        <div className="absolute -bottom-32 -right-32 h-[500px] w-[500px] rounded-full border-[90px] border-white/5" />
      </section>
      <main className="flex items-center justify-center px-5 py-12 sm:px-10">
        <div className="w-full max-w-md">
          <div className="mb-10 lg:hidden">
            <Logo />
          </div>
          <p className="text-xs font-extrabold uppercase tracking-[.18em] text-brand-action">
            Protected administration
          </p>
          <h2 className="mt-3 text-3xl font-semibold tracking-[-0.04em] text-stone-900">
            Sign in to your workspace
          </h2>
          <p className="mt-3 text-sm leading-6 text-stone-500">
            Use your assigned CMS account. Sessions expire after eight hours.
          </p>
          <form onSubmit={submit} className="mt-8 rounded-2xl border border-stone-200 bg-white p-6 shadow-sm">
            {state === "error" && (
              <div className="mb-5">
                <FormAlert type="error">{error}</FormAlert>
              </div>
            )}
            <label className="block text-sm font-semibold text-stone-700">
              Email address
              <input
                type="email"
                required
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                className={`${inputClass} mt-2`}
                autoComplete="username"
              />
            </label>
            <label className="mt-5 block text-sm font-semibold text-stone-700">
              Password
              <div className="relative mt-2">
                <input
                  type={show ? "text" : "password"}
                  required
                  value={password}
                  onChange={(event) => setPassword(event.target.value)}
                  className={`${inputClass} pr-16`}
                  autoComplete="current-password"
                />
                <button
                  type="button"
                  onClick={() => setShow(!show)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-xs font-bold text-brand-action"
                >
                  {show ? "Hide" : "Show"}
                </button>
              </div>
            </label>
            <Button type="submit" disabled={state === "loading"} className="mt-6 min-h-12 w-full">
              <LockKeyhole className="h-4 w-4" />
              {state === "loading" ? "Verifying…" : "Sign in securely"}
            </Button>
          </form>
          <div className="mt-6 rounded-xl border border-amber-200 bg-amber-50 p-4">
            <p className="text-xs font-bold text-amber-950">Browser-local demo accounts</p>
            <p className="mt-1 text-xs leading-5 text-amber-900">
              These credentials are for this demonstration only. Select a role to fill its credentials.
            </p>
            <div className="mt-3 flex flex-wrap gap-2">
              {accounts.map((account) => (
                <button
                  key={account.label}
                  onClick={() => {
                    setEmail(account.email);
                    setPassword(account.password);
                    setState("idle");
                  }}
                  className="rounded-full border border-amber-300 bg-white px-3 py-1.5 text-[11px] font-bold text-amber-900 hover:border-amber-500"
                >
                  {account.label}
                </button>
              ))}
            </div>
          </div>
          <p className="mt-5 text-xs leading-5 text-stone-400">
            This self-contained build uses salted password hashes and IndexedDB in your browser. Production
            deployment requires server-side authentication, authorization, encrypted transport and managed
            backups.
          </p>
          <Link to="/" className="mt-6 inline-flex items-center gap-2 text-xs font-bold text-brand-action">
            ← Return to public website
          </Link>
        </div>
      </main>
    </div>
  );
}

function AccessDenied() {
  return (
    <div className="rounded-xl border border-amber-200 bg-amber-50 p-8 text-center">
      <LockKeyhole className="mx-auto h-8 w-8 text-amber-700" />
      <h1 className="mt-4 text-xl font-bold text-amber-950">Access restricted</h1>
      <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-amber-900">
        Your current role does not include this module. Contact a Super Admin if your responsibilities have
        changed.
      </p>
      <Link to="/admin" className="mt-5 inline-block text-sm font-bold text-amber-950 underline">
        Return to overview
      </Link>
    </div>
  );
}
function Gate({ collection, children }: { collection: CollectionName; children: ReactNode }) {
  const { can } = useCms();
  return can(collection) ? children : <AccessDenied />;
}
function CollectionRoute() {
  const { collection } = useParams();
  return (
    <Gate collection={collection as CollectionName}>
      <CollectionManager key={collection} />
    </Gate>
  );
}
function SettingsGate() {
  const { session } = useCms();
  return session && ["super_admin", "admin"].includes(session.role) ? <SettingsManager /> : <AccessDenied />;
}

function AdminShell() {
  const { session, logout, can } = useCms();
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();
  const links = contentLinks.filter((link) => can(link.collection));
  const privateLinks: ModuleLink[] = [
    { label: "Volunteers", path: "/admin/volunteers", icon: UserPlus, collection: "volunteers" },
    { label: "Messages", path: "/admin/messages", icon: Mail, collection: "messages" },
  ];
  const systemLinks: ModuleLink[] = [
    { label: "Activity Logs", path: "/admin/logs", icon: ScrollText, collection: "logs" },
    { label: "User Management", path: "/admin/users", icon: UsersRound, collection: "users" },
  ];
  const navLink = (item: { label: string; path: string; icon: typeof FileText }) => (
    <NavLink
      key={item.path}
      to={item.path}
      onClick={() => setMobileOpen(false)}
      className={({ isActive }) =>
        `flex items-center gap-3 rounded-lg px-3 py-2.5 text-[13px] font-semibold transition-colors ${isActive ? "bg-brand-soft text-brand-action" : "text-stone-600 hover:bg-stone-100 hover:text-stone-900"}`
      }
    >
      <item.icon className="h-[17px] w-[17px] shrink-0" />
      <span className="flex-1">{item.label}</span>
      <ChevronRight className="h-3 w-3 opacity-30" />
    </NavLink>
  );
  const sidebar = (
    <div className="flex h-full flex-col">
      <div className="flex h-[76px] items-center justify-between border-b px-5">
        <Link to="/admin">
          <Logo />
        </Link>
        <button
          onClick={() => setMobileOpen(false)}
          className="rounded p-2 lg:hidden"
          aria-label="Close admin navigation"
        >
          <X className="h-5 w-5" />
        </button>
      </div>
      <nav className="flex-1 overflow-y-auto px-3 py-5" aria-label="Admin navigation">
        <NavLink
          to="/admin"
          end
          onClick={() => setMobileOpen(false)}
          className={({ isActive }) =>
            `flex items-center gap-3 rounded-lg px-3 py-2.5 text-[13px] font-semibold ${isActive ? "bg-brand-soft text-brand-action" : "text-stone-600 hover:bg-stone-100"}`
          }
        >
          <LayoutDashboard className="h-[17px] w-[17px]" />
          Overview
        </NavLink>
        <p className="mb-2 mt-6 px-3 text-[9px] font-extrabold uppercase tracking-[.18em] text-stone-400">
          Content management
        </p>
        {links.map(navLink)}
        {can("media") && navLink({ label: "Media Library", path: "/admin/media", icon: ImageIcon })}
        <p className="mb-2 mt-6 px-3 text-[9px] font-extrabold uppercase tracking-[.18em] text-stone-400">
          Private inboxes
        </p>
        {privateLinks.filter((link) => can(link.collection)).map(navLink)}
        {!privateLinks.some((link) => can(link.collection)) && (
          <p className="px-3 text-xs leading-5 text-stone-400">Restricted to Admin roles</p>
        )}
        <p className="mb-2 mt-6 px-3 text-[9px] font-extrabold uppercase tracking-[.18em] text-stone-400">
          System
        </p>
        {session &&
          ["super_admin", "admin"].includes(session.role) &&
          navLink({ label: "Website Settings", path: "/admin/settings", icon: Settings })}
        {systemLinks.filter((link) => can(link.collection)).map(navLink)}
      </nav>
      <div className="border-t p-4">
        <div className="flex items-center gap-3">
          <span className="flex h-9 w-9 items-center justify-center rounded-full bg-navy text-xs font-bold text-white">
            {session?.name
              .split(" ")
              .map((word) => word[0])
              .join("")
              .slice(0, 2)}
          </span>
          <div className="min-w-0 flex-1">
            <p className="truncate text-xs font-bold text-stone-800">{session?.name}</p>
            <p className="mt-0.5 text-[10px] text-stone-400">{session ? roleNames[session.role] : ""}</p>
          </div>
          <button
            onClick={() => void logout()}
            className="rounded p-2 text-stone-400 hover:bg-red-50 hover:text-red-600"
            aria-label="Sign out"
          >
            <LogOut className="h-4 w-4" />
          </button>
        </div>
      </div>
    </div>
  );
  return (
    <div className="cms-workspace min-h-screen bg-canvas">
      <Seo title="Admin Dashboard" />
      <aside className="fixed inset-y-0 left-0 z-40 hidden w-[270px] border-r bg-white lg:block">
        {sidebar}
      </aside>
      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileOpen(false)}
              className="fixed inset-0 z-50 bg-black/40 lg:hidden"
            />
            <motion.aside
              initial={{ x: -280 }}
              animate={{ x: 0 }}
              exit={{ x: -280 }}
              className="fixed inset-y-0 left-0 z-[60] w-[280px] bg-white lg:hidden"
            >
              {sidebar}
            </motion.aside>
          </>
        )}
      </AnimatePresence>
      <div className="lg:pl-[270px]">
        <header className="sticky top-0 z-30 flex h-[68px] items-center justify-between border-b bg-white/95 px-4 backdrop-blur sm:px-6">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setMobileOpen(true)}
              className="rounded-lg p-2 hover:bg-stone-100 lg:hidden"
              aria-label="Open admin navigation"
            >
              <Menu className="h-5 w-5" />
            </button>
            <div>
              <p className="text-[10px] font-bold uppercase tracking-wider text-stone-400">ChildVoice CMS</p>
              <p className="mt-0.5 text-xs font-semibold text-stone-700">
                {location.pathname.replace(/\/+$/, "") === "/admin"
                  ? "Overview"
                  : location.pathname.replace(/\/+$/, "").split("/").pop()?.replace(/-/g, " ")}
              </p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <span className="hidden items-center gap-1.5 text-[10px] font-semibold text-stone-400 sm:flex">
              <Database className="h-3.5 w-3.5" />
              Local CMS · IndexedDB
            </span>
            <Link
              to="/"
              target="_blank"
              className="inline-flex items-center gap-2 rounded-lg border border-stone-200 px-3 py-2 text-xs font-bold text-stone-600 hover:border-brand-action hover:text-brand-action"
            >
              View website
              <ExternalLink className="h-3.5 w-3.5" />
            </Link>
          </div>
        </header>
        <main className="mx-auto max-w-[1500px] p-4 sm:p-6 lg:p-8">
          <Routes>
            <Route index element={<Dashboard />} />
            <Route path="dashboard" element={<Dashboard />} />
            <Route path="login" element={<Navigate to="/admin" replace />} />
            <Route path="content/:collection" element={<CollectionRoute />} />
            <Route
              path="media"
              element={
                <Gate collection="media">
                  <MediaManager />
                </Gate>
              }
            />
            <Route
              path="volunteers"
              element={
                <Gate collection="volunteers">
                  <VolunteerManager />
                </Gate>
              }
            />
            <Route
              path="messages"
              element={
                <Gate collection="messages">
                  <MessageManager />
                </Gate>
              }
            />
            <Route path="settings" element={<SettingsGate />} />
            <Route
              path="users"
              element={
                <Gate collection="users">
                  <UserManager />
                </Gate>
              }
            />
            <Route
              path="logs"
              element={
                <Gate collection="logs">
                  <ActivityLogs />
                </Gate>
              }
            />
            <Route path="*" element={<Navigate to="/admin" replace />} />
          </Routes>
        </main>
        <footer className="mx-auto flex max-w-[1500px] flex-col gap-2 px-6 pb-6 text-[10px] text-stone-400 sm:flex-row sm:justify-between">
          <span>ChildVoice Bangladesh · Demonstration administration platform</span>
          <span>Role-based access · Audit logging · Browser-persistent content</span>
        </footer>
      </div>
    </div>
  );
}

export default function AdminApp() {
  const { session } = useCms();
  return session ? <AdminShell /> : <AdminLogin />;
}
