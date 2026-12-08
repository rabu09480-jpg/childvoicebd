import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  ChevronDown,
  Heart,
  Mail,
  MapPin,
  Menu,
  Phone,
  Search,
  ShieldCheck,
  X,
} from "lucide-react";
import { useEffect, useId, useMemo, useRef, useState, type FormEvent, type ReactNode } from "react";
import { Link, NavLink, Outlet, useLocation, useNavigate } from "react-router-dom";
import { usePublicCms as useCms } from "../context/CmsContext";
import { isEmail } from "../lib/utils";
import { Button, Container, Logo, Modal } from "./ui";
import SocialMark from "./SocialMark";

const aboutLinks = [
  { label: "About Us", to: "/about", text: "Who we are and how we work" },
  { label: "Our Story", to: "/about#story", text: "Our beginnings and approach" },
  { label: "Mission & Vision", to: "/mission-vision", text: "The future we work toward" },
  { label: "Core Values", to: "/about#values", text: "Principles that guide us" },
  { label: "Our Team", to: "/team", text: "Leadership and delivery team" },
];
const workLinks = [
  { label: "Our Focus Areas", to: "/focus-areas", text: "Nine connected areas of work" },
  { label: "Projects", to: "/projects", text: "Explore our project portfolio" },
  { label: "Success Stories", to: "/success-stories", text: "Community voices and learning" },
  { label: "Events & Activities", to: "/events", text: "Workshops, training and events" },
  { label: "Who We Support", to: "/beneficiaries", text: "Children, families and communities" },
  { label: "Resources", to: "/resources", text: "Reports, research and toolkits" },
  { label: "Photo Gallery", to: "/gallery", text: "Learning and community albums" },
];

