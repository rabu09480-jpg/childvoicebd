import type { ResourceRecord } from "../types";
import { downloadBlob } from "./db";

export const cx = (...classes: (string | false | null | undefined)[]) => classes.filter(Boolean).join(" ");

export const slugify = (value: string) =>
  value.toLowerCase().trim().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

export const formatDate = (value: string, options?: Intl.DateTimeFormatOptions) =>
  new Intl.DateTimeFormat("en-GB", options ?? { day: "numeric", month: "long", year: "numeric" }).format(new Date(value));

export const formatDateTime = (value: string) =>
  new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "short", year: "numeric", hour: "2-digit", minute: "2-digit" }).format(new Date(value));

export const stripHtml = (html: string) => {
  const doc = new DOMParser().parseFromString(html, "text/html");
  return doc.body.textContent ?? "";
};

export function sanitizeHtml(html: string) {
  const doc = new DOMParser().parseFromString(html, "text/html");
  doc.querySelectorAll("script, style, iframe, object, embed, form, input, button").forEach((node) => node.remove());
  doc.querySelectorAll("*").forEach((element) => {
    [...element.attributes].forEach((attribute) => {
      const name = attribute.name.toLowerCase();
      const value = attribute.value.trim().toLowerCase();
      if (name.startsWith("on") || name === "style" || ((name === "href" || name === "src") && value.startsWith("javascript:"))) {
        element.removeAttribute(attribute.name);
      }
      if (name === "target") element.setAttribute("rel", "noopener noreferrer");
    });
  });
  return doc.body.innerHTML;
}

export function fileToDataUrl(file: File, maxMb = 5): Promise<string> {
  if (file.size > maxMb * 1024 * 1024) return Promise.reject(new Error(`Please choose a file smaller than ${maxMb} MB.`));
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result));
    reader.onerror = () => reject(new Error("The file could not be read. Please try again."));
    reader.readAsDataURL(file);
  });
}

export async function downloadResource(resource: ResourceRecord) {
  if (resource.fileData) {
    const response = await fetch(resource.fileData);
    downloadBlob(await response.blob(), resource.fileName || `${resource.slug}.pdf`);
    return;
  }
  const { jsPDF } = await import("jspdf");
  const doc = new jsPDF({ unit: "mm", format: "a4" });
  const margin = 20;
  let y = 24;
  doc.setFillColor(10, 165, 223);
  doc.rect(0, 0, 210, 9, "F");
  doc.setTextColor(7, 61, 112);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(10);
  doc.text("CHILDVOICE BANGLADESH  /  DEMONSTRATION PUBLICATION", margin, y);
  y += 15;
  doc.setTextColor(25, 42, 42);
  doc.setFontSize(20);
  const titleLines = doc.splitTextToSize(resource.title, 170) as string[];
  doc.text(titleLines, margin, y);
  y += titleLines.length * 8 + 6;
  doc.setFont("helvetica", "normal");
  doc.setFontSize(10);
  doc.setTextColor(90, 100, 98);
  doc.text(`${resource.type}  |  Published ${formatDate(resource.publishedAt)}`, margin, y);
  y += 12;
  doc.setFontSize(11);
  doc.setTextColor(35, 45, 44);
  const lines = doc.splitTextToSize(resource.content || resource.description, 170) as string[];
  for (const line of lines) {
    if (y > 275) {
      doc.addPage();
      y = 22;
    }
    doc.text(line, margin, y);
    y += 6;
  }
  const pages = doc.getNumberOfPages();
  for (let page = 1; page <= pages; page += 1) {
    doc.setPage(page);
    doc.setFontSize(8);
    doc.setTextColor(110, 118, 116);
    doc.text(`Editable demonstration content — replace with verified organisational publications.  |  ${page}/${pages}`, margin, 289);
  }
  doc.save(resource.fileName || `${resource.slug}.pdf`);
}

export function exportCsv(filename: string, rows: Record<string, unknown>[]) {
  if (!rows.length) return;
  const headers = [...new Set(rows.flatMap((row) => Object.keys(row)))];
  const escape = (value: unknown) => {
    const raw = String(value ?? "");
    const safe = /^[=+\-@]/.test(raw) ? `'${raw}` : raw;
    return `"${safe.replace(/"/g, '""')}"`;
  };
  const csv = [headers.map(escape).join(","), ...rows.map((row) => headers.map((header) => escape(row[header])).join(","))].join("\n");
  downloadBlob(new Blob([csv], { type: "text/csv;charset=utf-8" }), filename);
}

export const isEmail = (value: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim());

export function toInputDateTime(value: string) {
  const date = new Date(value);
  const offset = date.getTimezoneOffset() * 60000;
  return new Date(date.getTime() - offset).toISOString().slice(0, 16);
}
