import { Download, Mail, Search, Trash2, UserRound } from "lucide-react";
import { useState } from "react";
import { FormAlert, inputClass, textareaClass } from "../components/forms";
import { Badge, Button, EmptyState, Modal } from "../components/ui";
import { useCms } from "../context/CmsContext";
import { exportCsv, formatDateTime } from "../lib/utils";
import type { MessageRecord, VolunteerRecord } from "../types";

export function VolunteerManager() {
  const { data, save, remove } = useCms();
  const [query, setQuery] = useState("");
  const [status, setStatus] = useState("All");
  const [selected, setSelected] = useState<VolunteerRecord | null>(null);
  const [notice, setNotice] = useState("");
  const records = data.volunteers
    .filter(
      (item) =>
        (status === "All" || item.status === status) &&
        `${item.name} ${item.email} ${item.location} ${item.interests.join(" ")}`
          .toLowerCase()
          .includes(query.toLowerCase()),
    )
    .sort((a, b) => +new Date(b.createdAt) - +new Date(a.createdAt));
  const update = async () => {
    if (!selected) return;
    await save("volunteers", selected);
    setSelected(null);
    setNotice("Application status and notes saved.");
  };
  return (
    <div>
      <div className="flex flex-col gap-5 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-stone-900">Volunteer Management</h1>
          <p className="mt-2 text-sm text-stone-500">
            Review private applications, screening status and authorised administrative notes.
          </p>
        </div>
        <Button
          variant="outline"
          disabled={!records.length}
          onClick={() =>
            exportCsv(
              "volunteer-applications.csv",
              records.map((item) => ({ ...item, interests: item.interests.join("; ") })),
            )
          }
        >
          <Download className="h-4 w-4" />
          Export current CSV
        </Button>
      </div>
      {notice && (
        <div className="mt-5">
          <FormAlert type="success">{notice}</FormAlert>
        </div>
      )}
      <div className="mt-6 rounded-lg bg-amber-50 p-4 text-xs leading-6 text-amber-900">
        <strong>Restricted personal data:</strong> do not export or share applications beyond authorised
        recruitment staff. Remove records when no longer needed under your retention policy.
      </div>
      <div className="mt-5 flex flex-col gap-3 rounded-xl border bg-white p-4 sm:flex-row">
        <div className="relative flex-1">
          <Search className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-stone-400" />
          <input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            className={`${inputClass} pl-10`}
            placeholder="Search applicants…"
          />
        </div>
        <select
          value={status}
          onChange={(event) => setStatus(event.target.value)}
          className={`${inputClass} sm:w-44`}
        >
          {["All", "New", "Reviewing", "Interview", "Approved", "Closed"].map((item) => (
            <option key={item}>{item}</option>
          ))}
        </select>
      </div>
      <div className="mt-5 overflow-hidden rounded-xl border bg-white">
        {records.length ? (
          <div className="divide-y">
            {records.map((item) => (
              <button
                key={item.id}
                onClick={() => setSelected(structuredClone(item))}
                className="flex w-full flex-col gap-3 p-4 text-left hover:bg-stone-50 sm:flex-row sm:items-center"
              >
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-brand-soft text-brand-action">
                  <UserRound className="h-5 w-5" />
                </span>
                <span className="min-w-0 flex-1">
                  <strong className="block text-sm text-stone-800">{item.name}</strong>
                  <span className="mt-1 block truncate text-xs text-stone-500">
                    {item.email} · {item.location}
                  </span>
                </span>
                <span className="text-xs text-stone-400">{formatDateTime(item.createdAt)}</span>
                <Badge tone={item.status === "New" ? "amber" : item.status === "Approved" ? "green" : "gray"}>
                  {item.status}
                </Badge>
              </button>
            ))}
          </div>
        ) : (
          <div className="p-5">
            <EmptyState
              title="No volunteer applications"
              text="New submissions from the public registration form will appear here."
            />
          </div>
        )}
      </div>
      <Modal open={Boolean(selected)} onClose={() => setSelected(null)} title="Volunteer application" wide>
        {selected && (
          <div>
            <div className="grid gap-5 sm:grid-cols-2">
              <dl className="space-y-4 rounded-lg bg-stone-50 p-5 text-sm">
                <div>
                  <dt className="text-xs text-stone-400">Applicant</dt>
                  <dd className="mt-1 font-bold">
                    {selected.name} · {selected.age}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs text-stone-400">Contact</dt>
                  <dd className="mt-1">
                    {selected.email}
                    <br />
                    {selected.phone}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs text-stone-400">Location & availability</dt>
                  <dd className="mt-1">
                    {selected.location}
                    <br />
                    {selected.availability}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs text-stone-400">Interests</dt>
                  <dd className="mt-1">{selected.interests.join(", ")}</dd>
                </div>
              </dl>
              <div className="space-y-4 text-sm">
                <div>
                  <h3 className="text-xs font-bold uppercase text-stone-400">Motivation</h3>
                  <p className="mt-2 leading-6 text-stone-600">{selected.motivation}</p>
                </div>
                <div>
                  <h3 className="text-xs font-bold uppercase text-stone-400">Experience</h3>
                  <p className="mt-2 leading-6 text-stone-600">{selected.experience || "Not provided"}</p>
                </div>
                <p className="text-xs text-stone-400">
                  Submitted {formatDateTime(selected.createdAt)} · Consent recorded:{" "}
                  {selected.consent ? "Yes" : "No"}
                </p>
              </div>
            </div>
            <div className="mt-6 grid gap-4 border-t pt-5 sm:grid-cols-2">
              <label className="text-sm font-semibold">
                Application status
                <select
                  value={selected.status}
                  onChange={(event) =>
                    setSelected({ ...selected, status: event.target.value as VolunteerRecord["status"] })
                  }
                  className={`${inputClass} mt-2`}
                >
                  {["New", "Reviewing", "Interview", "Approved", "Closed"].map((item) => (
                    <option key={item}>{item}</option>
                  ))}
                </select>
              </label>
              <label className="text-sm font-semibold sm:col-span-2">
                Private administrative notes
                <textarea
                  value={selected.notes}
                  onChange={(event) => setSelected({ ...selected, notes: event.target.value })}
                  rows={4}
                  className={`${textareaClass} mt-2`}
                  placeholder="Screening follow-up, supervision needs, interview notes…"
                />
              </label>
            </div>
            <div className="mt-6 flex flex-wrap justify-between gap-3">
              <Button
                variant="danger"
                onClick={async () => {
                  if (window.confirm("Permanently delete this volunteer application?")) {
                    await remove("volunteers", selected.id);
                    setSelected(null);
                    setNotice("Application deleted.");
                  }
                }}
              >
                <Trash2 className="h-4 w-4" />
                Delete application
              </Button>
              <div className="flex gap-3">
                <a
                  href={`mailto:${selected.email}?subject=Volunteer application`}
                  className="inline-flex items-center gap-2 rounded-lg border px-4 py-2 text-sm font-bold text-stone-600"
                >
                  <Mail className="h-4 w-4" />
                  Reply by email
                </a>
                <Button onClick={() => void update()}>Save review</Button>
              </div>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}

export function MessageManager() {
  const { data, save, remove } = useCms();
  const [query, setQuery] = useState("");
  const [status, setStatus] = useState("All");
  const [selected, setSelected] = useState<MessageRecord | null>(null);
  const [notice, setNotice] = useState("");
  const records = data.messages
    .filter(
      (item) =>
        (status === "All" || item.status === status) &&
        `${item.name} ${item.email} ${item.subject} ${item.type}`.toLowerCase().includes(query.toLowerCase()),
    )
    .sort((a, b) => +new Date(b.createdAt) - +new Date(a.createdAt));
  const open = async (item: MessageRecord) => {
    const next = item.status === "New" ? { ...item, status: "Read" as const } : structuredClone(item);
    setSelected(next);
    if (next.status !== item.status) await save("messages", next);
  };
  return (
    <div>
      <div className="flex flex-col gap-5 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-stone-900">Contact Messages</h1>
          <p className="mt-2 text-sm text-stone-500">
            Manage general enquiries, partnership requests, event registrations and callback requests.
          </p>
        </div>
        <Button
          variant="outline"
          disabled={!records.length}
          onClick={() =>
            exportCsv(
              "contact-messages.csv",
              records.map((item) => ({ ...item })),
            )
          }
        >
          <Download className="h-4 w-4" />
          Export current CSV
        </Button>
      </div>
      {notice && (
        <div className="mt-5">
          <FormAlert type="success">{notice}</FormAlert>
        </div>
      )}
      <div className="mt-6 flex flex-col gap-3 rounded-xl border bg-white p-4 sm:flex-row">
        <div className="relative flex-1">
          <Search className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-stone-400" />
          <input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            className={`${inputClass} pl-10`}
            placeholder="Search messages…"
          />
        </div>
        <select
          value={status}
          onChange={(event) => setStatus(event.target.value)}
          className={`${inputClass} sm:w-44`}
        >
          {["All", "New", "Read", "Replied", "Archived"].map((item) => (
            <option key={item}>{item}</option>
          ))}
        </select>
      </div>
      <div className="mt-5 overflow-hidden rounded-xl border bg-white">
        {records.length ? (
          <div className="divide-y">
            {records.map((item) => (
              <button
                key={item.id}
                onClick={() => void open(item)}
                className={`block w-full p-5 text-left hover:bg-stone-50 ${item.status === "New" ? "bg-emerald-50/40" : ""}`}
              >
                <div className="flex flex-wrap items-center gap-2">
                  <Badge tone={item.status === "New" ? "amber" : "gray"}>{item.status}</Badge>
                  <Badge tone="blue">{item.type}</Badge>
                  <span className="ml-auto text-xs text-stone-400">{formatDateTime(item.createdAt)}</span>
                </div>
                <h2
                  className={`mt-3 text-sm ${item.status === "New" ? "font-extrabold" : "font-bold"} text-stone-800`}
                >
                  {item.subject}
                </h2>
                <p className="mt-1 text-xs text-stone-500">
                  {item.name} · {item.email}
                </p>
                <p className="mt-2 line-clamp-2 text-sm leading-6 text-stone-600">{item.message}</p>
              </button>
            ))}
          </div>
        ) : (
          <div className="p-5">
            <EmptyState
              title="No contact messages"
              text="New messages from the public contact form will appear here."
            />
          </div>
        )}
      </div>
      <Modal open={Boolean(selected)} onClose={() => setSelected(null)} title="Contact message" wide>
        {selected && (
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <Badge tone="blue">{selected.type}</Badge>
              <span className="text-xs text-stone-400">{formatDateTime(selected.createdAt)}</span>
            </div>
            <h2 className="mt-4 text-xl font-bold text-stone-900">{selected.subject}</h2>
            <p className="mt-2 text-sm text-stone-500">
              {selected.name} ·{" "}
              <a className="text-brand-action" href={`mailto:${selected.email}`}>
                {selected.email}
              </a>
              {selected.phone && ` · ${selected.phone}`}
            </p>
            <div className="mt-6 whitespace-pre-wrap rounded-lg bg-stone-50 p-5 text-sm leading-7 text-stone-700">
              {selected.message}
            </div>
            <div className="mt-6 grid gap-4 sm:grid-cols-[200px_1fr]">
              <label className="text-sm font-semibold">
                Message status
                <select
                  value={selected.status}
                  onChange={(event) =>
                    setSelected({ ...selected, status: event.target.value as MessageRecord["status"] })
                  }
                  className={`${inputClass} mt-2`}
                >
                  {["New", "Read", "Replied", "Archived"].map((item) => (
                    <option key={item}>{item}</option>
                  ))}
                </select>
              </label>
              <div className="flex items-end justify-end gap-3">
                <Button
                  variant="danger"
                  onClick={async () => {
                    if (window.confirm("Permanently delete this message?")) {
                      await remove("messages", selected.id);
                      setSelected(null);
                      setNotice("Message deleted.");
                    }
                  }}
                >
                  <Trash2 className="h-4 w-4" />
                  Delete
                </Button>
                <a
                  href={`mailto:${selected.email}?subject=Re: ${encodeURIComponent(selected.subject)}`}
                  className="inline-flex min-h-10 items-center gap-2 rounded-lg border px-4 py-2 text-sm font-bold text-stone-600"
                >
                  <Mail className="h-4 w-4" />
                  Open email reply
                </a>
                <Button
                  onClick={async () => {
                    await save("messages", selected);
                    setSelected(null);
                    setNotice("Message status saved.");
                  }}
                >
                  Save
                </Button>
              </div>
            </div>
            <p className="mt-5 text-xs leading-5 text-stone-400">
              Safeguarding callback requests may contain sensitive context. Restrict access and follow the
              organisation’s response procedure; never use ordinary email for detailed case records.
            </p>
          </div>
        )}
      </Modal>
    </div>
  );
}
