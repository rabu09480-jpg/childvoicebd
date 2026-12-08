import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  Apple,
  ArrowRight,
  BookOpen,
  Brain,
  Check,
  ChevronRight,
  HandHeart,
  HeartHandshake,
  Home,
  Info,
  Leaf,
  LoaderCircle,
  Shield,
  Smile,
  Smartphone,
  Sparkles,
  Users,
  X,
  type LucideIcon,
} from "lucide-react";
import { useEffect, useId, useRef, useState, type ButtonHTMLAttributes, type ReactNode } from "react";
import { Link } from "react-router-dom";
import { useCms } from "../context/CmsContext";
import { cx, sanitizeHtml } from "../lib/utils";
import { photos } from "../data/seed";
import BrandWordmark from "./BrandWordmark";

const localPhotos = new Map(Object.entries(photos).map(([name, source]) => [source, `/images/${name}.webp`]));

export function Container({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <div className={cx("mx-auto w-full max-w-[1280px] px-5 sm:px-8 lg:px-10", className)}>{children}</div>
  );
}

export function Logo({ light = false, compact = false }: { light?: boolean; compact?: boolean }) {
  const { settings } = useCms();
  if (settings.logoData) {
    return (
      <img
        src={settings.logoData}
        alt={`${settings.orgName} logo`}
        className="h-14 w-auto max-w-[220px] object-contain"
      />
    );
  }
  return <BrandWordmark name={settings.orgName} light={light} compact={compact} />;
}

export function ButtonLink({
  to,
  children,
  variant = "primary",
  className = "",
  arrow = false,
}: {
  to: string;
  children: ReactNode;
  variant?: "primary" | "secondary" | "outline" | "white" | "glass" | "text";
  className?: string;
  arrow?: boolean;
}) {
  const styles = {
    primary: "bg-brand-action text-white hover:bg-brand-hover",
    secondary: "bg-warm-light text-navy hover:bg-warm",
    outline:
      "border border-brand-action/30 bg-transparent text-brand-action hover:border-brand-action hover:bg-brand-soft",
    white: "bg-white text-navy hover:bg-canvas",
    glass: "border border-white/75 bg-white/5 text-white hover:bg-white/15",
    text: "text-brand-action hover:text-brand-hover",
  };
  return (
    <Link
      to={to}
      className={cx(
        "site-button group inline-flex items-center justify-center gap-2.5 text-sm font-bold",
        variant === "text" ? "site-button-text" : "min-h-12 rounded-lg px-6 py-3",
        styles[variant],
        className,
      )}
    >
      {children}
      {arrow && <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />}
    </Link>
  );
}

export function Button({
  children,
  variant = "primary",
  className = "",
  ...props
}: ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "primary" | "secondary" | "outline" | "danger" | "ghost";
}) {
  const styles = {
    primary: "bg-brand-action text-white hover:bg-brand-hover",
    secondary: "bg-warm text-ink hover:bg-warm-hover",
    outline:
      "border border-stone-300 bg-white text-stone-700 hover:border-brand-action hover:text-brand-action",
    danger: "bg-red-50 text-red-700 hover:bg-red-100",
    ghost: "text-stone-600 hover:bg-stone-100",
  };
  return (
    <button
      className={cx(
        "inline-flex min-h-10 items-center justify-center gap-2 rounded-lg px-4 py-2.5 text-sm font-bold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-action disabled:cursor-not-allowed disabled:opacity-50",
        styles[variant],
        className,
      )}
      {...props}
    >
      {children}
    </button>
  );
}

export function Eyebrow({ children, light = false }: { children: ReactNode; light?: boolean }) {
  return (
    <div
      className={cx(
        "section-eyebrow mb-4 flex items-center gap-3 text-[11px] font-extrabold uppercase tracking-[0.17em]",
        light ? "text-sky-200" : "text-brand-action",
      )}
    >
      <span className={cx("h-[2px] w-7", light ? "bg-sky-200" : "bg-brand")} />
      {children}
    </div>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  text,
  align = "left",
  light = false,
  className = "",
}: {
  eyebrow: string;
  title: string;
  text?: string;
  align?: "left" | "center";
  light?: boolean;
  className?: string;
}) {
  return (
    <div className={cx("max-w-3xl", align === "center" && "mx-auto text-center", className)}>
      <div className={align === "center" ? "[&>div]:justify-center" : ""}>
        <Eyebrow light={light}>{eyebrow}</Eyebrow>
      </div>
      <h2
        className={cx(
          "section-title text-balance text-3xl font-bold leading-[1.14] tracking-[-0.045em] sm:text-4xl lg:text-[44px]",
          light ? "text-white" : "text-ink",
        )}
      >
        {title}
      </h2>
      {text && (
        <p
          className={cx(
            "mt-5 max-w-2xl text-base leading-8 sm:text-lg",
            align === "center" && "mx-auto",
            light ? "text-white/70" : "text-stone-600",
          )}
        >
          {text}
        </p>
      )}
    </div>
  );
}

