import "server-only";
import { randomUUID } from "node:crypto";
import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";
import type { MediaKind } from "@prisma/client";
import { db } from "@/lib/db";

export const MAX_FILE_BYTES = 5 * 1024 * 1024; // 5 MB per file

const PHOTO_MIMES = new Set(["image/jpeg", "image/png", "image/webp"]);
const DOC_MIMES = new Set(["image/jpeg", "image/png", "image/webp", "application/pdf"]);

export function mediaDir(): string {
  return process.env.MEDIA_DIR ?? path.join(process.cwd(), "media");
}

export function allowedMimesFor(kind: MediaKind): Set<string> {
  return kind === "PHOTO" ? PHOTO_MIMES : DOC_MIMES;
}

const EXT_BY_MIME: Record<string, string> = {
  "image/jpeg": "jpg",
  "image/png": "png",
  "image/webp": "webp",
  "application/pdf": "pdf",
};

export interface SavedUpload {
  kind: MediaKind;
  storagePath: string;
  originalName: string;
  mime: string;
  sizeBytes: number;
}

/**
 * Validate + persist one uploaded file to MEDIA_DIR/<userId>/<uuid>.<ext>
 * and index it in the media_files table. Returns null for empty file inputs.
 * Throws Error with a user-facing message on validation failure.
 */
export async function saveUpload(params: {
  file: File;
  kind: MediaKind;
  ownerUserId: string;
  mechanicId?: string | null;
}): Promise<SavedUpload & { id: string }> {
  const { file, kind, ownerUserId } = params;
  if (!file || file.size === 0) throw new Error("No file was uploaded.");
  if (file.size > MAX_FILE_BYTES)
    throw new Error(`"${file.name}" is larger than 5 MB. Please upload a smaller file.`);
  if (!allowedMimesFor(kind).has(file.type))
    throw new Error(
      kind === "PHOTO"
        ? "Photo must be a JPG, PNG or WebP image."
        : `"${file.name}" must be a JPG, PNG, WebP or PDF.`,
    );

  const ext = EXT_BY_MIME[file.type] ?? "bin";
  const storagePath = `${ownerUserId}/${randomUUID()}.${ext}`;
  const abs = path.join(/*turbopackIgnore: true*/ mediaDir(), storagePath);
  await mkdir(path.dirname(abs), { recursive: true });
  await writeFile(abs, Buffer.from(await file.arrayBuffer()));

  const row = await db.mediaFile.create({
    data: {
      ownerUserId,
      mechanicId: params.mechanicId ?? ownerUserId,
      kind,
      storagePath,
      originalName: file.name.slice(0, 200),
      mime: file.type,
      sizeBytes: file.size,
    },
  });
  return { id: row.id, kind, storagePath, originalName: row.originalName, mime: row.mime, sizeBytes: row.sizeBytes };
}

/** Resolve an indexed storage path to an absolute path inside MEDIA_DIR (traversal-safe). */
export function resolveMediaPath(storagePath: string): string {
  const root = path.resolve(/*turbopackIgnore: true*/ mediaDir());
  const abs = path.resolve(root, storagePath);
  if (!abs.startsWith(root + path.sep)) throw new Error("Invalid media path.");
  return abs;
}
