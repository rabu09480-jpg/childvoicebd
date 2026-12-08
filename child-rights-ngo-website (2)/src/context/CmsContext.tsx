import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import { nowIso, settingsSeed, uid } from "../data/seed";
import {
  authenticate,
  clearSession,
  collectionNames,
  createAccount,
  deleteRecord,
  getRecords,
  getSettings,
  putRecord,
  resetAccountPassword,
  saveSettings as persistSettings,
  validateSession,
} from "../lib/db";
import type {
  BaseRecord,
  BeneficiaryRecord,
  CollectionName,
  CmsRecord,
  EventRecord,
  FocusRecord,
  GalleryRecord,
  LogRecord,
  MediaRecord,
  MessageRecord,
  NewsRecord,
  PageRecord,
  PartnerRecord,
  ProjectRecord,
  ResourceRecord,
  Role,
  Session,
  Settings,
  StoryRecord,
  SubscriberRecord,
  TeamRecord,
  UserRecord,
  VolunteerRecord,
} from "../types";

interface DataState {
  pages: PageRecord[];
  news: NewsRecord[];
  projects: ProjectRecord[];
  events: EventRecord[];
  stories: StoryRecord[];
  focus: FocusRecord[];
  team: TeamRecord[];
  partners: PartnerRecord[];
  beneficiaries: BeneficiaryRecord[];
  resources: ResourceRecord[];
  media: MediaRecord[];
  galleries: GalleryRecord[];
  volunteers: VolunteerRecord[];
  messages: MessageRecord[];
  users: UserRecord[];
  logs: LogRecord[];
  subscribers: SubscriberRecord[];
}

const emptyData: DataState = {
  pages: [], news: [], projects: [], events: [], stories: [], focus: [], team: [], partners: [], beneficiaries: [],
  resources: [], media: [], galleries: [], volunteers: [], messages: [], users: [], logs: [], subscribers: [],
};

const publicCollections: CollectionName[] = ["pages", "news", "projects", "events", "stories", "focus", "team", "partners", "beneficiaries", "resources", "media", "galleries"];
const roleAccess: Record<CollectionName, Role[]> = {
  pages: ["super_admin", "admin", "editor"],
  news: ["super_admin", "admin", "editor", "author"],
  projects: ["super_admin", "admin", "editor"],
  events: ["super_admin", "admin", "editor"],
  stories: ["super_admin", "admin", "editor"],
  focus: ["super_admin", "admin", "editor"],
  team: ["super_admin", "admin", "editor"],
  partners: ["super_admin", "admin"],
  beneficiaries: ["super_admin", "admin", "editor"],
  resources: ["super_admin", "admin", "editor"],
  media: ["super_admin", "admin", "editor", "author"],
  galleries: ["super_admin", "admin", "editor"],
  volunteers: ["super_admin", "admin"],
  messages: ["super_admin", "admin"],
  users: ["super_admin"],
  logs: ["super_admin", "admin"],
  subscribers: ["super_admin", "admin"],
};

const isPubliclyVisible = (collection: CollectionName, record: CmsRecord) => {
  if (!publicCollections.includes(collection) || collection === "media" || collection === "projects") return publicCollections.includes(collection);
  const status = record.status as string | undefined;
  if (collection === "news") {
    const publishAt = record.publishAt as string;
    return status === "published" || (status === "scheduled" && new Date(publishAt).getTime() <= Date.now());
  }
  return status === "published";
};

interface CmsContextValue {
  data: DataState;
  settings: Settings;
  session: Session | null;
  loading: boolean;
  error: string;
  retry: () => Promise<void>;
  login: (email: string, password: string) => Promise<void>;
  logout: () => Promise<void>;
  can: (collection: CollectionName) => boolean;
  save: <T extends BaseRecord>(collection: CollectionName, record: T) => Promise<T>;
  remove: (collection: CollectionName, id: string) => Promise<void>;
  updateSettings: (settings: Settings) => Promise<void>;
  submitVolunteer: (record: Omit<VolunteerRecord, keyof BaseRecord | "status" | "notes">) => Promise<void>;
  submitMessage: (record: Omit<MessageRecord, keyof BaseRecord | "status">) => Promise<void>;
  subscribe: (email: string) => Promise<string>;
  addUser: (name: string, email: string, role: Role, password: string) => Promise<void>;
  resetPassword: (userId: string, password: string) => Promise<void>;
  refresh: () => Promise<void>;
}

const CmsContext = createContext<CmsContextValue | null>(null);

