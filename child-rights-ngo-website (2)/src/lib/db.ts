import { openDB, type DBSchema, type IDBPDatabase } from "idb";
import { seedCollections, settingsSeed, uid, nowIso } from "../data/seed";
import type { CollectionName, Role, Session, Settings, UserRecord } from "../types";

interface CmsSchema extends DBSchema {
  settings: { key: string; value: Settings };
  pages: { key: string; value: Record<string, unknown> };
  news: { key: string; value: Record<string, unknown> };
  projects: { key: string; value: Record<string, unknown> };
  events: { key: string; value: Record<string, unknown> };
  stories: { key: string; value: Record<string, unknown> };
  focus: { key: string; value: Record<string, unknown> };
  team: { key: string; value: Record<string, unknown> };
  partners: { key: string; value: Record<string, unknown> };
  beneficiaries: { key: string; value: Record<string, unknown> };
  resources: { key: string; value: Record<string, unknown> };
  media: { key: string; value: Record<string, unknown> };
  galleries: { key: string; value: Record<string, unknown> };
  volunteers: { key: string; value: Record<string, unknown> };
  messages: { key: string; value: Record<string, unknown> };
  users: { key: string; value: Record<string, unknown> };
  logs: { key: string; value: Record<string, unknown> };
  subscribers: { key: string; value: Record<string, unknown> };
}

export const collectionNames: CollectionName[] = [
  "pages", "news", "projects", "events", "stories", "focus", "team", "partners",
  "beneficiaries", "resources", "media", "galleries", "volunteers", "messages", "users", "logs", "subscribers",
];

let database: Promise<IDBPDatabase<CmsSchema>> | null = null;
const db = () => {
  if (!database) {
    database = openDB<CmsSchema>("childvoice-cms", 1, {
      upgrade(instance) {
        instance.createObjectStore("settings");
        collectionNames.forEach((name) => instance.createObjectStore(name, { keyPath: "id" }));
      },
    });
  }
  return database;
};

const bytesToBase64 = (bytes: Uint8Array) => {
  let binary = "";
  bytes.forEach((byte) => { binary += String.fromCharCode(byte); });
  return btoa(binary);
};
const base64ToBytes = (value: string) => Uint8Array.from(atob(value), (char) => char.charCodeAt(0));

export async function hashPassword(password: string, salt?: string) {
  if (!globalThis.crypto?.subtle) throw new Error("Secure password hashing requires a browser with Web Crypto support.");
  const saltBytes = salt ? base64ToBytes(salt) : globalThis.crypto.getRandomValues(new Uint8Array(16));
  const key = await globalThis.crypto.subtle.importKey("raw", new TextEncoder().encode(password), "PBKDF2", false, ["deriveBits"]);
  const bits = await globalThis.crypto.subtle.deriveBits(
    { name: "PBKDF2", hash: "SHA-256", salt: saltBytes as BufferSource, iterations: 120000 },
    key,
    256,
  );
  return { salt: bytesToBase64(saltBytes), passwordHash: bytesToBase64(new Uint8Array(bits)) };
}

async function createUser(name: string, email: string, role: Role, password: string): Promise<UserRecord> {
  const hashed = await hashPassword(password);
  return { id: uid("user"), name, email: email.toLowerCase(), role, active: true, createdAt: nowIso(), updatedAt: nowIso(), ...hashed };
}

let initialization: Promise<IDBPDatabase<CmsSchema>> | null = null;
export function initializeDatabase() {
  if (!initialization) {
    initialization = (async () => {
      const instance = await db();
      const existing = await instance.get("settings", "settings");
      if (!existing) {
        const users = await Promise.all([
          createUser("Demo Super Admin", "admin@childvoice.example", "super_admin", "DemoAdmin!2026"),
          createUser("Demo Editor", "editor@childvoice.example", "editor", "DemoEditor!2026"),
          createUser("Demo Author", "author@childvoice.example", "author", "DemoAuthor!2026"),
        ]);
        const transaction = instance.transaction(["settings", ...collectionNames], "readwrite");
        await transaction.objectStore("settings").put(settingsSeed, "settings");
        for (const [name, records] of Object.entries(seedCollections)) {
          const store = transaction.objectStore(name as CollectionName);
          for (const record of records) await store.put(record as unknown as Record<string, unknown>);
        }
        for (const user of users) await transaction.objectStore("users").put(user as unknown as Record<string, unknown>);
        await transaction.done;
      }
      return instance;
    })().catch((error) => {
      initialization = null;
      throw error;
    });
  }
  return initialization;
}

