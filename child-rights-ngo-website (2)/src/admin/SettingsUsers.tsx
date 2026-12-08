import {
  Download,
  KeyRound,
  Pencil,
  Plus,
  Search,
  ShieldCheck,
  Trash2,
  Upload,
  UserRound,
} from "lucide-react";
import { useState, type FormEvent } from "react";
import { Field, FormAlert, inputClass, textareaClass } from "../components/forms";
import { Badge, Button, EmptyState, ImageWithFallback, Modal } from "../components/ui";
import { useCms } from "../context/CmsContext";
import { exportCsv, fileToDataUrl, formatDateTime, isEmail } from "../lib/utils";
import type { Role, Settings, UserRecord } from "../types";

const roleNames: Record<Role, string> = {
  super_admin: "Super Admin",
  admin: "Admin",
  editor: "Editor",
  author: "Author",
};

export function SettingsManager() {
  const { settings, updateSettings } = useCms();
  const [form, setForm] = useState<Settings>(structuredClone(settings));
  const [state, setState] = useState<"idle" | "saving" | "success" | "error">("idle");
  const [message, setMessage] = useState("");
  const set = <K extends keyof Settings>(key: K, value: Settings[K]) =>
    setForm((previous) => ({ ...previous, [key]: value }));
  const save = async (event: FormEvent) => {
    event.preventDefault();
    if (!form.orgName.trim() || !isEmail(form.email)) {
      setState("error");
      setMessage("Organisation name and a valid public email are required.");
      return;
    }
    setState("saving");
    try {
      await updateSettings(form);
      setState("success");
      setMessage("Website settings saved. Public navigation, footer, homepage and SEO now use these values.");
    } catch (reason) {
      setState("error");
      setMessage(reason instanceof Error ? reason.message : "Settings could not be saved.");
    }
  };
  return (
    <div>
      <div>
        <h1 className="text-2xl font-bold text-stone-900">Website Settings</h1>
        <p className="mt-2 text-sm text-stone-500">
          Manage organisation identity, contact details, social links, footer, mission, values, impact demo
          values and SEO defaults.
        </p>
      </div>
      <form onSubmit={save} className="mt-7 space-y-6">
        {state !== "idle" && state !== "saving" && (
          <FormAlert type={state === "success" ? "success" : "error"}>{message}</FormAlert>
        )}
        <section className="rounded-xl border bg-white p-5 sm:p-6">
          <h2 className="text-lg font-bold text-stone-800">Organisation identity</h2>
          <div className="mt-5 grid gap-5 sm:grid-cols-2">
            <Field label="Organisation name" required>
              <input
                value={form.orgName}
                onChange={(event) => set("orgName", event.target.value)}
                className={`${inputClass} mt-2`}
              />
            </Field>
            <Field label="Short name">
              <input
                value={form.shortName}
                onChange={(event) => set("shortName", event.target.value)}
                className={`${inputClass} mt-2`}
              />
            </Field>
            <Field label="Tagline" className="sm:col-span-2">
              <input
                value={form.tagline}
                onChange={(event) => set("tagline", event.target.value)}
                className={`${inputClass} mt-2`}
              />
            </Field>
            <Field label="Short description" className="sm:col-span-2">
              <textarea
                value={form.description}
                onChange={(event) => set("description", event.target.value)}
                rows={3}
                className={`${textareaClass} mt-2`}
              />
            </Field>
            <div className="sm:col-span-2">
              <span className="text-sm font-semibold text-stone-700">Custom logo</span>
              <div className="mt-2 flex flex-wrap items-center gap-4 rounded-lg border border-dashed p-4">
                {form.logoData ? (
                  <ImageWithFallback
                    src={form.logoData}
                    alt="Logo preview"
                    className="h-16 max-w-[240px] object-contain"
                  />
                ) : (
                  <p className="text-xs text-stone-500">
                    The built-in ChildVoice identity is currently used.
                  </p>
                )}
                <label className="inline-flex cursor-pointer items-center gap-2 rounded-lg border bg-white px-3 py-2 text-xs font-bold text-stone-600">
                  <Upload className="h-4 w-4" />
                  Upload logo
                  <input
                    type="file"
                    accept="image/*"
                    className="sr-only"
                    onChange={async (event) => {
                      const file = event.target.files?.[0];
                      if (file) set("logoData", await fileToDataUrl(file, 2));
                    }}
                  />
                </label>
                {form.logoData && (
                  <Button type="button" variant="ghost" onClick={() => set("logoData", "")}>
                    Remove
                  </Button>
                )}
              </div>
            </div>
          </div>
        </section>
        <section className="rounded-xl border bg-white p-5 sm:p-6">
          <h2 className="text-lg font-bold text-stone-800">Homepage hero & final call to action</h2>
          <p className="mt-1 text-xs leading-5 text-stone-500">
            These settings control the primary public messages and hero photography.
          </p>
          <div className="mt-5 grid gap-5 sm:grid-cols-2">
            <Field label="Hero headline — line one" required>
              <input
                value={form.heroTitleLine1 ?? ""}
                onChange={(event) => set("heroTitleLine1", event.target.value)}
                className={`${inputClass} mt-2`}
              />
            </Field>
            <Field label="Hero headline — line two" required>
              <input
                value={form.heroTitleLine2 ?? ""}
                onChange={(event) => set("heroTitleLine2", event.target.value)}
                className={`${inputClass} mt-2`}
              />
            </Field>
            <Field label="Hero supporting description" className="sm:col-span-2">
              <textarea
                value={form.heroDescription ?? ""}
                onChange={(event) => set("heroDescription", event.target.value)}
                rows={3}
                className={`${textareaClass} mt-2`}
              />
            </Field>
            <Field label="Hero image URL" className="sm:col-span-2">
              <input
                value={form.heroImage?.startsWith("data:") ? "" : (form.heroImage ?? "")}
                onChange={(event) => set("heroImage", event.target.value)}
                className={`${inputClass} mt-2`}
                placeholder="https://… or upload below"
              />
            </Field>
            <div className="sm:col-span-2">
              {form.heroImage && (
                <ImageWithFallback
                  src={form.heroImage}
                  alt={form.heroImageAlt || "Hero preview"}
                  className="h-44 w-full rounded-lg object-cover"
                />
              )}
              <label className="mt-3 inline-flex cursor-pointer items-center gap-2 rounded-lg border bg-white px-3 py-2 text-xs font-bold text-stone-600">
                <Upload className="h-4 w-4" />
                Upload hero photograph
                <input
                  type="file"
                  accept="image/*"
                  className="sr-only"
                  onChange={async (event) => {
                    const file = event.target.files?.[0];
                    if (file) set("heroImage", await fileToDataUrl(file, 5));
                  }}
                />
              </label>
            </div>
            <Field label="Hero image alt text" className="sm:col-span-2">
              <input
                value={form.heroImageAlt ?? ""}
                onChange={(event) => set("heroImageAlt", event.target.value)}
                className={`${inputClass} mt-2`}
              />
            </Field>
            <Field label="Final CTA title" className="sm:col-span-2">
              <textarea
                value={form.ctaTitle ?? ""}
                onChange={(event) => set("ctaTitle", event.target.value)}
                rows={2}
                className={`${textareaClass} mt-2`}
              />
            </Field>
            <Field label="Final CTA text" className="sm:col-span-2">
              <textarea
                value={form.ctaText ?? ""}
                onChange={(event) => set("ctaText", event.target.value)}
                rows={3}
                className={`${textareaClass} mt-2`}
              />
            </Field>
          </div>
        </section>
        <section className="rounded-xl border bg-white p-5 sm:p-6">
          <h2 className="text-lg font-bold text-stone-800">Contact & social links</h2>
          <div className="mt-5 grid gap-5 sm:grid-cols-2">
            <Field label="Public email" required>
              <input
                type="email"
                value={form.email}
                onChange={(event) => set("email", event.target.value)}
                className={`${inputClass} mt-2`}
              />
            </Field>
            <Field label="Phone">
              <input
                value={form.phone}
                onChange={(event) => set("phone", event.target.value)}
                className={`${inputClass} mt-2`}
              />
            </Field>
            <Field label="Safeguarding email">
              <input
                type="email"
                value={form.safeguardingEmail}
                onChange={(event) => set("safeguardingEmail", event.target.value)}
                className={`${inputClass} mt-2`}
              />
            </Field>
            <Field label="Office hours">
              <input
                value={form.officeHours}
                onChange={(event) => set("officeHours", event.target.value)}
                className={`${inputClass} mt-2`}
              />
            </Field>
            <Field label="Address" className="sm:col-span-2">
              <input
                value={form.address}
                onChange={(event) => set("address", event.target.value)}
                className={`${inputClass} mt-2`}
              />
            </Field>
            {(["facebook", "linkedin", "youtube", "instagram"] as const).map((key) => (
              <Field key={key} label={`${key[0].toUpperCase()}${key.slice(1)} URL`}>
                <input
                  type="url"
                  value={form.socials[key]}
                  onChange={(event) => set("socials", { ...form.socials, [key]: event.target.value })}
                  className={`${inputClass} mt-2`}
                  placeholder="https://…"
                />
              </Field>
            ))}
          </div>
        </section>
        <section className="rounded-xl border bg-white p-5 sm:p-6">
          <h2 className="text-lg font-bold text-stone-800">Story, mission & vision</h2>
          <div className="mt-5 grid gap-5">
            <Field label="Story heading">
              <input
                value={form.storyTitle}
                onChange={(event) => set("storyTitle", event.target.value)}
                className={`${inputClass} mt-2`}
              />
            </Field>
            <Field label="Our story / history">
              <textarea
                value={form.storyBody}
                onChange={(event) => set("storyBody", event.target.value)}
                rows={5}
                className={`${textareaClass} mt-2`}
              />
            </Field>
            <div className="grid gap-5 sm:grid-cols-2">
              <Field label="Mission">
                <textarea
                  value={form.mission}
                  onChange={(event) => set("mission", event.target.value)}
                  rows={5}
                  className={`${textareaClass} mt-2`}
                />
              </Field>
              <Field label="Vision">
                <textarea
                  value={form.vision}
                  onChange={(event) => set("vision", event.target.value)}
                  rows={5}
                  className={`${textareaClass} mt-2`}
                />
              </Field>
            </div>
          </div>
          <div className="mt-6 border-t pt-5">
            <h3 className="text-sm font-bold text-stone-700">Core values</h3>
            {form.values.map((value, index) => (
              <div
                key={index}
                className="mt-3 grid gap-3 rounded-lg bg-stone-50 p-4 sm:grid-cols-[220px_1fr]"
              >
                <input
                  value={value.title}
                  onChange={(event) =>
                    set(
                      "values",
                      form.values.map((item, itemIndex) =>
                        itemIndex === index ? { ...item, title: event.target.value } : item,
                      ),
                    )
                  }
                  className={inputClass}
                  aria-label={`Value ${index + 1} title`}
                />
                <input
                  value={value.description}
                  onChange={(event) =>
                    set(
                      "values",
                      form.values.map((item, itemIndex) =>
                        itemIndex === index ? { ...item, description: event.target.value } : item,
                      ),
                    )
                  }
                  className={inputClass}
                  aria-label={`Value ${index + 1} description`}
                />
              </div>
            ))}
          </div>
        </section>
        <section className="rounded-xl border bg-white p-5 sm:p-6">
          <div className="flex items-start justify-between gap-4">
            <div>
              <h2 className="text-lg font-bold text-stone-800">Impact statistics</h2>
              <p className="mt-1 text-xs leading-5 text-stone-500">
                Values remain clearly labelled as demo content on the homepage. Replace them only with
                verified figures and update the notes.
              </p>
            </div>
            <Badge tone="amber">Editable demo</Badge>
          </div>
          <div className="mt-5 space-y-3">
            {form.impact.map((item, index) => (
              <div
                key={item.id}
                className="grid gap-3 rounded-lg bg-stone-50 p-4 sm:grid-cols-[1fr_120px_90px_1fr]"
              >
                <input
                  value={item.label}
                  onChange={(event) =>
                    set(
                      "impact",
                      form.impact.map((entry, entryIndex) =>
                        entryIndex === index ? { ...entry, label: event.target.value } : entry,
                      ),
                    )
                  }
                  className={inputClass}
                  aria-label="Impact label"
                />
                <input
                  type="number"
                  min="0"
                  value={item.value}
                  onChange={(event) =>
                    set(
                      "impact",
                      form.impact.map((entry, entryIndex) =>
                        entryIndex === index ? { ...entry, value: Number(event.target.value) } : entry,
                      ),
                    )
                  }
                  className={inputClass}
                  aria-label="Impact value"
                />
                <input
                  value={item.suffix}
                  onChange={(event) =>
                    set(
                      "impact",
                      form.impact.map((entry, entryIndex) =>
                        entryIndex === index ? { ...entry, suffix: event.target.value } : entry,
                      ),
                    )
                  }
                  className={inputClass}
                  aria-label="Impact suffix"
                />
                <input
                  value={item.note}
                  onChange={(event) =>
                    set(
                      "impact",
                      form.impact.map((entry, entryIndex) =>
                        entryIndex === index ? { ...entry, note: event.target.value } : entry,
                      ),
                    )
                  }
                  className={inputClass}
                  aria-label="Impact note"
                />
              </div>
            ))}
          </div>
        </section>
        <section className="rounded-xl border bg-white p-5 sm:p-6">
          <h2 className="text-lg font-bold text-stone-800">Footer, donations & SEO</h2>
          <div className="mt-5 grid gap-5">
            <Field label="Footer description">
              <textarea
                value={form.footerText}
                onChange={(event) => set("footerText", event.target.value)}
                rows={3}
                className={`${textareaClass} mt-2`}
              />
            </Field>
            <Field label="Donation information">
              <textarea
                value={form.donationInfo}
                onChange={(event) => set("donationInfo", event.target.value)}
                rows={3}
                className={`${textareaClass} mt-2`}
              />
            </Field>
            <Field label="Default SEO title">
              <input
                value={form.seoTitle}
                onChange={(event) => set("seoTitle", event.target.value)}
                className={`${inputClass} mt-2`}
              />
            </Field>
            <Field label="Default SEO description" hint="Recommended: approximately 150–160 characters.">
              <textarea
                value={form.seoDescription}
                onChange={(event) => set("seoDescription", event.target.value)}
                rows={3}
                className={`${textareaClass} mt-2`}
              />
            </Field>
          </div>
        </section>
        <div className="sticky bottom-4 flex justify-end rounded-xl border bg-white/95 p-4 shadow-lg backdrop-blur">
          <Button type="submit" disabled={state === "saving"}>
            {state === "saving" ? "Saving settings…" : "Save website settings"}
          </Button>
        </div>
      </form>
    </div>
  );
}