export function CmsProvider({ children }: { children: ReactNode }) {
  const [data, setData] = useState<DataState>(emptyData);
  const [settings, setSettings] = useState<Settings>(settingsSeed);
  const [session, setSession] = useState<Session | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const canWith = useCallback((current: Session | null, collection: CollectionName) => Boolean(current && roleAccess[collection].includes(current.role)), []);

  const load = useCallback(async (current: Session | null) => {
    const nextSettings = await getSettings();
    const entries = await Promise.all(collectionNames.map(async (collection) => {
      const isPublic = publicCollections.includes(collection);
      if (!isPublic && !canWith(current, collection)) return [collection, []] as const;
      const records = await getRecords<CmsRecord>(collection);
      const visible = current && canWith(current, collection) ? records : records.filter((record) => isPubliclyVisible(collection, record));
      return [collection, visible] as const;
    }));
    setData(Object.fromEntries(entries) as unknown as DataState);
    setSettings(nextSettings);
  }, [canWith]);

  const start = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const validSession = await validateSession();
      setSession(validSession);
      await load(validSession);
    } catch (reason) {
      setError(reason instanceof Error ? reason.message : "The content database could not be opened.");
    } finally {
      setLoading(false);
    }
  }, [load]);

  useEffect(() => { void start(); }, [start]);

  useEffect(() => {
    const onStorage = (event: StorageEvent) => {
      if (event.key === "childvoice_cms_ping") void load(session);
    };
    window.addEventListener("storage", onStorage);
    const scheduleTimer = window.setInterval(() => void load(session), 60000);
    return () => {
      window.removeEventListener("storage", onStorage);
      window.clearInterval(scheduleTimer);
    };
  }, [load, session]);

  const audit = useCallback(async (current: Session, action: string, collection: string, recordId: string, detail: string) => {
    const log: LogRecord = { id: uid("log"), userId: current.userId, userName: current.name, action, collection, recordId, detail, createdAt: nowIso(), updatedAt: nowIso() };
    await putRecord("logs", log);
    if (canWith(current, "logs")) setData((previous) => ({ ...previous, logs: [log, ...previous.logs] }));
  }, [canWith]);

  const login = useCallback(async (email: string, password: string) => {
    const nextSession = await authenticate(email, password);
    setSession(nextSession);
    await load(nextSession);
    await audit(nextSession, "Signed in", "auth", nextSession.userId, "Successful CMS authentication");
  }, [load, audit]);

  const logout = useCallback(async () => {
    if (session) await audit(session, "Signed out", "auth", session.userId, "CMS session ended");
    clearSession();
    setSession(null);
    await load(null);
  }, [session, audit, load]);

  const save = useCallback(async <T extends BaseRecord>(collection: CollectionName, record: T): Promise<T> => {
    if (!session || !canWith(session, collection)) throw new Error("Your role does not permit this change.");
    if (collection === "logs") throw new Error("Activity logs cannot be edited.");
    let next = { ...record, updatedAt: nowIso() } as T;
    if (session.role === "author") {
      if (collection === "news") {
        const article = next as unknown as NewsRecord;
        const existing = data.news.find((item) => item.id === article.id);
        if (existing && existing.author !== session.name) throw new Error("Authors can only edit their own articles.");
        next = { ...next, author: session.name, status: "draft" } as T;
      } else if (collection !== "media") {
        throw new Error("Authors can only manage their own articles and media.");
      }
    }
    await putRecord(collection, next);
    localStorage.setItem("childvoice_cms_ping", nowIso());
    setData((previous) => {
      const records = previous[collection] as BaseRecord[];
      const exists = records.some((item) => item.id === next.id);
      return { ...previous, [collection]: exists ? records.map((item) => item.id === next.id ? next : item) : [next, ...records] };
    });
    await audit(session, data[collection].some((item) => item.id === next.id) ? "Updated" : "Created", collection, next.id, String((next as CmsRecord).title ?? (next as CmsRecord).name ?? next.id));
    return next;
  }, [session, canWith, data, audit]);

  const remove = useCallback(async (collection: CollectionName, id: string) => {
    if (!session || !canWith(session, collection) || collection === "logs") throw new Error("Your role does not permit this deletion.");
    if (session.role === "author") {
      const article = data.news.find((item) => item.id === id);
      if (collection !== "news" || !article || article.author !== session.name || article.status !== "draft") throw new Error("Authors can only delete their own draft articles.");
    }
    if (collection === "users" && id === session.userId) throw new Error("You cannot delete your own active account.");
    await deleteRecord(collection, id);
    localStorage.setItem("childvoice_cms_ping", nowIso());
    setData((previous) => ({ ...previous, [collection]: (previous[collection] as BaseRecord[]).filter((item) => item.id !== id) }));
    await audit(session, "Deleted", collection, id, `Record ${id} deleted`);
  }, [session, canWith, data, audit]);

  const updateSettings = useCallback(async (next: Settings) => {
    if (!session || !["super_admin", "admin"].includes(session.role)) throw new Error("Your role cannot update website settings.");
    await persistSettings(next);
    localStorage.setItem("childvoice_cms_ping", nowIso());
    setSettings(next);
    await audit(session, "Updated", "settings", "settings", "Organisation, contact or impact settings updated");
  }, [session, audit]);

  const submitVolunteer = useCallback(async (input: Omit<VolunteerRecord, keyof BaseRecord | "status" | "notes">) => {
    const record: VolunteerRecord = { ...input, id: uid("volunteer"), createdAt: nowIso(), updatedAt: nowIso(), status: "New", notes: "" };
    await putRecord("volunteers", record);
    localStorage.setItem("childvoice_cms_ping", nowIso());
    if (session && canWith(session, "volunteers")) setData((previous) => ({ ...previous, volunteers: [record, ...previous.volunteers] }));
  }, [session, canWith]);

  const submitMessage = useCallback(async (input: Omit<MessageRecord, keyof BaseRecord | "status">) => {
    const record: MessageRecord = { ...input, id: uid("message"), createdAt: nowIso(), updatedAt: nowIso(), status: "New" };
    await putRecord("messages", record);
    localStorage.setItem("childvoice_cms_ping", nowIso());
    if (session && canWith(session, "messages")) setData((previous) => ({ ...previous, messages: [record, ...previous.messages] }));
  }, [session, canWith]);

  const subscribe = useCallback(async (email: string) => {
    const records = await getRecords<SubscriberRecord>("subscribers");
    const normalized = email.trim().toLowerCase();
    if (records.some((record) => record.email === normalized && record.status === "Active")) return "You are already subscribed with this email.";
    const record: SubscriberRecord = { id: uid("subscriber"), email: normalized, status: "Active", createdAt: nowIso(), updatedAt: nowIso() };
    await putRecord("subscribers", record);
    return "Thank you. Your newsletter preference has been saved.";
  }, []);

  const refresh = useCallback(async () => { await load(session); }, [load, session]);

  const addUser = useCallback(async (name: string, email: string, role: Role, password: string) => {
    if (!session || session.role !== "super_admin") throw new Error("Only a Super Admin can create users.");
    const user = await createAccount(name, email, role, password);
    setData((previous) => ({ ...previous, users: [user, ...previous.users] }));
    await audit(session, "Created", "users", user.id, `${name} · ${role}`);
  }, [session, audit]);

  const resetPassword = useCallback(async (userId: string, password: string) => {
    if (!session || session.role !== "super_admin") throw new Error("Only a Super Admin can reset passwords.");
    const user = await resetAccountPassword(userId, password);
    setData((previous) => ({ ...previous, users: previous.users.map((item) => item.id === userId ? user : item) }));
    await audit(session, "Password reset", "users", userId, user.email);
  }, [session, audit]);

  const value = useMemo<CmsContextValue>(() => ({
    data, settings, session, loading, error, retry: start, login, logout,
    can: (collection: CollectionName) => canWith(session, collection),
    save, remove, updateSettings, submitVolunteer, submitMessage, subscribe, addUser, resetPassword, refresh,
  }), [data, settings, session, loading, error, start, login, logout, canWith, save, remove, updateSettings, submitVolunteer, submitMessage, subscribe, addUser, resetPassword, refresh]);

  return <CmsContext.Provider value={value}>{children}</CmsContext.Provider>;
}

export function useCms() {
  const context = useContext(CmsContext);
  if (!context) throw new Error("useCms must be used inside CmsProvider");
  return context;
}

/** Public components always receive publication-safe records, even during an admin session. */
export function usePublicCms() {
  const context = useCms();
  const publicData = useMemo(() => Object.fromEntries(
    Object.entries(context.data).map(([name, records]) => [
      name,
      publicCollections.includes(name as CollectionName)
        ? (records as CmsRecord[]).filter((record) => isPubliclyVisible(name as CollectionName, record))
        : records,
    ]),
  ) as unknown as typeof context.data, [context.data]);
  return useMemo(() => ({ ...context, data: publicData }), [context, publicData]);
}
