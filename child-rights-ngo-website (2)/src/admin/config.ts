import { photos } from "../data/seed";
import type { CollectionName } from "../types";

export type AdminFieldType = "text" | "textarea" | "richtext" | "select" | "checkbox" | "number" | "datetime" | "date" | "image" | "file" | "list" | "gallery";
export interface AdminField {
  name: string;
  label: string;
  type: AdminFieldType;
  required?: boolean;
  options?: string[];
  full?: boolean;
  hint?: string;
}
export interface CollectionConfig {
  title: string;
  singular: string;
  description: string;
  publicPath?: (record: Record<string, unknown>) => string;
  fields: AdminField[];
  defaults: Record<string, unknown>;
  searchKeys: string[];
}

const publishField: AdminField = { name: "status", label: "Publication status", type: "select", options: ["draft", "published", "archived"], required: true };
const seoFields: AdminField[] = [
  { name: "seoTitle", label: "SEO meta title", type: "text", full: true },
  { name: "seoDescription", label: "SEO meta description", type: "textarea", full: true },
];

export const collectionConfig: Partial<Record<CollectionName, CollectionConfig>> = {
  pages: {
    title: "Page Management", singular: "page", description: "Create, edit and publish standalone website pages with SEO metadata.",
    publicPath: (record) => record.slug === "privacy-policy" || record.slug === "child-safeguarding-policy" ? `/${record.slug}` : `/pages/${record.slug}`,
    searchKeys: ["title", "slug", "status"],
    defaults: { title: "", slug: "", excerpt: "", body: "<p>Start writing this page…</p>", status: "draft", seoTitle: "", seoDescription: "", image: "", imageAlt: "" },
    fields: [{ name: "title", label: "Page title", type: "text", required: true }, { name: "slug", label: "URL slug", type: "text", required: true, hint: "Lowercase letters, numbers and hyphens." }, { name: "excerpt", label: "Page introduction", type: "textarea", required: true, full: true }, { name: "body", label: "Page content", type: "richtext", required: true, full: true }, { name: "image", label: "Header image", type: "image" }, { name: "imageAlt", label: "Header image alt text", type: "text" }, publishField, ...seoFields],
  },
  news: {
    title: "News & Articles", singular: "article", description: "Write rich-text articles, assign categories, feature stories, draft and schedule publication.",
    publicPath: (record) => `/news/${record.slug}`, searchKeys: ["title", "category", "author", "status"],
    defaults: { title: "", slug: "", excerpt: "", body: "<p>Start writing this article…</p>", category: "Education", image: photos.classroom, imageAlt: "", author: "", status: "draft", publishAt: new Date().toISOString(), featured: false, seoTitle: "", seoDescription: "" },
    fields: [{ name: "title", label: "Article title", type: "text", required: true }, { name: "slug", label: "URL slug", type: "text", required: true }, { name: "excerpt", label: "Excerpt", type: "textarea", required: true, full: true }, { name: "body", label: "Article body", type: "richtext", required: true, full: true }, { name: "category", label: "Category", type: "select", options: ["Education", "Digital Safety", "Safeguarding", "Youth Participation", "Climate Action", "Volunteering", "Resources", "Organisation News"], required: true }, { name: "author", label: "Author", type: "text", required: true }, { name: "status", label: "Publication status", type: "select", options: ["draft", "published", "scheduled", "archived"], required: true }, { name: "publishAt", label: "Publish date & time", type: "datetime", required: true, hint: "Scheduled articles appear automatically after this time." }, { name: "image", label: "Featured image", type: "image", required: true }, { name: "imageAlt", label: "Featured image alt text", type: "text", required: true }, { name: "featured", label: "Feature on homepage", type: "checkbox", full: true }, ...seoFields],
  },
  projects: {
    title: "Project Management", singular: "project", description: "Manage project descriptions, images, locations, beneficiaries, goals, outcomes and delivery status.",
    publicPath: (record) => `/projects/${record.slug}`, searchKeys: ["title", "location", "focus", "status"],
    defaults: { title: "", slug: "", summary: "", description: "", body: "<p>Describe the project approach…</p>", image: photos.learning, imageAlt: "", location: "", beneficiaries: "", target: "", status: "Upcoming", focus: "Child Education", period: "", goals: [], outcomes: [], featured: false },
    fields: [{ name: "title", label: "Project title", type: "text", required: true }, { name: "slug", label: "URL slug", type: "text", required: true }, { name: "summary", label: "Card summary", type: "textarea", required: true, full: true }, { name: "description", label: "Short description", type: "textarea", required: true, full: true }, { name: "body", label: "Detailed description", type: "richtext", full: true }, { name: "image", label: "Project image", type: "image", required: true }, { name: "imageAlt", label: "Image alt text", type: "text", required: true }, { name: "location", label: "Location(s)", type: "text", required: true }, { name: "period", label: "Project period", type: "text", required: true }, { name: "beneficiaries", label: "Target beneficiaries", type: "textarea", required: true }, { name: "target", label: "Reach target", type: "text", required: true }, { name: "status", label: "Project status", type: "select", options: ["Ongoing", "Completed", "Upcoming"], required: true }, { name: "focus", label: "Focus area", type: "select", options: ["Child Rights & Protection", "Child Education", "Child Marriage Prevention", "Mental Health & Wellbeing", "Youth Empowerment", "Child Labour Prevention", "Digital Safety", "Health & Nutrition", "Climate Action"], required: true }, { name: "goals", label: "Project goals (one per line)", type: "list", full: true }, { name: "outcomes", label: "Outcome / monitoring areas (one per line)", type: "list", full: true }, { name: "featured", label: "Feature on homepage", type: "checkbox", full: true }],
  },
  events: {
    title: "Events Management", singular: "event", description: "Create workshops, training and community activities with dates, venues and registration controls.",
    publicPath: (record) => `/events#${record.slug}`, searchKeys: ["title", "location", "type", "status"],
    defaults: { title: "", slug: "", summary: "", description: "", startAt: new Date(Date.now() + 7 * 86400000).toISOString(), endAt: new Date(Date.now() + 7 * 86400000 + 7200000).toISOString(), location: "Dhaka", venue: "", type: "Workshop", image: photos.community, imageAlt: "", status: "draft", registrationOpen: true, capacity: 30 },
    fields: [{ name: "title", label: "Event title", type: "text", required: true }, { name: "slug", label: "URL anchor slug", type: "text", required: true }, { name: "summary", label: "Summary", type: "textarea", required: true, full: true }, { name: "description", label: "Full description", type: "textarea", required: true, full: true }, { name: "startAt", label: "Starts", type: "datetime", required: true }, { name: "endAt", label: "Ends", type: "datetime", required: true }, { name: "location", label: "District / online", type: "text", required: true }, { name: "venue", label: "Venue details", type: "text", required: true }, { name: "type", label: "Event type", type: "select", options: ["Workshop", "Training", "Youth Lab", "Community Activity", "Campaign", "Meeting"] }, { name: "capacity", label: "Participant capacity", type: "number", required: true }, { name: "image", label: "Event image", type: "image" }, { name: "imageAlt", label: "Image alt text", type: "text" }, publishField, { name: "registrationOpen", label: "Registration enquiries open", type: "checkbox", full: true }],
  },
  stories: {
    title: "Success Stories", singular: "story", description: "Manage consented, safeguarding-reviewed community stories and illustrative drafts.",
    publicPath: (record) => `/success-stories#${record.slug}`, searchKeys: ["title", "person", "location", "status"],
    defaults: { title: "", slug: "", person: "Pseudonym / participant group", location: "General location only", quote: "", summary: "", body: "<p>Write the verified, consented account…</p>", image: photos.joy, imageAlt: "", consentNote: "", status: "draft" },
    fields: [{ name: "title", label: "Story title", type: "text", required: true }, { name: "slug", label: "URL anchor slug", type: "text", required: true }, { name: "person", label: "Non-identifying participant label", type: "text", required: true }, { name: "location", label: "General location", type: "text", required: true }, { name: "quote", label: "Consented quote", type: "textarea", required: true, full: true }, { name: "summary", label: "Summary", type: "textarea", required: true, full: true }, { name: "body", label: "Full story", type: "richtext", required: true, full: true }, { name: "image", label: "Consented image", type: "image" }, { name: "imageAlt", label: "Image alt text", type: "text", required: true }, { name: "consentNote", label: "Consent / safeguarding note", type: "textarea", required: true, full: true, hint: "Document consent status without publishing private case details." }, publishField],
  },
  focus: {
    title: "Focus Areas", singular: "focus area", description: "Manage the nine thematic areas, approach descriptions and related actions.",
    publicPath: (record) => `/focus-areas#${record.slug}`, searchKeys: ["title", "summary", "status"],
    defaults: { title: "", slug: "", summary: "", description: "", icon: "shield", color: "green", actions: [], order: 10, status: "draft" },
    fields: [{ name: "title", label: "Focus area", type: "text", required: true }, { name: "slug", label: "URL anchor slug", type: "text", required: true }, { name: "summary", label: "Short summary", type: "textarea", required: true, full: true }, { name: "description", label: "Approach description", type: "textarea", required: true, full: true }, { name: "icon", label: "Icon", type: "select", options: ["shield", "book-open", "heart-handshake", "brain", "sparkles", "hand-heart", "smartphone", "apple", "leaf"] }, { name: "color", label: "Accent colour", type: "select", options: ["green", "amber", "coral", "blue"] }, { name: "actions", label: "Example actions (one per line)", type: "list", full: true }, { name: "order", label: "Display order", type: "number" }, publishField],
  },
  team: {
    title: "Team Management", singular: "team member", description: "Add and update consented staff profiles, roles, biographies and display order.",
    publicPath: () => "/team", searchKeys: ["name", "role", "status"],
    defaults: { name: "", role: "", bio: "", image: "", imageAlt: "", email: "", order: 10, status: "draft" },
    fields: [{ name: "name", label: "Full name", type: "text", required: true }, { name: "role", label: "Role / designation", type: "text", required: true }, { name: "bio", label: "Professional biography", type: "textarea", required: true, full: true }, { name: "image", label: "Consented portrait", type: "image" }, { name: "imageAlt", label: "Portrait alt text", type: "text" }, { name: "email", label: "Public email (optional)", type: "text" }, { name: "order", label: "Display order", type: "number" }, publishField],
  },
  partners: {
    title: "Partner Management", singular: "partner", description: "Manage approved partner names, logos, descriptions and public links.",
    publicPath: () => "/#partners", searchKeys: ["name", "category", "status"],
    defaults: { name: "", description: "", logo: "", website: "", category: "Community development", order: 10, status: "draft" },
    fields: [{ name: "name", label: "Approved partner name", type: "text", required: true }, { name: "category", label: "Partnership category", type: "text" }, { name: "description", label: "Public description", type: "textarea", required: true, full: true }, { name: "logo", label: "Approved logo", type: "image" }, { name: "website", label: "Partner website", type: "text", hint: "Use a complete https:// address." }, { name: "order", label: "Display order", type: "number" }, publishField],
  },
  beneficiaries: {
    title: "Beneficiary Categories", singular: "beneficiary category", description: "Manage broad participant groups without exposing individual beneficiary records.",
    publicPath: () => "/beneficiaries", searchKeys: ["title", "ageRange", "status"],
    defaults: { title: "", ageRange: "", description: "", support: [], icon: "users", order: 10, status: "draft" },
    fields: [{ name: "title", label: "Participant group", type: "text", required: true }, { name: "ageRange", label: "Age range / descriptor", type: "text", required: true }, { name: "description", label: "Description", type: "textarea", required: true, full: true }, { name: "support", label: "Support areas (one per line)", type: "list", full: true }, { name: "icon", label: "Icon", type: "select", options: ["smile", "users", "sparkles", "home", "book-open", "hand-heart"] }, { name: "order", label: "Display order", type: "number" }, publishField],
  },
  resources: {
    title: "Resources Management", singular: "resource", description: "Upload PDF publications or create downloadable reports from structured publication content.",
    publicPath: (record) => `/resources#${record.slug}`, searchKeys: ["title", "type", "status"],
    defaults: { title: "", slug: "", type: "Toolkit", description: "", publishedAt: new Date().toISOString(), fileName: "publication.pdf", fileData: "", fileType: "", content: "", status: "draft" },
    fields: [{ name: "title", label: "Publication title", type: "text", required: true }, { name: "slug", label: "URL anchor slug", type: "text", required: true }, { name: "type", label: "Publication type", type: "select", options: ["Annual Report", "Research", "Policy", "Toolkit"], required: true }, { name: "publishedAt", label: "Publication date", type: "date", required: true }, { name: "description", label: "Description", type: "textarea", required: true, full: true }, { name: "fileData", label: "Upload PDF (optional)", type: "file", full: true, hint: "If no file is uploaded, the website generates a real PDF from the publication content below." }, { name: "fileName", label: "Download file name", type: "text", required: true }, { name: "content", label: "Publication text / generated PDF content", type: "textarea", full: true }, publishField],
  },
  galleries: {
    title: "Gallery Management", singular: "album", description: "Create photo albums with alt text, captions and safeguarding-conscious descriptions.",
    publicPath: () => "/gallery", searchKeys: ["title", "description", "status"],
    defaults: { title: "", slug: "", description: "", cover: photos.community, images: [], status: "draft" },
    fields: [{ name: "title", label: "Album title", type: "text", required: true }, { name: "slug", label: "URL slug", type: "text", required: true }, { name: "description", label: "Album description", type: "textarea", required: true, full: true }, { name: "images", label: "Album photographs", type: "gallery", full: true }, { name: "status", label: "Publication status", type: "select", options: ["draft", "published"], required: true }],
  },
};