export function UserManager() {
  const { data, session, save, remove, addUser, resetPassword } = useCms();
  const [createOpen, setCreateOpen] = useState(false);
  const [selected, setSelected] = useState<UserRecord | null>(null);
  const [passwordUser, setPasswordUser] = useState<UserRecord | null>(null);
  const [newUser, setNewUser] = useState({ name: "", email: "", role: "author" as Role, password: "" });
  const [password, setPassword] = useState("");
  const [notice, setNotice] = useState<{ type: "success" | "error"; text: string } | null>(null);
  const run = async (action: () => Promise<void>, success: string) => {
    try {
      await action();
      setNotice({ type: "success", text: success });
    } catch (reason) {
      setNotice({ type: "error", text: reason instanceof Error ? reason.message : "The action failed." });
    }
  };
  return (
    <div>
      <div className="flex flex-col gap-5 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-stone-900">User Management</h1>
          <p className="mt-2 text-sm text-stone-500">
            Create accounts, assign roles, deactivate access and reset passwords. Passwords are salted and
            PBKDF2-hashed.
          </p>
        </div>
        <Button onClick={() => setCreateOpen(true)}>
          <Plus className="h-4 w-4" />
          Create user
        </Button>
      </div>
      {notice && (
        <div className="mt-5">
          <FormAlert type={notice.type}>{notice.text}</FormAlert>
        </div>
      )}
      <div className="mt-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {(["super_admin", "admin", "editor", "author"] as Role[]).map((role) => (
          <div key={role} className="rounded-xl border bg-white p-4">
            <ShieldCheck className="h-5 w-5 text-brand-action" />
            <p className="mt-3 text-sm font-bold">{roleNames[role]}</p>
            <p className="mt-1 text-xs leading-5 text-stone-500">
              {role === "super_admin"
                ? "Full system, users and settings"
                : role === "admin"
                  ? "Content, inboxes, logs and settings"
                  : role === "editor"
                    ? "Publishing and content management"
                    : "Own article drafts and media"}
            </p>
          </div>
        ))}
      </div>
      <div className="mt-6 overflow-hidden rounded-xl border bg-white">
        <div className="divide-y">
          {data.users.map((user) => (
            <div key={user.id} className="flex flex-col gap-4 p-4 sm:flex-row sm:items-center">
              <span className="flex h-11 w-11 items-center justify-center rounded-full bg-brand-soft text-brand-action">
                <UserRound className="h-5 w-5" />
              </span>
              <div className="min-w-0 flex-1">
                <p className="text-sm font-bold text-stone-800">
                  {user.name}
                  {user.id === session?.userId && (
                    <span className="ml-2 text-xs font-normal text-stone-400">(you)</span>
                  )}
                </p>
                <p className="mt-1 truncate text-xs text-stone-500">{user.email}</p>
                <p className="mt-1 text-[10px] text-stone-400">
                  Last login: {user.lastLogin ? formatDateTime(user.lastLogin) : "Never"}
                </p>
              </div>
              <Badge tone={user.active ? "green" : "gray"}>{user.active ? "Active" : "Inactive"}</Badge>
              <Badge tone="blue">{roleNames[user.role]}</Badge>
              <div className="flex gap-1">
                <button
                  onClick={() => setSelected(structuredClone(user))}
                  className="rounded p-2 text-stone-400 hover:text-brand-action"
                  aria-label={`Edit ${user.name}`}
                >
                  <Pencil className="h-4 w-4" />
                </button>
                <button
                  onClick={() => {
                    setPasswordUser(user);
                    setPassword("");
                  }}
                  className="rounded p-2 text-stone-400 hover:text-brand-action"
                  aria-label={`Reset password for ${user.name}`}
                >
                  <KeyRound className="h-4 w-4" />
                </button>
                {user.id !== session?.userId && (
                  <button
                    onClick={() => {
                      if (window.confirm(`Delete ${user.name}'s account?`))
                        void run(() => remove("users", user.id), "User account deleted.");
                    }}
                    className="rounded p-2 text-stone-400 hover:text-red-600"
                    aria-label={`Delete ${user.name}`}
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
      <Modal open={createOpen} onClose={() => setCreateOpen(false)} title="Create CMS user">
        <form
          onSubmit={async (event) => {
            event.preventDefault();
            if (newUser.password.length < 12) {
              setNotice({ type: "error", text: "Use a password of at least 12 characters." });
              return;
            }
            await run(
              () => addUser(newUser.name, newUser.email, newUser.role, newUser.password),
              "User account created.",
            );
            setCreateOpen(false);
            setNewUser({ name: "", email: "", role: "author", password: "" });
          }}
          className="space-y-4"
        >
          <Field label="Full name" required>
            <input
              required
              value={newUser.name}
              onChange={(event) => setNewUser({ ...newUser, name: event.target.value })}
              className={`${inputClass} mt-2`}
            />
          </Field>
          <Field label="Email address" required>
            <input
              required
              type="email"
              value={newUser.email}
              onChange={(event) => setNewUser({ ...newUser, email: event.target.value })}
              className={`${inputClass} mt-2`}
            />
          </Field>
          <Field label="Role">
            <select
              value={newUser.role}
              onChange={(event) => setNewUser({ ...newUser, role: event.target.value as Role })}
              className={`${inputClass} mt-2`}
            >
              {Object.entries(roleNames).map(([role, label]) => (
                <option key={role} value={role}>
                  {label}
                </option>
              ))}
            </select>
          </Field>
          <Field
            label="Temporary password"
            required
            hint="At least 12 characters. Share through a secure channel and reset after first use."
          >
            <input
              required
              type="password"
              value={newUser.password}
              onChange={(event) => setNewUser({ ...newUser, password: event.target.value })}
              className={`${inputClass} mt-2`}
            />
          </Field>
          <Button type="submit" className="w-full">
            Create account
          </Button>
        </form>
      </Modal>
      <Modal open={Boolean(selected)} onClose={() => setSelected(null)} title="Edit user access">
        {selected && (
          <div className="space-y-4">
            <Field label="Full name">
              <input
                value={selected.name}
                onChange={(event) => setSelected({ ...selected, name: event.target.value })}
                className={`${inputClass} mt-2`}
              />
            </Field>
            <Field label="Email">
              <input
                type="email"
                value={selected.email}
                onChange={(event) => setSelected({ ...selected, email: event.target.value })}
                className={`${inputClass} mt-2`}
              />
            </Field>
            <Field
              label="Role"
              hint={
                selected.id === session?.userId
                  ? "You cannot change your own role during an active session."
                  : undefined
              }
            >
              <select
                disabled={selected.id === session?.userId}
                value={selected.role}
                onChange={(event) => setSelected({ ...selected, role: event.target.value as Role })}
                className={`${inputClass} mt-2`}
              >
                {Object.entries(roleNames).map(([role, label]) => (
                  <option key={role} value={role}>
                    {label}
                  </option>
                ))}
              </select>
            </Field>
            <label className="flex items-center gap-3 text-sm font-semibold">
              <input
                type="checkbox"
                disabled={selected.id === session?.userId}
                checked={selected.active}
                onChange={(event) => setSelected({ ...selected, active: event.target.checked })}
                className="h-4 w-4 accent-brand-action"
              />
              Account active
            </label>
            <Button
              className="w-full"
              onClick={() =>
                void run(async () => {
                  await save("users", selected);
                  setSelected(null);
                }, "User access updated.")
              }
            >
              Save user
            </Button>
          </div>
        )}
      </Modal>
      <Modal
        open={Boolean(passwordUser)}
        onClose={() => setPasswordUser(null)}
        title="Reset account password"
      >
        {passwordUser && (
          <form
            onSubmit={async (event) => {
              event.preventDefault();
              if (password.length < 12) {
                setNotice({ type: "error", text: "Use at least 12 characters." });
                return;
              }
              await run(
                () => resetPassword(passwordUser.id, password),
                `Password reset for ${passwordUser.email}.`,
              );
              setPasswordUser(null);
            }}
          >
            <Field
              label={`New password for ${passwordUser.name}`}
              required
              hint="At least 12 characters. Existing sessions expire after eight hours."
            >
              <input
                type="password"
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                className={`${inputClass} mt-2`}
              />
            </Field>
            <Button type="submit" className="mt-5 w-full">
              <KeyRound className="h-4 w-4" />
              Reset password
            </Button>
          </form>
        )}
      </Modal>
    </div>
  );
}

export function ActivityLogs() {
  const { data } = useCms();
  const [query, setQuery] = useState("");
  const records = data.logs
    .filter((log) =>
      `${log.userName} ${log.action} ${log.collection} ${log.detail}`
        .toLowerCase()
        .includes(query.toLowerCase()),
    )
    .sort((a, b) => +new Date(b.createdAt) - +new Date(a.createdAt));
  return (
    <div>
      <div className="flex flex-col gap-5 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-stone-900">Activity Logs</h1>
          <p className="mt-2 text-sm text-stone-500">
            An append-only audit trail of authentication and administrative content changes.
          </p>
        </div>
        <Button
          variant="outline"
          disabled={!records.length}
          onClick={() =>
            exportCsv(
              "activity-logs.csv",
              records.map((item) => ({ ...item })),
            )
          }
        >
          <Download className="h-4 w-4" />
          Export logs
        </Button>
      </div>
      <div className="relative mt-6">
        <Search className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-stone-400" />
        <input
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          className={`${inputClass} pl-10`}
          placeholder="Search by user, action, module or detail…"
        />
      </div>
      <div className="mt-5 overflow-hidden rounded-xl border bg-white">
        {records.length ? (
          <div className="divide-y">
            {records.map((log) => (
              <div
                key={log.id}
                className="grid gap-2 p-4 text-sm sm:grid-cols-[170px_120px_140px_1fr] sm:items-center"
              >
                <time className="text-xs text-stone-400">{formatDateTime(log.createdAt)}</time>
                <span className="font-bold text-stone-700">{log.userName}</span>
                <span>
                  <Badge
                    tone={log.action === "Deleted" ? "coral" : log.action === "Signed in" ? "blue" : "green"}
                  >
                    {log.action}
                  </Badge>
                </span>
                <span className="text-xs text-stone-500">
                  <strong className="text-stone-700">{log.collection}</strong> · {log.detail}
                </span>
              </div>
            ))}
          </div>
        ) : (
          <div className="p-5">
            <EmptyState title="No activity logs found" text="Administrative changes will be recorded here." />
          </div>
        )}
      </div>
    </div>
  );
}
