export type Role = "super_admin" | "admin" | "editor" | "author";
export type PublishStatus = "draft" | "published" | "scheduled" | "archived";

export interface BaseRecord {
  id: string;
  createdAt: string;
  updatedAt: string;
  isDemo?: boolean;
}

export interface Settings {
  id: "settings";
  orgName: string;
  shortName: string;
  tagline: string;
  description: string;
  logoData?: string;
  email: string;
  phone: string;
  address: string;
  officeHours: string;
  footerText: string;
  safeguardingEmail: string;
  socials: { facebook: string; linkedin: string; youtube: string; instagram: string };
  storyTitle: string;
  storyBody: string;
  mission: string;
  vision: string;
  values: { title: string; description: string }[];
  impact: { id: string; label: string; value: number; suffix: string; note: string }[];
  donationInfo: string;
  heroTitleLine1: string;
  heroTitleLine2: string;
  heroDescription: string;
  heroImage: string;
  heroImageAlt: string;
  ctaTitle: string;
  ctaText: string;
  seoTitle: string;
  seoDescription: string;
}

export interface PageRecord extends BaseRecord {
  title: string;
  slug: string;
  excerpt: string;
  body: string;
  status: PublishStatus;
  seoTitle: string;
  seoDescription: string;
  image?: string;
  imageAlt?: string;
}

export interface NewsRecord extends BaseRecord {
  title: string;
  slug: string;
  excerpt: string;
  body: string;
  category: string;
  image: string;
  imageAlt: string;
  author: string;
  status: PublishStatus;
  publishAt: string;
  featured: boolean;
  seoTitle: string;
  seoDescription: string;
}

export interface ProjectRecord extends BaseRecord {
  title: string;
  slug: string;
  summary: string;
  description: string;
  body: string;
  image: string;
  imageAlt: string;
  location: string;
  beneficiaries: string;
  target: string;
  status: "Ongoing" | "Completed" | "Upcoming";
  focus: string;
  period: string;
  goals: string[];
  outcomes: string[];
  featured: boolean;
}

export interface EventRecord extends BaseRecord {
  title: string;
  slug: string;
  summary: string;
  description: string;
  startAt: string;
  endAt: string;
  location: string;
  venue: string;
  type: string;
  image: string;
  imageAlt: string;
  status: PublishStatus;
  registrationOpen: boolean;
  capacity: number;
}

export interface StoryRecord extends BaseRecord {
  title: string;
  slug: string;
  person: string;
  location: string;
  quote: string;
  summary: string;
  body: string;
  image: string;
  imageAlt: string;
  consentNote: string;
  status: PublishStatus;
}

export interface FocusRecord extends BaseRecord {
  title: string;
  slug: string;
  summary: string;
  description: string;
  icon: string;
  color: string;
  actions: string[];
  order: number;
  status: PublishStatus;
}

export interface TeamRecord extends BaseRecord {
  name: string;
  role: string;
  bio: string;
  image: string;
  imageAlt: string;
  email: string;
  order: number;
  status: PublishStatus;
}

export interface PartnerRecord extends BaseRecord {
  name: string;
  description: string;
  logo: string;
  website: string;
  category: string;
  order: number;
  status: PublishStatus;
}

export interface BeneficiaryRecord extends BaseRecord {
  title: string;
  ageRange: string;
  description: string;
  support: string[];
  icon: string;
  order: number;
  status: PublishStatus;
}

export interface ResourceRecord extends BaseRecord {
  title: string;
  slug: string;
  type: "Annual Report" | "Research" | "Policy" | "Toolkit";
  description: string;
  publishedAt: string;
  fileName: string;
  fileData?: string;
  fileType?: string;
  content: string;
  status: PublishStatus;
}

export interface MediaRecord extends BaseRecord {
  name: string;
  url: string;
  type: string;
  size: number;
  alt: string;
  folder: string;
  credit: string;
}

export interface GalleryRecord extends BaseRecord {
  title: string;
  slug: string;
  description: string;
  cover: string;
  images: { url: string; alt: string; caption: string }[];
  status: PublishRecordStatus;
}

export type PublishRecordStatus = "draft" | "published";

export interface VolunteerRecord extends BaseRecord {
  name: string;
  email: string;
  phone: string;
  age: number;
  location: string;
  interests: string[];
  availability: string;
  experience: string;
  motivation: string;
  consent: boolean;
  status: "New" | "Reviewing" | "Interview" | "Approved" | "Closed";
  notes: string;
}

export interface MessageRecord extends BaseRecord {
  name: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
  type: string;
  consent: boolean;
  status: "New" | "Read" | "Replied" | "Archived";
}

export interface UserRecord extends BaseRecord {
  name: string;
  email: string;
  role: Role;
  active: boolean;
  passwordHash: string;
  salt: string;
  lastLogin?: string;
}

export interface LogRecord extends BaseRecord {
  userId: string;
  userName: string;
  action: string;
  collection: string;
  recordId: string;
  detail: string;
}

export interface SubscriberRecord extends BaseRecord {
  email: string;
  status: "Active" | "Unsubscribed";
}

export interface Session {
  userId: string;
  name: string;
  email: string;
  role: Role;
  token: string;
  expiresAt: number;
}

export type CollectionName =
  | "pages"
  | "news"
  | "projects"
  | "events"
  | "stories"
  | "focus"
  | "team"
  | "partners"
  | "beneficiaries"
  | "resources"
  | "media"
  | "galleries"
  | "volunteers"
  | "messages"
  | "users"
  | "logs"
  | "subscribers";

export type CmsRecord = BaseRecord & Record<string, unknown>;
