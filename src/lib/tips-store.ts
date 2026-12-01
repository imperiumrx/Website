import "server-only";

import { randomUUID } from "node:crypto";
import { mkdir, readFile, readdir, rename, rm, writeFile } from "node:fs/promises";
import path from "node:path";
import type { TipInput } from "@/lib/validation";

export type TipStatus = "NEW" | "IN REVIEW" | "ARCHIVED";

export type TipRecord = {
  id: string;
  createdAt: string;
  subject: string;
  institution: string;
  category: string;
  description: string;
  preferredContact: string;
  status: TipStatus;
  files: { storedName: string; originalName: string; size: number; type: string }[];
};

const configuredRoot = process.env.TIPS_DIR?.trim();
const ROOT = configuredRoot
  ? path.resolve(configuredRoot)
  : path.join(process.cwd(), ".private", "tips");

async function ensureRoot() {
  await mkdir(ROOT, { recursive: true, mode: 0o700 });
  return ROOT;
}

function safeId(id: string): boolean {
  return /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(id);
}

function safeFileName(name: string): boolean {
  if (!name || name.length > 255) return false;
  if (name === "." || name === "..") return false;
  if (name !== path.basename(name)) return false;
  return !name.includes("/") && !name.includes("\\") && !name.includes("\0");
}

function recordPath(id: string): string {
  return path.join(ROOT, id, "submission.json");
}

export async function saveTip(input: TipInput, files: File[]): Promise<string> {
  await ensureRoot();
  const id = randomUUID();
  const dir = path.join(ROOT, id);
  await mkdir(dir, { recursive: true, mode: 0o700 });

  try {
    const storedFiles: TipRecord["files"] = [];
    for (const file of files) {
      const originalName = path
        .basename(file.name)
        .replace(/[^a-zA-Z0-9._-]/g, "_")
        .slice(0, 120);
      const storedName = `${randomUUID()}-${originalName}`;
      const bytes = Buffer.from(await file.arrayBuffer());
      await writeFile(path.join(dir, storedName), bytes, { mode: 0o600 });
      storedFiles.push({
        storedName,
        originalName,
        size: bytes.length,
        type: file.type || "application/octet-stream",
      });
    }

    const record: TipRecord = {
      id,
      createdAt: new Date().toISOString(),
      subject: input.subject,
      institution: input.institution,
      category: input.category,
      description: input.description,
      preferredContact: input.preferredContact,
      status: "NEW",
      files: storedFiles,
    };

    await writeFile(recordPath(id), JSON.stringify(record, null, 2), { mode: 0o600 });
    return id;
  } catch (error) {
    // Do not leave a partial submission directory behind if a write fails.
    await rm(dir, { recursive: true, force: true }).catch(() => undefined);
    throw error;
  }
}

export async function listTips(): Promise<TipRecord[]> {
  await ensureRoot();
  const entries = await readdir(ROOT, { withFileTypes: true });
  const records = await Promise.all(
    entries
      .filter((entry) => entry.isDirectory() && safeId(entry.name))
      .map(async (entry) => {
        try {
          const raw = await readFile(recordPath(entry.name), "utf8");
          return JSON.parse(raw) as TipRecord;
        } catch {
          return null;
        }
      }),
  );

  return records
    .filter((record): record is TipRecord => record !== null)
    .sort((a, b) => b.createdAt.localeCompare(a.createdAt));
}

export async function getTip(id: string): Promise<TipRecord | null> {
  if (!safeId(id)) return null;
  await ensureRoot();
  try {
    const raw = await readFile(recordPath(id), "utf8");
    return JSON.parse(raw) as TipRecord;
  } catch {
    return null;
  }
}

export async function setTipStatus(id: string, status: TipStatus): Promise<TipRecord | null> {
  const record = await getTip(id);
  if (!record) return null;
  const updated = { ...record, status };
  const tempPath = `${recordPath(id)}.tmp`;
  await writeFile(tempPath, JSON.stringify(updated, null, 2), { mode: 0o600 });
  await rename(tempPath, recordPath(id));
  return updated;
}

export async function getTipFilePath(id: string, storedName: string): Promise<string | null> {
  if (!safeId(id) || !safeFileName(storedName)) return null;
  const record = await getTip(id);
  if (!record?.files.some((file) => file.storedName === storedName)) return null;
  return path.join(ROOT, id, storedName);
}