function Dropdown({ label, links, active }: { label: string; links: typeof aboutLinks; active: boolean }) {
  const [hover, setHover] = useState(false);
  const [expanded, setExpanded] = useState(false);
  const host = useRef<HTMLDivElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const id = useId();
  const open = hover || expanded;
  const close = () => {
    setHover(false);
    setExpanded(false);
  };
  useEffect(() => {
    if (!open) return;
    const dismiss = (event: PointerEvent) => {
      if (!host.current?.contains(event.target as Node)) close();
    };
    const escape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        close();
        trigger.current?.focus();
      }
    };
    document.addEventListener("pointerdown", dismiss);
    document.addEventListener("keydown", escape);
    return () => {
      document.removeEventListener("pointerdown", dismiss);
      document.removeEventListener("keydown", escape);
    };
  }, [open]);
  return (
    <div
      ref={host}
      className="nav-dropdown"
      onPointerEnter={(event) => {
        if (event.pointerType === "mouse") setHover(true);
      }}
      onPointerLeave={close}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) close();
      }}
    >
      <button
        ref={trigger}
        className={`nav-link ${active ? "is-active" : ""}`}
        aria-expanded={open}
        aria-controls={id}
        onClick={() => {
          setHover(false);
          setExpanded(!expanded);
        }}
      >
        {label}
        <ChevronDown size={13} className={open ? "rotate-180" : ""} />
      </button>
      {open && (
        <div id={id} className="nav-flyout">
          {links.map((link) => (
            <Link key={link.label} to={link.to} onClick={close}>
              <strong>{link.label}</strong>
              <small>{link.text}</small>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}

function MobileNavigation({ close }: { close: () => void }) {
  return (
    <motion.nav
      id="mobile-navigation"
      aria-label="Mobile navigation"
      initial={{ opacity: 0, y: -5 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -5 }}
      transition={{ duration: 0.17 }}
      className="mobile-navigation"
    >
      <Link to="/" onClick={close}>
        Home
      </Link>
      {[
        { label: "About Us", items: aboutLinks },
        { label: "Our Work", items: workLinks },
      ].map((group) => (
        <details key={group.label}>
          <summary>
            {group.label}
            <ChevronDown size={16} />
          </summary>
          <div>
            {group.items.map((item) => (
              <Link key={item.label} to={item.to} onClick={close}>
                {item.label}
              </Link>
            ))}
          </div>
        </details>
      ))}
      <Link to="/news" onClick={close}>
        News &amp; Articles
      </Link>
      <Link to="/contact" onClick={close}>
        Contact Us
      </Link>
      <Link to="/get-involved" className="mobile-join" onClick={close}>
        <Heart size={16} />
        Get involved
      </Link>
    </motion.nav>
  );
}

interface SearchItem {
  title: string;
  type: string;
  to: string;
  text: string;
}
function SearchDialog({ open, onClose }: { open: boolean; onClose: () => void }) {
  const { data } = useCms();
  const [query, setQuery] = useState("");
  const input = useRef<HTMLInputElement>(null);
  const navigate = useNavigate();
  useEffect(() => {
    if (open) {
      setQuery("");
      setTimeout(() => input.current?.focus(), 120);
    }
  }, [open]);
  const items = useMemo<SearchItem[]>(
    () => [
      ...data.news.map((item) => ({
        title: item.title,
        type: "Article",
        to: `/news/${item.slug}`,
        text: item.excerpt,
      })),
      ...data.projects.map((item) => ({
        title: item.title,
        type: "Project",
        to: `/projects/${item.slug}`,
        text: item.summary,
      })),
      ...data.focus.map((item) => ({
        title: item.title,
        type: "Focus area",
        to: `/focus-areas#${item.slug}`,
        text: item.summary,
      })),
      ...data.events.map((item) => ({
        title: item.title,
        type: "Event",
        to: `/events#${item.slug}`,
        text: item.summary,
      })),
      ...data.resources.map((item) => ({
        title: item.title,
        type: "Resource",
        to: `/resources#${item.slug}`,
        text: item.description,
      })),
      ...data.pages.map((item) => ({
        title: item.title,
        type: "Page",
        to:
          item.slug === "privacy-policy" || item.slug === "child-safeguarding-policy"
            ? `/${item.slug}`
            : `/pages/${item.slug}`,
        text: item.excerpt,
      })),
    ],
    [data],
  );
  const results =
    query.trim().length > 1
      ? items
          .filter((item) =>
            `${item.title} ${item.text} ${item.type}`.toLowerCase().includes(query.toLowerCase()),
          )
          .slice(0, 8)
      : [];
  return (
    <Modal open={open} onClose={onClose} title="Search ChildVoice" wide>
      <div className="relative">
        <Search className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-stone-400" />
        <input
          ref={input}
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Search projects, articles, resources…"
          className="h-14 w-full rounded-xl border border-stone-300 bg-stone-50 pl-12 pr-4 text-base outline-none focus:border-brand-action focus:bg-white"
          aria-label="Search website"
        />
      </div>
      <div className="mt-4 min-h-[160px]">
        {query.trim().length < 2 ? (
          <p className="py-10 text-center text-sm text-stone-500">
            Type at least two characters to search published content.
          </p>
        ) : results.length ? (
          <div className="divide-y divide-stone-100">
            {results.map((item) => (
              <button
                key={`${item.type}-${item.to}`}
                onClick={() => {
                  navigate(item.to);
                  onClose();
                }}
                className="group flex w-full items-center gap-4 py-4 text-left"
              >
                <span className="w-20 shrink-0 text-[10px] font-extrabold uppercase tracking-wider text-brand-action">
                  {item.type}
                </span>
                <span className="flex-1">
                  <strong className="block text-sm text-stone-800 group-hover:text-brand-action">
                    {item.title}
                  </strong>
                  <span className="mt-1 line-clamp-1 block text-xs text-stone-500">{item.text}</span>
                </span>
                <ArrowRight className="h-4 w-4 text-stone-300 group-hover:text-brand-action" />
              </button>
            ))}
          </div>
        ) : (
          <p className="py-10 text-center text-sm text-stone-500">
            No published results for “{query}”. Try another keyword.
          </p>
        )}
      </div>
    </Modal>
  );
}

function Newsletter() {
  const { subscribe } = useCms();
  const [email, setEmail] = useState("");
  const [state, setState] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [message, setMessage] = useState("");
  const submit = async (event: FormEvent) => {
    event.preventDefault();
    if (!isEmail(email)) {
      setState("error");
      setMessage("Enter a valid email address.");
      return;
    }
    setState("loading");
    try {
      const result = await subscribe(email);
      setState("success");
      setMessage(result);
      setEmail("");
    } catch {
      setState("error");
      setMessage("We could not save your subscription. Please try again.");
    }
  };
  return (
    <form onSubmit={submit} noValidate>
      <label htmlFor="newsletter-email" className="text-sm font-bold text-white">
        News and learning, thoughtfully shared.
      </label>
      <div className="mt-3 flex rounded-lg bg-white p-1 focus-within:ring-2 focus-within:ring-brand">
        <input
          id="newsletter-email"
          type="email"
          value={email}
          onChange={(event) => {
            setEmail(event.target.value);
            setState("idle");
          }}
          placeholder="Your email address"
          className="min-w-0 flex-1 px-3 text-sm text-stone-800 outline-none"
        />
        <button
          disabled={state === "loading"}
          className="flex h-10 w-11 items-center justify-center rounded-md bg-brand-action text-white transition-colors hover:bg-brand-hover disabled:opacity-60"
          aria-label="Subscribe to newsletter"
        >
          <ArrowRight className="h-4 w-4" />
        </button>
      </div>
      {message && (
        <p
          className={`mt-2 text-xs ${state === "error" ? "text-red-200" : "text-emerald-200"}`}
          role="status"
        >
          {message}
        </p>
      )}
      <p className="mt-2 text-[11px] leading-5 text-white/65">
        Occasional updates only. Your address is stored privately and is never published.
      </p>
    </form>
  );
}

export function Seo({ title, description, image }: { title?: string; description?: string; image?: string }) {
  const { settings } = useCms();
  useEffect(() => {
    document.title = title ? `${title} | ${settings.orgName}` : settings.seoTitle;
    const setMeta = (selector: string, attribute: string, value: string) => {
      let element = document.head.querySelector<HTMLMetaElement>(selector);
      if (!element) {
        element = document.createElement("meta");
        const [key, keyValue] =
          attribute === "property"
            ? ["property", selector.match(/"(.+)"/)?.[1] ?? ""]
            : ["name", selector.match(/"(.+)"/)?.[1] ?? ""];
        element.setAttribute(key, keyValue);
        document.head.appendChild(element);
      }
      element.content = value;
    };
    setMeta('meta[name="description"]', "name", description || settings.seoDescription);
    setMeta('meta[property="og:title"]', "property", title || settings.seoTitle);
    setMeta('meta[property="og:description"]', "property", description || settings.seoDescription);
    if (image) setMeta('meta[property="og:image"]', "property", image);
  }, [title, description, image, settings]);
  return null;
}

export function PublicLayout() {
  const { settings } = useCms();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);
  const location = useLocation();
  useEffect(() => {
    if (!mobileOpen) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMobileOpen(false);
        menuButton.current?.focus();
      }
    };
    const closeOnResize = () => {
      if (window.innerWidth >= 1024) setMobileOpen(false);
    };
    window.addEventListener("keydown", closeOnEscape);
    window.addEventListener("resize", closeOnResize);
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener("keydown", closeOnEscape);
      window.removeEventListener("resize", closeOnResize);
    };
  }, [mobileOpen]);
  useEffect(() => {
    setMobileOpen(false);
    if (!location.hash) {
      window.scrollTo({ top: 0, behavior: "instant" });
      return;
    }
    const timer = window.setTimeout(() => {
      const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      document
        .getElementById(location.hash.slice(1))
        ?.scrollIntoView({ behavior: reduceMotion ? "instant" : "smooth" });
    }, 80);
    return () => window.clearTimeout(timer);
  }, [location.pathname, location.hash]);
  useEffect(() => {
    const listener = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key === "k") {
        event.preventDefault();
        setSearchOpen(true);
      }
    };
    window.addEventListener("keydown", listener);
    return () => window.removeEventListener("keydown", listener);
  }, []);
  const social = [
    { name: "Facebook", url: settings.socials.facebook },
    { name: "LinkedIn", url: settings.socials.linkedin },
    { name: "YouTube", url: settings.socials.youtube },
    { name: "Instagram", url: settings.socials.instagram },
  ];
  return (
    <div className="public-site min-h-screen bg-white text-stone-800">
      <a
        href="#main-content"
        className="fixed left-4 top-3 z-[200] -translate-y-20 rounded-md bg-white px-4 py-2 text-sm font-bold text-brand-action shadow-lg focus:translate-y-0"
      >
        Skip to content
      </a>
      <div className="utility-bar">
        <Container className="utility-inner">
          <p className="utility-motto">
            <Heart size={12} strokeWidth={1.6} aria-hidden="true" />
            {settings.tagline}
          </p>
          <Link to="/child-safeguarding-policy" className="utility-safety">
            <ShieldCheck size={13} />
            <span>
              <span className="hidden sm:inline">Report a </span>safeguarding concern
            </span>
            <ArrowUpRight size={12} />
          </Link>
        </Container>
      </div>
      <header className="site-header">
        <Container className="masthead">
          <Link to="/" aria-label={`${settings.orgName} home`}>
            <Logo />
          </Link>
          <nav aria-label="Main navigation">
            <NavLink to="/" end className="nav-link">
              Home
            </NavLink>
            <Dropdown
              label="About Us"
              links={aboutLinks}
              active={["/about", "/mission-vision", "/team"].includes(location.pathname)}
            />
            <Dropdown
              label="Our Work"
              links={workLinks}
              active={[
                "/focus-areas",
                "/projects",
                "/success-stories",
                "/events",
                "/beneficiaries",
                "/resources",
                "/gallery",
              ].some((path) => location.pathname.startsWith(path))}
            />
            <NavLink to="/news" className="nav-link">
              News
            </NavLink>
            <NavLink to="/contact" className="nav-link">
              Contact
            </NavLink>
          </nav>
          <div className="header-tools">
            <button
              className="header-search"
              onClick={() => {
                setMobileOpen(false);
                setSearchOpen(true);
              }}
              aria-label="Search website"
            >
              <Search size={19} strokeWidth={1.8} />
            </button>
            <span className="header-divider" aria-hidden="true" />
            <Link to="/get-involved" className="header-join">
              <Heart size={16} strokeWidth={1.9} />
              Get involved
            </Link>
            <button
              ref={menuButton}
              onClick={() => setMobileOpen((value) => !value)}
              className="menu-toggle"
              aria-expanded={mobileOpen}
              aria-controls="mobile-navigation"
              aria-label="Toggle navigation"
            >
              {mobileOpen ? <X size={21} /> : <Menu size={21} />}
            </button>
          </div>
        </Container>
        <AnimatePresence>
          {mobileOpen && <MobileNavigation close={() => setMobileOpen(false)} />}
        </AnimatePresence>
      </header>
      {mobileOpen && (
        <button
          className="mobile-dimmer"
          tabIndex={-1}
          aria-label="Dismiss navigation"
          onClick={() => setMobileOpen(false)}
        />
      )}
      <main id="main-content">
        <Outlet />
      </main>
      <footer className="bg-deep text-white">
        <Container className="grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-[1.2fr_.65fr_.8fr_1.15fr] lg:gap-12 lg:py-16">
          <div>
            <Link to="/" className="inline-block" aria-label={`${settings.orgName} home`}>
              <Logo light />
            </Link>
            <p className="mt-5 max-w-xs text-sm leading-7 text-white/65">{settings.footerText}</p>
            <div className="mt-5 flex gap-2">
              {social
                .filter((item) => item.url)
                .map(({ name, url }) => (
                  <a
                    key={name}
                    href={url}
                    target="_blank"
                    rel="noreferrer"
                    className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 text-xs font-extrabold uppercase text-white/65 transition-colors hover:border-white/40 hover:text-white"
                    aria-label={`${name} (demo platform link)`}
                  >
                    <SocialMark name={name} />
                  </a>
                ))}
            </div>
          </div>
          <div>
            <h2 className="text-xs font-extrabold uppercase tracking-[0.18em] text-sky-200">Explore</h2>
            <ul className="mt-5 space-y-3 text-sm text-white/65">
              {[
                { label: "About us", to: "/about" },
                { label: "Our work", to: "/focus-areas" },
                { label: "Projects", to: "/projects" },
                { label: "News & articles", to: "/news" },
                { label: "Events", to: "/events" },
                { label: "Our team", to: "/team" },
              ].map((link) => (
                <li key={link.to}>
                  <Link className="hover:text-white" to={link.to}>
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="text-xs font-extrabold uppercase tracking-[0.18em] text-sky-200">Contact</h2>
            <ul className="mt-5 space-y-4 text-sm leading-6 text-white/65">
              <li className="flex gap-3">
                <MapPin className="mt-1 h-4 w-4 shrink-0 text-sky-200" />
                {settings.address}
              </li>
              <li>
                <a href={`mailto:${settings.email}`} className="flex gap-3 hover:text-white">
                  <Mail className="mt-1 h-4 w-4 shrink-0 text-sky-200" />
                  {settings.email}
                </a>
              </li>
              <li className="flex gap-3">
                <Phone className="mt-1 h-4 w-4 shrink-0 text-sky-200" />
                {settings.phone}
              </li>
            </ul>
            <Link
              to="/contact"
              className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-warm-light"
            >
              Contact our team
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          <div>
            <h2 className="text-xs font-extrabold uppercase tracking-[0.18em] text-sky-200">
              Stay connected
            </h2>
            <div className="mt-5">
              <Newsletter />
            </div>
          </div>
        </Container>
        <div className="border-t border-white/10">
          <Container className="flex flex-col gap-4 py-6 text-xs text-white/65 sm:flex-row sm:items-center sm:justify-between">
            <p>
              © {new Date().getFullYear()} {settings.orgName}. Demonstration website.
            </p>
            <div className="flex flex-wrap gap-x-5 gap-y-2">
              <Link to="/privacy-policy" className="hover:text-white">
                Privacy policy
              </Link>
              <Link to="/child-safeguarding-policy" className="hover:text-white">
                Child safeguarding
              </Link>
              <Link to="/pages/ethical-storytelling" className="hover:text-white">
                Ethical storytelling
              </Link>
              <Link to="/admin" className="hover:text-white">
                Admin login
              </Link>
            </div>
          </Container>
        </div>
      </footer>
      <SearchDialog open={searchOpen} onClose={() => setSearchOpen(false)} />
    </div>
  );
}

export function PublicError({ children }: { children: ReactNode }) {
  return (
    <Container className="py-20">
      <div className="rounded-xl border border-red-200 bg-red-50 p-6 text-red-800">{children}</div>
      <Button className="mt-5" onClick={() => window.location.reload()}>
        Reload website
      </Button>
    </Container>
  );
}