export function Reveal({
  children,
  className = "",
  delay = 0,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
}) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={reduce ? false : { opacity: 0, y: 12 }}
      whileInView={reduce ? undefined : { opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0, margin: "0px 0px 70px 0px" }}
      transition={{ duration: 0.42, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

export function DemoNotice({
  children = "Demonstration content — replace with verified organisational information before launch.",
  dark = false,
}: {
  children?: ReactNode;
  dark?: boolean;
}) {
  return (
    <div
      className={cx(
        "inline-flex items-start gap-2.5 rounded-lg px-3.5 py-2.5 text-xs leading-5",
        dark ? "bg-white/10 text-white/85" : "bg-brand-soft text-stone-600",
      )}
    >
      <Info className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
      <span>{children}</span>
    </div>
  );
}

export function Badge({
  children,
  tone = "green",
}: {
  children: ReactNode;
  tone?: "green" | "amber" | "blue" | "coral" | "gray";
}) {
  const styles = {
    green: "bg-brand-soft text-brand-action",
    amber: "bg-amber-50 text-amber-800",
    blue: "bg-sky-50 text-sky-800",
    coral: "bg-orange-50 text-orange-800",
    gray: "bg-stone-100 text-stone-600",
  };
  return (
    <span
      className={cx("inline-flex items-center rounded-full px-3 py-1 text-[11px] font-bold", styles[tone])}
    >
      {children}
    </span>
  );
}

const iconMap: Record<string, LucideIcon> = {
  shield: Shield,
  "book-open": BookOpen,
  "heart-handshake": HeartHandshake,
  brain: Brain,
  sparkles: Sparkles,
  "hand-heart": HandHeart,
  smartphone: Smartphone,
  apple: Apple,
  leaf: Leaf,
  smile: Smile,
  users: Users,
  home: Home,
};
export function FeatureIcon({ name, className = "" }: { name: string; className?: string }) {
  const Icon = iconMap[name] ?? HeartHandshake;
  return <Icon className={className} strokeWidth={1.7} aria-hidden="true" />;
}

export function SafeHtml({ html, className = "" }: { html: string; className?: string }) {
  return (
    <div className={cx("rich-text", className)} dangerouslySetInnerHTML={{ __html: sanitizeHtml(html) }} />
  );
}

export function ImageWithFallback({
  src,
  alt,
  className = "",
  eager = false,
}: {
  src: string;
  alt: string;
  className?: string;
  eager?: boolean;
}) {
  const [failed, setFailed] = useState("");
  if (!src || failed === src)
    return (
      <div
        role="img"
        aria-label={alt}
        className={cx("flex items-center justify-center bg-brand-soft text-brand-action", className)}
      >
        <Logo compact />
      </div>
    );
  return (
    <img
      src={localPhotos.get(src) || src}
      alt={alt}
      className={className}
      decoding="async"
      fetchPriority={eager ? "high" : "auto"}
      loading={eager ? "eager" : "lazy"}
      onError={() => setFailed(src)}
    />
  );
}

export function EmptyState({
  title = "Nothing here yet",
  text = "There is no published content matching this view.",
  action,
}: {
  title?: string;
  text?: string;
  action?: ReactNode;
}) {
  return (
    <div className="rounded-2xl border border-dashed border-stone-300 bg-stone-50 px-6 py-14 text-center">
      <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-white text-stone-400">
        <BookOpen className="h-5 w-5" />
      </div>
      <h3 className="text-lg font-bold text-stone-800">{title}</h3>
      <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-stone-500">{text}</p>
      {action && <div className="mt-5">{action}</div>}
    </div>
  );
}

export function LoadingState({ label = "Loading content" }: { label?: string }) {
  return (
    <div className="flex min-h-[50vh] items-center justify-center" role="status">
      <div className="text-center">
        <LoaderCircle className="mx-auto h-7 w-7 animate-spin text-brand-action" />
        <p className="mt-3 text-sm font-medium text-stone-500">{label}</p>
      </div>
    </div>
  );
}

export function PageHero({
  eyebrow,
  title,
  text,
  image,
  children,
}: {
  eyebrow: string;
  title: string;
  text: string;
  image?: string;
  children?: ReactNode;
}) {
  return (
    <section
      className={cx("interior-hero border-b border-stone-200 bg-canvas", !image && "interior-hero-text")}
    >
      <Container className="interior-composition">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="interior-copy"
        >
          <Eyebrow>{eyebrow}</Eyebrow>
          <h1 className="text-balance font-bold tracking-[-0.05em] text-ink">{title}</h1>
          <p className="mt-5 max-w-2xl text-base leading-7 text-stone-600">{text}</p>
          {children && <div className="mt-6">{children}</div>}
        </motion.div>
        {image && (
          <div className="interior-image">
            <ImageWithFallback src={image} alt="" className="h-full w-full object-cover" eager />
          </div>
        )}
      </Container>
    </section>
  );
}

export function Modal({
  open,
  onClose,
  title,
  children,
  wide = false,
}: {
  open: boolean;
  onClose: () => void;
  title: string;
  children: ReactNode;
  wide?: boolean;
}) {
  const titleId = useId();
  const panel = useRef<HTMLDivElement>(null);
  const closeRef = useRef(onClose);
  useEffect(() => {
    closeRef.current = onClose;
  }, [onClose]);
  useEffect(() => {
    if (!open) return;
    const previous = document.body.style.overflow;
    const previousFocus = document.activeElement as HTMLElement | null;
    document.body.style.overflow = "hidden";
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        closeRef.current();
      }
      if (event.key !== "Tab" || !panel.current) return;
      const items = [
        ...panel.current.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [contenteditable="true"], [tabindex="0"]',
        ),
      ].filter((element) => element.getClientRects().length);
      const first = items[0];
      const last = items[items.length - 1];
      if (event.shiftKey && (document.activeElement === first || document.activeElement === panel.current)) {
        event.preventDefault();
        last?.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first?.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    const focusTimer = window.setTimeout(() => panel.current?.focus({ preventScroll: true }), 20);
    return () => {
      window.clearTimeout(focusTimer);
      document.body.style.overflow = previous;
      window.removeEventListener("keydown", onKey);
      if (previousFocus?.isConnected) previousFocus.focus({ preventScroll: true });
    };
  }, [open]);
  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-[100] flex items-end justify-center bg-deep/60 p-0 backdrop-blur-sm sm:items-center sm:p-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) onClose();
          }}
        >
          <motion.div
            ref={panel}
            tabIndex={-1}
            role="dialog"
            aria-modal="true"
            aria-labelledby={titleId}
            className={cx(
              "max-h-[92dvh] w-full overflow-y-auto overscroll-contain rounded-t-2xl bg-white shadow-2xl outline-none sm:rounded-2xl",
              wide ? "max-w-4xl" : "max-w-xl",
            )}
            initial={{ opacity: 0, y: 35, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 25, scale: 0.98 }}
            transition={{ duration: 0.25 }}
          >
            <div className="sticky top-0 z-10 flex items-center justify-between border-b border-stone-200 bg-white px-6 py-4">
              <h2 id={titleId} className="text-lg font-bold text-stone-900">
                {title}
              </h2>
              <button
                onClick={onClose}
                className="rounded-full p-2 text-stone-500 hover:bg-stone-100"
                aria-label="Close dialog"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="p-6">{children}</div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export function CheckItem({ children }: { children: ReactNode }) {
  return (
    <li className="flex items-start gap-3">
      <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-brand-soft text-brand-action">
        <Check className="h-3 w-3" strokeWidth={2.5} />
      </span>
      <span>{children}</span>
    </li>
  );
}

export function InlineLink({ to, children }: { to: string; children: ReactNode }) {
  return (
    <Link
      to={to}
      className="group inline-flex items-center gap-1.5 text-sm font-bold text-brand-action hover:text-brand-hover"
    >
      {children}
      <ChevronRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
    </Link>
  );
}
