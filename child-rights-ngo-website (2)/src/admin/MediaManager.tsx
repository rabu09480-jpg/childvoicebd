import {
  Download,
  File as FileIcon,
  Folder,
  Image as ImageIcon,
  Pencil,
  Plus,
  Search,
  Trash2,
  Upload,
} from "lucide-react";
import { useState } from "react";
import { FormAlert, inputClass, textareaClass } from "../components/forms";
import { Badge, Button, EmptyState, ImageWithFallback, Modal } from "../components/ui";
import { useCms } from "../context/CmsContext";
import { nowIso, uid } from "../data/seed";
import { fileToDataUrl } from "../lib/utils";
import type { MediaRecord } from "../types";

export default function MediaManager() {
  const { data, save, remove } = useCms();
  const [query, setQuery] = useState("");
  const [folder, setFolder] = useState("All");
  const [selected, setSelected] = useState<MediaRecord | null>(null);
  const [deleteItem, setDeleteItem] = useState<MediaRecord | null>(null);
  const [busy, setBusy] = useState(false);
  const [notice, setNotice] = useState<{ type: "success" | "error"; text: string } | null>(null);
  const folders = ["All", ...new Set(data.media.map((item) => item.folder))];
  const records = data.media.filter(
    (item) =>
      (folder === "All" || item.folder === folder) &&
      `${item.name} ${item.alt} ${item.credit}`.toLowerCase().includes(query.toLowerCase()),
  );
  const upload = async (files: FileList | null) => {
    if (!files?.length) return;
    setBusy(true);
    setNotice(null);
    let completed = 0;
    for (const file of Array.from(files)) {
      try {
        if (!file.type.startsWith("image/") && file.type !== "application/pdf")
          throw new Error(`${file.name}: only images and PDFs are supported.`);
        const timestamp = nowIso();
        await save("media", {
          id: uid("media"),
          name: file.name,
          url: await fileToDataUrl(file, 5),
          type: file.type,
          size: file.size,
          alt: file.name.replace(/\.[^.]+$/, "").replace(/[-_]/g, " "),
          folder: folder === "All" ? "Uploads" : folder,
          credit: "",
          createdAt: timestamp,
          updatedAt: timestamp,
          isDemo: false,
        });
        completed += 1;
      } catch (reason) {
        setNotice({
          type: "error",
          text: reason instanceof Error ? reason.message : "A file could not be uploaded.",
        });
      }
    }
    if (completed)
      setNotice({
        type: "success",
        text: `${completed} file${completed === 1 ? "" : "s"} uploaded. Add accurate alt text before using images publicly.`,
      });
    setBusy(false);
  };
  const replace = async (file?: File) => {
    if (!file || !selected) return;
    setBusy(true);
    try {
      const next = {
        ...selected,
        url: await fileToDataUrl(file, 5),
        type: file.type,
        size: file.size,
        name: file.name,
      };
      await save("media", next);
      setSelected(next);
      setNotice({ type: "success", text: "Media file replaced. Its metadata has been preserved." });
    } catch (reason) {
      setNotice({ type: "error", text: reason instanceof Error ? reason.message : "Replace failed." });
    } finally {
      setBusy(false);
    }
  };
  const saveMetadata = async () => {
    if (!selected) return;
    if (!selected.alt.trim() && selected.type.startsWith("image/")) {
      setNotice({ type: "error", text: "Descriptive alt text is required for images." });
      return;
    }
    try {
      await save("media", selected);
      setSelected(null);
      setNotice({ type: "success", text: "Media details updated." });
    } catch (reason) {
      setNotice({ type: "error", text: reason instanceof Error ? reason.message : "Save failed." });
    }
  };
  return (
    <div>
      <div className="flex flex-col gap-5 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-[-0.03em] text-stone-900">Media Library</h1>
          <p className="mt-2 max-w-2xl text-sm leading-6 text-stone-500">
            Upload, preview, replace, organise and delete images and PDF files. Files are stored privately in
            this browser’s CMS database.
          </p>
        </div>
        <label
          className={`inline-flex min-h-10 cursor-pointer items-center justify-center gap-2 rounded-lg bg-brand-action px-4 py-2.5 text-sm font-bold text-white ${busy ? "opacity-50" : ""}`}
        >
          <Upload className="h-4 w-4" />
          {busy ? "Uploading…" : "Upload files"}
          <input
            type="file"
            multiple
            accept="image/*,application/pdf"
            className="sr-only"
            disabled={busy}
            onChange={(event) => void upload(event.target.files)}
          />
        </label>
      </div>
      {notice && (
        <div className="mt-5">
          <FormAlert type={notice.type}>{notice.text}</FormAlert>
        </div>
      )}
      <div className="mt-7 flex flex-col gap-3 rounded-xl border border-stone-200 bg-white p-4 sm:flex-row">
        <div className="relative flex-1">
          <Search className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-stone-400" />
          <input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search file name, alt text or credit…"
            className={`${inputClass} pl-10`}
          />
        </div>
        <select
          value={folder}
          onChange={(event) => setFolder(event.target.value)}
          className={`${inputClass} sm:w-48`}
          aria-label="Media folder"
        >
          {folders.map((item) => (
            <option key={item}>{item}</option>
          ))}
        </select>
      </div>
      {records.length ? (
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {records.map((item) => (
            <article key={item.id} className="overflow-hidden rounded-xl border border-stone-200 bg-white">
              <button
                onClick={() => setSelected(structuredClone(item))}
                className="block h-44 w-full bg-stone-100 text-left"
              >
                {item.type.startsWith("image/") ? (
                  <ImageWithFallback src={item.url} alt={item.alt} className="h-full w-full object-cover" />
                ) : (
                  <span className="flex h-full items-center justify-center text-stone-400">
                    <FileIcon className="h-12 w-12" />
                  </span>
                )}
              </button>
              <div className="p-4">
                <div className="flex items-center gap-2">
                  <Badge tone="gray">
                    <Folder className="mr-1 h-3 w-3" />
                    {item.folder}
                  </Badge>
                  <span className="text-[10px] text-stone-400">
                    {item.size ? `${(item.size / 1024).toFixed(0)} KB` : "External"}
                  </span>
                </div>
                <h2 className="mt-3 truncate text-sm font-bold text-stone-800" title={item.name}>
                  {item.name}
                </h2>
                <p className="mt-1 line-clamp-2 min-h-8 text-xs leading-4 text-stone-500">
                  {item.alt || "Alt text needed"}
                </p>
                <div className="mt-4 flex justify-end gap-1 border-t border-stone-100 pt-3">
                  <a
                    href={item.url}
                    download={item.name}
                    target="_blank"
                    rel="noreferrer"
                    className="rounded p-2 text-stone-400 hover:text-brand-action"
                    aria-label={`Download ${item.name}`}
                  >
                    <Download className="h-4 w-4" />
                  </a>
                  <button
                    onClick={() => setSelected(structuredClone(item))}
                    className="rounded p-2 text-stone-400 hover:text-brand-action"
                    aria-label={`Edit ${item.name}`}
                  >
                    <Pencil className="h-4 w-4" />
                  </button>
                  <button
                    onClick={() => setDeleteItem(item)}
                    className="rounded p-2 text-stone-400 hover:text-red-600"
                    aria-label={`Delete ${item.name}`}
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      ) : (
        <div className="mt-6">
          <EmptyState
            title="No media found"
            text="Upload an image or PDF, or change your search and folder filters."
          />
        </div>
      )}
      <Modal open={Boolean(selected)} onClose={() => setSelected(null)} title="Media details" wide>
        {selected && (
          <div className="grid gap-6 sm:grid-cols-[1fr_1fr]">
            <div>
              {selected.type.startsWith("image/") ? (
                <ImageWithFallback
                  src={selected.url}
                  alt={selected.alt}
                  className="h-72 w-full rounded-lg bg-stone-100 object-contain"
                />
              ) : (
                <div className="flex h-72 items-center justify-center rounded-lg bg-stone-100">
                  <FileIcon className="h-16 w-16 text-stone-400" />
                </div>
              )}
              <label className="mt-3 flex cursor-pointer items-center justify-center gap-2 rounded-lg border border-stone-300 px-4 py-2 text-xs font-bold text-stone-600">
                <Upload className="h-4 w-4" />
                Replace file
                <input
                  type="file"
                  accept="image/*,application/pdf"
                  className="sr-only"
                  onChange={(event) => void replace(event.target.files?.[0])}
                />
              </label>
            </div>
            <div className="space-y-4">
              <label className="block text-sm font-semibold text-stone-700">
                File name
                <input
                  value={selected.name}
                  onChange={(event) => setSelected({ ...selected, name: event.target.value })}
                  className={`${inputClass} mt-2`}
                />
              </label>
              <label className="block text-sm font-semibold text-stone-700">
                Alt text
                <textarea
                  value={selected.alt}
                  onChange={(event) => setSelected({ ...selected, alt: event.target.value })}
                  rows={3}
                  className={`${textareaClass} mt-2`}
                />
              </label>
              <label className="block text-sm font-semibold text-stone-700">
                Folder
                <input
                  value={selected.folder}
                  onChange={(event) => setSelected({ ...selected, folder: event.target.value })}
                  className={`${inputClass} mt-2`}
                  placeholder="e.g. Education"
                />
              </label>
              <label className="block text-sm font-semibold text-stone-700">
                Credit / consent reference
                <input
                  value={selected.credit}
                  onChange={(event) => setSelected({ ...selected, credit: event.target.value })}
                  className={`${inputClass} mt-2`}
                  placeholder="Photographer or internal consent reference"
                />
              </label>
              <div className="rounded-lg bg-amber-50 p-3 text-xs leading-5 text-amber-900">
                Do not upload identifiable images of children without appropriate consent and safeguarding
                review.
              </div>
              <Button onClick={() => void saveMetadata()} disabled={busy} className="w-full">
                Save media details
              </Button>
            </div>
          </div>
        )}
      </Modal>
      <Modal open={Boolean(deleteItem)} onClose={() => setDeleteItem(null)} title="Delete media file?">
        {deleteItem && (
          <div>
            <p className="text-sm leading-7 text-stone-600">
              Delete <strong>{deleteItem.name}</strong>? Existing content records that reference its URL will
              not be updated automatically.
            </p>
            <div className="mt-6 flex justify-end gap-3">
              <Button variant="ghost" onClick={() => setDeleteItem(null)}>
                Cancel
              </Button>
              <Button
                variant="danger"
                onClick={async () => {
                  await remove("media", deleteItem.id);
                  setDeleteItem(null);
                  setNotice({ type: "success", text: "Media file deleted." });
                }}
              >
                <Trash2 className="h-4 w-4" />
                Delete
              </Button>
            </div>
          </div>
        )}
      </Modal>
      <div className="mt-8 flex items-center gap-2 text-xs text-stone-400">
        <ImageIcon className="h-4 w-4" />
        {data.media.length} total media records
        <Plus className="ml-3 h-3 w-3" />
        Maximum 5 MB per upload
      </div>
    </div>
  );
}
