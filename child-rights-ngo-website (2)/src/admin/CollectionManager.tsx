import {
  Bold,
  ExternalLink,
  FileText,
  Heading2,
  Image as ImageIcon,
  Italic,
  Link2,
  List,
  Pencil,
  Plus,
  Search,
  Trash2,
  Underline,
  Upload,
  X,
} from "lucide-react";
import { useMemo, useRef, useState, type FormEvent, type MouseEvent } from "react";
import { Link, useParams } from "react-router-dom";
import { FormAlert, inputClass, textareaClass } from "../components/forms";
import { Badge, Button, EmptyState, ImageWithFallback, Modal } from "../components/ui";
import { useCms } from "../context/CmsContext";
import { nowIso, uid } from "../data/seed";
import { fileToDataUrl, sanitizeHtml, slugify, stripHtml, toInputDateTime } from "../lib/utils";
import type { BaseRecord, CollectionName, CmsRecord } from "../types";
import { collectionConfig, type AdminField } from "./config";

function RichTextEditor({ value, onChange }: { value: string; onChange: (value: string) => void }) {
  const ref = useRef<HTMLDivElement>(null);
  // Keep the editable DOM stable while the surrounding form saves each keystroke.
  const initialMarkup = useRef({ __html: sanitizeHtml(value) });
  const command = (event: MouseEvent, name: string, argument?: string) => {
    event.preventDefault();
    ref.current?.focus();
    document.execCommand(name, false, argument);
    if (ref.current) onChange(ref.current.innerHTML);
  };
  const link = (event: MouseEvent) => {
    event.preventDefault();
    const url = window.prompt("Enter a complete https:// link");
    if (url && /^https?:\/\//.test(url)) command(event, "createLink", url);
  };
  return (
    <div className="mt-2 overflow-hidden rounded-lg border border-stone-300 focus-within:border-brand-action focus-within:ring-2 focus-within:ring-brand-action/10">
      <div className="flex flex-wrap gap-1 border-b border-stone-200 bg-stone-50 p-2">
        {[
          { icon: Bold, name: "bold", label: "Bold" },
          { icon: Italic, name: "italic", label: "Italic" },
          { icon: Underline, name: "underline", label: "Underline" },
          { icon: Heading2, name: "formatBlock", argument: "h2", label: "Heading" },
          { icon: List, name: "insertUnorderedList", label: "Bullet list" },
        ].map((item) => (
          <button
            key={item.label}
            type="button"
            onMouseDown={(event) => command(event, item.name, item.argument)}
            className="rounded-md p-2 text-stone-600 hover:bg-white hover:text-brand-action"
            aria-label={item.label}
            title={item.label}
          >
            <item.icon className="h-4 w-4" />
          </button>
        ))}
        <button
          type="button"
          onMouseDown={link}
          className="rounded-md p-2 text-stone-600 hover:bg-white hover:text-brand-action"
          aria-label="Add link"
        >
          <Link2 className="h-4 w-4" />
        </button>
      </div>
      <div
        ref={ref}
        contentEditable
        suppressContentEditableWarning
        onInput={() => ref.current && onChange(ref.current.innerHTML)}
        onBlur={() => ref.current && onChange(ref.current.innerHTML)}
        dangerouslySetInnerHTML={initialMarkup.current}
        className="rich-text min-h-[260px] bg-white px-4 py-3 text-sm outline-none"
        role="textbox"
        aria-multiline="true"
        aria-label="Rich text content editor"
      />
    </div>
  );
}

function ImageControl({ value, onChange }: { value: string; onChange: (value: string) => void }) {
  const [error, setError] = useState("");
  const upload = async (file?: File) => {
    if (!file) return;
    if (!file.type.startsWith("image/")) {
      setError("Please choose an image file.");
      return;
    }
    setError("");
    try {
      onChange(await fileToDataUrl(file, 4));
    } catch (reason) {
      setError(reason instanceof Error ? reason.message : "Upload failed.");
    }
  };
  return (
    <div className="mt-2">
      <div className="flex gap-2">
        <input
          value={value.startsWith("data:") ? "" : value}
          onChange={(event) => onChange(event.target.value)}
          placeholder="Image URL or upload below"
          className={inputClass}
          aria-label="Image URL"
        />
        <label className="inline-flex min-h-11 shrink-0 cursor-pointer items-center gap-2 rounded-lg border border-stone-300 bg-white px-3 text-xs font-bold text-stone-600 hover:border-brand-action">
          <Upload className="h-4 w-4" />
          Upload
          <input
            type="file"
            accept="image/*"
            className="sr-only"
            onChange={(event) => void upload(event.target.files?.[0])}
          />
        </label>
      </div>
      {value && (
        <div className="relative mt-3 h-40 overflow-hidden rounded-lg bg-stone-100">
          <ImageWithFallback src={value} alt="Upload preview" className="h-full w-full object-cover" />
          <button
            type="button"
            onClick={() => onChange("")}
            className="absolute right-2 top-2 rounded-full bg-white p-2 text-stone-600 shadow"
            aria-label="Remove image"
          >
            <X className="h-4 w-4" />
          </button>
          {value.startsWith("data:") && (
            <span className="absolute bottom-2 left-2 rounded bg-deep/80 px-2 py-1 text-[10px] font-bold text-white">
              Uploaded image · stored in CMS
            </span>
          )}
        </div>
      )}
      {error && <p className="mt-2 text-xs text-red-700">{error}</p>}
    </div>
  );
}

function FileControl({
  fileName,
  onChange,
  onName,
}: {
  fileName: string;
  onChange: (value: string, type: string) => void;
  onName: (value: string) => void;
}) {
  const [error, setError] = useState("");
  const upload = async (file?: File) => {
    if (!file) return;
    if (file.type !== "application/pdf" && !file.name.toLowerCase().endsWith(".pdf")) {
      setError("Only PDF publications are accepted here.");
      return;
    }
    try {
      const data = await fileToDataUrl(file, 8);
      onChange(data, file.type || "application/pdf");
      onName(file.name);
      setError("");
    } catch (reason) {
      setError(reason instanceof Error ? reason.message : "Upload failed.");
    }
  };
  return (
    <div className="mt-2 rounded-lg border border-dashed border-stone-300 bg-stone-50 p-4">
      <label className="flex cursor-pointer items-center justify-center gap-3 text-sm font-bold text-brand-action">
        <FileText className="h-5 w-5" />
        Choose PDF to upload
        <input
          type="file"
          accept="application/pdf,.pdf"
          className="sr-only"
          onChange={(event) => void upload(event.target.files?.[0])}
        />
      </label>
      {fileName && <p className="mt-2 text-center text-xs text-stone-500">Current download: {fileName}</p>}
      {error && <p className="mt-2 text-center text-xs text-red-700">{error}</p>}
    </div>
  );
}

interface GalleryImage {
  url: string;
  alt: string;
  caption: string;
}
function GalleryControl({
  value,
  onChange,
}: {
  value: GalleryImage[];
  onChange: (value: GalleryImage[]) => void;
}) {
  const update = (index: number, key: keyof GalleryImage, next: string) =>
    onChange(value.map((item, itemIndex) => (itemIndex === index ? { ...item, [key]: next } : item)));
  const upload = async (index: number, file?: File) => {
    if (!file || !file.type.startsWith("image/")) return;
    update(index, "url", await fileToDataUrl(file, 4));
  };
  return (
    <div className="mt-2 space-y-4">
      {value.map((item, index) => (
        <div key={index} className="rounded-lg border border-stone-200 bg-stone-50 p-4">
          <div className="flex items-center justify-between">
            <strong className="text-xs text-stone-600">Photograph {index + 1}</strong>
            <button
              type="button"
              onClick={() => onChange(value.filter((_, itemIndex) => itemIndex !== index))}
              className="text-red-600"
              aria-label={`Remove photograph ${index + 1}`}
            >
              <Trash2 className="h-4 w-4" />
            </button>
          </div>
          <div className="mt-3 grid gap-4 sm:grid-cols-[150px_1fr]">
            {item.url ? (
              <ImageWithFallback
                src={item.url}
                alt={item.alt || "Gallery preview"}
                className="h-28 w-full rounded object-cover"
              />
            ) : (
              <div className="flex h-28 items-center justify-center rounded bg-stone-200 text-stone-400">
                <ImageIcon className="h-6 w-6" />
              </div>
            )}
            <div className="space-y-2">
              <div className="flex gap-2">
                <input
                  value={item.url.startsWith("data:") ? "" : item.url}
                  onChange={(event) => update(index, "url", event.target.value)}
                  placeholder="Image URL"
                  className={inputClass}
                />
                <label className="flex cursor-pointer items-center rounded-lg border bg-white px-3">
                  <Upload className="h-4 w-4" />
                  <input
                    type="file"
                    accept="image/*"
                    className="sr-only"
                    onChange={(event) => void upload(index, event.target.files?.[0])}
                  />
                </label>
              </div>
              <input
                value={item.alt}
                onChange={(event) => update(index, "alt", event.target.value)}
                placeholder="Descriptive alt text *"
                className={inputClass}
              />
              <input
                value={item.caption}
                onChange={(event) => update(index, "caption", event.target.value)}
                placeholder="Caption"
                className={inputClass}
              />
            </div>
          </div>
        </div>
      ))}
      <Button
        type="button"
        variant="outline"
        onClick={() => onChange([...value, { url: "", alt: "", caption: "" }])}
      >
        <Plus className="h-4 w-4" />
        Add photograph
      </Button>
    </div>
  );
}

export default function CollectionManager({ forcedCollection }: { forcedCollection?: CollectionName }) {
  const params = useParams();
  const collection = (forcedCollection ?? params.collection) as CollectionName;
  const config = collectionConfig[collection];
  const { data, save, remove, session } = useCms();
  const [editor, setEditor] = useState<CmsRecord | null>(null);
  const [isNew, setIsNew] = useState(false);
  const [query, setQuery] = useState("");
  const [status, setStatus] = useState("All");
  const [deleteItem, setDeleteItem] = useState<CmsRecord | null>(null);
  const [notice, setNotice] = useState<{ type: "success" | "error"; text: string } | null>(null);
  const [saving, setSaving] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const allRecords = useMemo(() => {
    if (!config) return [];
    const records = (data[collection] as unknown as CmsRecord[]) ?? [];
    return session?.role === "author" && collection === "news"
      ? records.filter((item) => item.author === session.name)
      : records;
  }, [config, data, collection, session]);
  const statuses = useMemo(
    () => ["All", ...new Set(allRecords.map((item) => String(item.status ?? "Active")))],
    [allRecords],
  );
  if (!config)
    return (
      <EmptyState
        title="Unknown content module"
        text="This collection does not have an administration schema."
      />
    );
  const records = allRecords
    .filter((record) => {
      const haystack = config.searchKeys
        .map((key) => String(record[key] ?? ""))
        .join(" ")
        .toLowerCase();
      return (
        haystack.includes(query.toLowerCase()) &&
        (status === "All" || String(record.status ?? "Active") === status)
      );
    })
    .sort((a, b) => +new Date(b.updatedAt) - +new Date(a.updatedAt));
  const openNew = () => {
    const timestamp = nowIso();
    setEditor({
      id: uid(collection),
      createdAt: timestamp,
      updatedAt: timestamp,
      isDemo: false,
      ...structuredClone(config.defaults),
      ...(collection === "news" ? { author: session?.name ?? "" } : {}),
    } as CmsRecord);
    setIsNew(true);
    setErrors({});
    setNotice(null);
  };
  const openEdit = (record: CmsRecord) => {
    setEditor(structuredClone(record));
    setIsNew(false);
    setErrors({});
    setNotice(null);
  };
  const update = (name: string, value: unknown) => {
    setEditor((previous) => {
      if (!previous) return previous;
      const next = { ...previous, [name]: value };
      if (name === "title" && isNew && !["team", "partners", "beneficiaries"].includes(collection))
        next.slug = slugify(String(value));
      return next;
    });
    setErrors((previous) => ({ ...previous, [name]: "" }));
  };
  const submit = async (event: FormEvent) => {
    event.preventDefault();
    if (!editor) return;
    const nextErrors: Record<string, string> = {};
    config.fields.forEach((field) => {
      const value = editor[field.name];
      if (
        field.required &&
        (value === "" || value == null || (field.type === "richtext" && !stripHtml(String(value)).trim()))
      )
        nextErrors[field.name] = `${field.label} is required.`;
    });
    if (editor.slug && String(editor.slug) !== slugify(String(editor.slug)))
      nextErrors.slug = "Use lowercase letters, numbers and hyphens only.";
    if (collection === "events" && +new Date(String(editor.endAt)) <= +new Date(String(editor.startAt)))
      nextErrors.endAt = "The event must end after it starts.";
    if (
      collection === "news" &&
      editor.status === "scheduled" &&
      +new Date(String(editor.publishAt)) <= Date.now()
    )
      nextErrors.publishAt = "Choose a future time, or use Published to publish now.";
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length) return;
    setSaving(true);
    setNotice(null);
    try {
      const clean = { ...editor };
      config.fields
        .filter((field) => field.type === "richtext")
        .forEach((field) => {
          clean[field.name] = sanitizeHtml(String(clean[field.name] ?? ""));
        });
      if (collection === "galleries") clean.cover = (clean.images as GalleryImage[])[0]?.url ?? "";
      await save(collection, clean as BaseRecord & CmsRecord);
      setEditor(null);
      setNotice({
        type: "success",
        text: `${config.singular} ${isNew ? "created" : "updated"}. Public views now use the saved record.`,
      });
    } catch (reason) {
      setNotice({
        type: "error",
        text: reason instanceof Error ? reason.message : "The record could not be saved.",
      });
    } finally {
      setSaving(false);
    }
  };
  const confirmDelete = async () => {
    if (!deleteItem) return;
    try {
      await remove(collection, deleteItem.id);
      setNotice({ type: "success", text: `${config.singular} deleted.` });
      setDeleteItem(null);
    } catch (reason) {
      setNotice({ type: "error", text: reason instanceof Error ? reason.message : "Delete failed." });
    }
  };
  const titleFor = (record: CmsRecord) => String(record.title ?? record.name ?? "Untitled");
  return (
    <div>
      <div className="flex flex-col gap-5 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-[-0.03em] text-stone-900">{config.title}</h1>
          <p className="mt-2 max-w-2xl text-sm leading-6 text-stone-500">{config.description}</p>
        </div>
        <Button onClick={openNew}>
          <Plus className="h-4 w-4" />
          New {config.singular}
        </Button>
      </div>
      {notice && (
        <div className="mt-5">
          <FormAlert type={notice.type}>{notice.text}</FormAlert>
        </div>
      )}
      {session?.role === "author" && collection === "news" && (
        <div className="mt-5">
          <FormAlert type="info">
            Author access: you can create and edit your own articles. Saving returns an article to Draft for
            editorial review.
          </FormAlert>
        </div>
      )}
      <div className="mt-7 flex flex-col gap-3 rounded-xl border border-stone-200 bg-white p-4 sm:flex-row">
        <div className="relative flex-1">
          <Search className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-stone-400" />
          <input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder={`Search ${config.title.toLowerCase()}…`}
            className={`${inputClass} pl-10`}
          />
        </div>
        <select
          value={status}
          onChange={(event) => setStatus(event.target.value)}
          className={`${inputClass} sm:w-44`}
          aria-label="Filter by status"
        >
          {statuses.map((item) => (
            <option key={item}>{item}</option>
          ))}
        </select>
      </div>
      <div className="mt-5 overflow-hidden rounded-xl border border-stone-200 bg-white">
        {records.length ? (
          <div className="divide-y divide-stone-100">
            {records.map((record) => (
              <div key={record.id} className="flex flex-col gap-4 p-4 sm:flex-row sm:items-center">
                <div className="flex min-w-0 flex-1 items-center gap-4">
                  {record.image || record.cover || record.logo ? (
                    <ImageWithFallback
                      src={String(record.image ?? record.cover ?? record.logo)}
                      alt=""
                      className="h-14 w-20 shrink-0 rounded-lg object-cover"
                    />
                  ) : (
                    <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-stone-100 text-stone-400">
                      <FileText className="h-5 w-5" />
                    </span>
                  )}
                  <div className="min-w-0">
                    <h2 className="truncate text-sm font-bold text-stone-800">{titleFor(record)}</h2>
                    <p className="mt-1 truncate text-xs text-stone-500">
                      {String(
                        record.slug ??
                          record.role ??
                          record.category ??
                          record.location ??
                          record.type ??
                          record.id,
                      )}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-2 pl-0 sm:pl-3">
                  {Boolean(record.status) && (
                    <Badge
                      tone={
                        record.status === "published" || record.status === "Ongoing"
                          ? "green"
                          : record.status === "scheduled" || record.status === "Upcoming"
                            ? "amber"
                            : "gray"
                      }
                    >
                      {String(record.status)}
                    </Badge>
                  )}
                  {config.publicPath && (record.status === "published" || collection === "projects") && (
                    <Link
                      to={config.publicPath(record)}
                      target="_blank"
                      className="rounded-lg p-2 text-stone-400 hover:bg-stone-100 hover:text-brand-action"
                      aria-label={`Preview ${titleFor(record)}`}
                    >
                      <ExternalLink className="h-4 w-4" />
                    </Link>
                  )}
                  <button
                    onClick={() => openEdit(record)}
                    className="rounded-lg p-2 text-stone-500 hover:bg-stone-100 hover:text-brand-action"
                    aria-label={`Edit ${titleFor(record)}`}
                  >
                    <Pencil className="h-4 w-4" />
                  </button>
                  <button
                    onClick={() => setDeleteItem(record)}
                    className="rounded-lg p-2 text-stone-400 hover:bg-red-50 hover:text-red-600"
                    aria-label={`Delete ${titleFor(record)}`}
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="p-5">
            <EmptyState
              title={
                query || status !== "All" ? "No matching records" : `No ${config.title.toLowerCase()} yet`
              }
              text={
                query
                  ? "Try another search or clear the status filter."
                  : `Create the first ${config.singular} to begin.`
              }
              action={
                <Button onClick={openNew}>
                  <Plus className="h-4 w-4" />
                  New {config.singular}
                </Button>
              }
            />
          </div>
        )}
      </div>
      <p className="mt-3 text-xs text-stone-400">
        Showing {records.length} of {allRecords.length} records · Changes persist in IndexedDB.
      </p>
      <Modal
        open={Boolean(editor)}
        onClose={() => setEditor(null)}
        title={editor ? `${isNew ? "Create" : "Edit"} ${config.singular}` : "Editor"}
        wide
      >
        {editor && (
          <form onSubmit={submit} noValidate>
            <div className="grid gap-5 sm:grid-cols-2">
              {config.fields.map((field: AdminField) => {
                const value = editor[field.name];
                const label = (
                  <span className="text-sm font-semibold text-stone-700">
                    {field.label}
                    {field.required && <span className="ml-1 text-red-600">*</span>}
                  </span>
                );
                return (
                  <div
                    key={field.name}
                    className={
                      field.full || ["textarea", "richtext", "list", "gallery", "file"].includes(field.type)
                        ? "sm:col-span-2"
                        : ""
                    }
                  >
                    <label className="block">
                      {label}
                      {field.type === "text" && (
                        <input
                          value={String(value ?? "")}
                          onChange={(event) => update(field.name, event.target.value)}
                          className={`${inputClass} mt-2`}
                        />
                      )}
                      {field.type === "textarea" && (
                        <textarea
                          value={String(value ?? "")}
                          onChange={(event) => update(field.name, event.target.value)}
                          rows={field.name === "content" ? 10 : 3}
                          className={`${textareaClass} mt-2`}
                        />
                      )}
                      {field.type === "select" && (
                        <select
                          value={String(value ?? "")}
                          onChange={(event) => update(field.name, event.target.value)}
                          className={`${inputClass} mt-2`}
                        >
                          {field.options?.map((option) => (
                            <option key={option} value={option}>
                              {option}
                            </option>
                          ))}
                        </select>
                      )}
                      {field.type === "number" && (
                        <input
                          type="number"
                          value={Number(value ?? 0)}
                          onChange={(event) => update(field.name, Number(event.target.value))}
                          className={`${inputClass} mt-2`}
                        />
                      )}
                      {field.type === "datetime" && (
                        <input
                          type="datetime-local"
                          value={toInputDateTime(String(value ?? nowIso()))}
                          onChange={(event) => update(field.name, new Date(event.target.value).toISOString())}
                          className={`${inputClass} mt-2`}
                        />
                      )}
                      {field.type === "date" && (
                        <input
                          type="date"
                          value={String(value ?? "").slice(0, 10)}
                          onChange={(event) =>
                            update(field.name, new Date(`${event.target.value}T12:00:00`).toISOString())
                          }
                          className={`${inputClass} mt-2`}
                        />
                      )}
                      {field.type === "image" && (
                        <ImageControl
                          value={String(value ?? "")}
                          onChange={(next) => update(field.name, next)}
                        />
                      )}
                      {field.type === "file" && (
                        <FileControl
                          fileName={String(editor.fileName ?? "")}
                          onChange={(next, type) => {
                            update(field.name, next);
                            update("fileType", type);
                          }}
                          onName={(next) => update("fileName", next)}
                        />
                      )}
                      {field.type === "list" && (
                        <textarea
                          value={Array.isArray(value) ? value.join("\n") : ""}
                          onChange={(event) => update(field.name, event.target.value.split("\n"))}
                          rows={5}
                          className={`${textareaClass} mt-2`}
                          placeholder="One item per line"
                        />
                      )}
                    </label>
                    {field.type === "richtext" && (
                      <div className="mt-2">
                        <RichTextEditor
                          value={String(value ?? "")}
                          onChange={(next) => update(field.name, next)}
                        />
                      </div>
                    )}
                    {field.type === "checkbox" && (
                      <label className="mt-2 flex items-center gap-3 rounded-lg border border-stone-200 p-3 text-sm text-stone-600">
                        <input
                          type="checkbox"
                          checked={Boolean(value)}
                          onChange={(event) => update(field.name, event.target.checked)}
                          className="h-4 w-4 accent-brand-action"
                        />
                        {field.label}
                      </label>
                    )}
                    {field.type === "gallery" && (
                      <GalleryControl
                        value={Array.isArray(value) ? (value as GalleryImage[]) : []}
                        onChange={(next) => update(field.name, next)}
                      />
                    )}
                    {field.hint && <p className="mt-1.5 text-xs leading-5 text-stone-500">{field.hint}</p>}
                    {errors[field.name] && (
                      <p className="mt-1.5 text-xs text-red-700" role="alert">
                        {errors[field.name]}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>
            <div className="sticky bottom-0 -mx-6 mt-7 flex items-center justify-end gap-3 border-t border-stone-200 bg-white px-6 py-4">
              <Button type="button" variant="ghost" onClick={() => setEditor(null)}>
                Cancel
              </Button>
              <Button type="submit" disabled={saving}>
                {saving ? "Saving…" : `Save ${config.singular}`}
              </Button>
            </div>
          </form>
        )}
      </Modal>
      <Modal
        open={Boolean(deleteItem)}
        onClose={() => setDeleteItem(null)}
        title={`Delete ${config.singular}?`}
      >
        {deleteItem && (
          <div>
            <p className="text-sm leading-7 text-stone-600">
              Permanently delete <strong className="text-stone-900">{titleFor(deleteItem)}</strong>? This
              cannot be undone. Uploaded media already used elsewhere will not be removed automatically.
            </p>
            <div className="mt-6 flex justify-end gap-3">
              <Button variant="ghost" onClick={() => setDeleteItem(null)}>
                Cancel
              </Button>
              <Button variant="danger" onClick={() => void confirmDelete()}>
                <Trash2 className="h-4 w-4" />
                Delete permanently
              </Button>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}