export async function getSettings() {
  const instance = await initializeDatabase();
  const stored = await instance.get("settings", "settings");
  return stored ? { ...settingsSeed, ...stored, socials: { ...settingsSeed.socials, ...stored.socials } } : settingsSeed;
}

export async function saveSettings(settings: Settings) {
  const instance = await initializeDatabase();
  await instance.put("settings", settings, "settings");
  return settings;
}

export async function getRecords<T>(collection: CollectionName): Promise<T[]> {
  const instance = await initializeDatabase();
  return (await instance.getAll(collection)) as T[];
}

export async function putRecord<T extends { id: string }>(collection: CollectionName, record: T) {
  const instance = await initializeDatabase();
  await instance.put(collection, record as unknown as Record<string, unknown>);
  return record;
}

export async function deleteRecord(collection: CollectionName, id: string) {
  const instance = await initializeDatabase();
  await instance.delete(collection, id);
}

export async function authenticate(email: string, password: string): Promise<Session> {
  const users = await getRecords<UserRecord>("users");
  const user = users.find((item) => item.email.toLowerCase() === email.trim().toLowerCase());
  if (!user || !user.active) throw new Error("Email or password is incorrect, or this account is inactive.");
  const { passwordHash } = await hashPassword(password, user.salt);
  if (passwordHash !== user.passwordHash) throw new Error("Email or password is incorrect, or this account is inactive.");
  const updated = { ...user, lastLogin: nowIso(), updatedAt: nowIso() };
  await putRecord("users", updated);
  const session: Session = {
    userId: user.id,
    name: user.name,
    email: user.email,
    role: user.role,
    token: bytesToBase64(globalThis.crypto.getRandomValues(new Uint8Array(32))),
    expiresAt: Date.now() + 8 * 60 * 60 * 1000,
  };
  localStorage.setItem("childvoice_session", JSON.stringify(session));
  return session;
}

export async function validateSession(): Promise<Session | null> {
  const raw = localStorage.getItem("childvoice_session");
  if (!raw) return null;
  try {
    const session = JSON.parse(raw) as Session;
    if (!session.token || session.expiresAt < Date.now()) throw new Error("Expired");
    const users = await getRecords<UserRecord>("users");
    const user = users.find((item) => item.id === session.userId && item.active);
    if (!user) throw new Error("Inactive");
    return { ...session, role: user.role, name: user.name, email: user.email };
  } catch {
    localStorage.removeItem("childvoice_session");
    return null;
  }
}

export function clearSession() {
  localStorage.removeItem("childvoice_session");
}

export async function createAccount(name: string, email: string, role: Role, password: string) {
  const users = await getRecords<UserRecord>("users");
  if (users.some((user) => user.email.toLowerCase() === email.toLowerCase())) throw new Error("An account with this email already exists.");
  const user = await createUser(name, email, role, password);
  await putRecord("users", user);
  return user;
}

export async function resetAccountPassword(userId: string, password: string) {
  const users = await getRecords<UserRecord>("users");
  const user = users.find((item) => item.id === userId);
  if (!user) throw new Error("User not found.");
  const hashed = await hashPassword(password);
  const updated = { ...user, ...hashed, updatedAt: nowIso() };
  await putRecord("users", updated);
  return updated;
}

export function downloadBlob(blob: Blob, filename: string) {
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement("a");
  anchor.href = url;
  anchor.download = filename;
  document.body.appendChild(anchor);
  anchor.click();
  anchor.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
