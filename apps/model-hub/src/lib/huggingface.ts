export const HUB_ORIGIN = "https://huggingface.co";
const MODEL_SEGMENT = /^[A-Za-z0-9][A-Za-z0-9._-]{0,95}$/;
const REVISION_SHA = /^[a-f0-9]{40}$/i;

export interface ModelCardData {
  license?: string | null;
  language?: string[] | null;
  library_name?: string | null;
  pipeline_tag?: string | null;
  datasets?: string[] | null;
  tags?: string[] | null;
}

export interface HuggingFaceModel {
  id: string;
  author?: string | null;
  downloads?: number | null;
  downloadsAllTime?: number | null;
  likes?: number | null;
  pipeline_tag?: string | null;
  library_name?: string | null;
  tags?: string[];
  sha?: string | null;
  lastModified?: string | null;
  gated?: boolean | "auto" | "manual" | null;
  cardData?: ModelCardData | null;
  safetensors?: { total?: number; parameters?: Record<string, number> } | null;
  usedStorage?: number | null;
}

export interface ModelFile {
  type: "file" | "directory";
  path: string;
  size?: number;
  oid?: string;
  lfs?: { size?: number; sha256?: string; oid?: string } | null;
  security?: {
    safe?: boolean;
    status?: string;
    pickle_imports?: string[];
    av_scan?: { status?: string };
  } | null;
}

export interface ModelFilePage {
  files: ModelFile[];
  nextCursor: string | null;
}

export class HubApiError extends Error {
  public readonly status: number;
  public readonly retryAfter: string | null;

  constructor(message: string, status: number, retryAfter: string | null = null) {
    super(message);
    this.name = "HubApiError";
    this.status = status;
    this.retryAfter = retryAfter;
  }
}

export function isValidModelId(value: string): boolean {
  const parts = value.split("/");
  return parts.length === 2 && parts.every((part) => MODEL_SEGMENT.test(part));
}

export function isValidRevision(value: string): boolean {
  return REVISION_SHA.test(value);
}

export function isSafeRepoPath(value: string): boolean {
  if (!value || value.length > 512 || value.startsWith("/") || value.includes("\\") || value.includes("%")) {
    return false;
  }
  if (/[\u0000-\u001f\u007f]/.test(value)) return false;
  const segments = value.split("/");
  return segments.every((segment) => segment.length > 0 && segment !== "." && segment !== "..");
}

export function buildHubDownloadUrl(modelId: string, revision: string, filePath: string): string {
  if (!isValidModelId(modelId) || !isValidRevision(revision) || !isSafeRepoPath(filePath)) {
    throw new TypeError("Invalid model, revision, or file path.");
  }
  const encodedId = modelId.split("/").map(encodeURIComponent).join("/");
  const encodedPath = filePath.split("/").map(encodeURIComponent).join("/");
  const url = new URL("/" + encodedId + "/resolve/" + revision + "/" + encodedPath, HUB_ORIGIN);
  url.searchParams.set("download", "true");
  return url.toString();
}

export function modelLicense(model: HuggingFaceModel): string | null {
  const cardLicense = model.cardData?.license;
  if (typeof cardLicense === "string" && cardLicense.trim()) return cardLicense.trim();
  const tag = model.tags?.find((item) => item.startsWith("license:"));
  return tag ? tag.slice("license:".length) : null;
}

export function isGatedModel(model: HuggingFaceModel): boolean {
  return model.gated === true || model.gated === "auto" || model.gated === "manual";
}

export function modelLicensePresentation(model: HuggingFaceModel): { label: string; notice: string | null } {
  const license = modelLicense(model);
  return {
    label: license ?? "No licence detected",
    notice: license
      ? null
      : "No licence detected. Repository visibility does not grant permission to reuse, modify or redistribute this model. Review its original model card and terms.",
  };
}

export function modelAccessPresentation(model: HuggingFaceModel): {
  isGated: boolean;
  label: string;
  notice: string | null;
} {
  const isGated = isGatedModel(model);
  return {
    isGated,
    label: isGated ? "Access gated on Hugging Face" : "Public repository",
    notice: isGated
      ? "This model has access restrictions. Obtain access from its publisher on Hugging Face and use your own authorized browser or CLI session. Cobit does not collect or store Hub access tokens."
      : null,
  };
}

export function fileSafetyNote(filePath: string): "safetensors" | "pickle-risk" | "ordinary" {
  const name = filePath.toLowerCase();
  if (name.endsWith(".safetensors")) return "safetensors";
  if (/\.(bin|pt|pth|pkl|pickle|ckpt)$/.test(name)) return "pickle-risk";
  return "ordinary";
}

function buildExpandedUrl(path: string, properties: string[]): URL {
  const url = new URL(path, HUB_ORIGIN);
  for (const property of properties) url.searchParams.append("expand[]", property);
  return url;
}

async function fetchHubJson<T>(url: URL, revalidateSeconds: number): Promise<T> {
  const init: RequestInit & { next?: { revalidate: number } } = {
    headers: {
      Accept: "application/json",
      "User-Agent": "CobitAIModelHub/0.1 (+https://github.com/KaiArsano/Cobit)",
    },
    next: { revalidate: revalidateSeconds },
    signal: AbortSignal.timeout(12_000),
  };

  let response: Response;
  try {
    response = await fetch(url, init);
  } catch {
    throw new HubApiError("The model catalogue could not be reached. Please try again.", 503);
  }

  if (!response.ok) {
    const status = response.status === 429 ? 429 : response.status;
    const message = status === 404
      ? "This model could not be found or is not publicly accessible."
      : status === 429
        ? "The model catalogue is temporarily rate-limiting requests. Please try again shortly."
        : status === 401 || status === 403
          ? "This model requires access that is not available to this public catalogue request."
          : "The model catalogue returned an error. Please try again.";
    throw new HubApiError(message, status, response.headers.get("retry-after"));
  }

  try {
    return (await response.json()) as T;
  } catch {
    throw new HubApiError("The model catalogue returned an unreadable response.", 502);
  }
}

const MODEL_EXPANSIONS = [
  "author", "cardData", "downloads", "gated", "lastModified", "library_name",
  "likes", "pipeline_tag", "safetensors", "sha", "tags", "usedStorage",
];

export type ModelSort = "downloads" | "likes" | "lastModified";

export async function searchModels(options: {
  search: string;
  task: string;
  sort: ModelSort;
  limit: number;
}): Promise<HuggingFaceModel[]> {
  const url = buildExpandedUrl("/api/models", MODEL_EXPANSIONS);
  if (options.search) url.searchParams.set("search", options.search);
  if (options.task) url.searchParams.set("pipeline_tag", options.task);
  url.searchParams.set("limit", String(options.limit));
  url.searchParams.set("sort", options.sort);
  url.searchParams.set("direction", "-1");
  return fetchHubJson<HuggingFaceModel[]>(url, 90);
}

export async function getModel(modelId: string): Promise<HuggingFaceModel> {
  if (!isValidModelId(modelId)) throw new HubApiError("Invalid model identifier.", 400);
  const encodedId = modelId.split("/").map(encodeURIComponent).join("/");
  const url = buildExpandedUrl("/api/models/" + encodedId, MODEL_EXPANSIONS);
  return fetchHubJson<HuggingFaceModel>(url, 300);
}

function nextCursorFromLink(linkHeader: string | null): string | null {
  if (!linkHeader) return null;
  const match = /<([^>]+)>\s*;\s*rel="next"/i.exec(linkHeader);
  if (!match) return null;
  try {
    const next = new URL(match[1]);
    if (next.origin !== HUB_ORIGIN) return null;
    const cursor = next.searchParams.get("cursor");
    return cursor && cursor.length <= 2048 ? cursor : null;
  } catch {
    return null;
  }
}

export async function getModelFiles(
  modelId: string,
  revision: string,
  cursor?: string,
): Promise<ModelFilePage> {
  if (!isValidModelId(modelId) || !isValidRevision(revision)) {
    throw new HubApiError("Invalid model identifier or revision.", 400);
  }
  if (cursor && cursor.length > 2048) throw new HubApiError("Invalid file-list cursor.", 400);

  const encodedId = modelId.split("/").map(encodeURIComponent).join("/");
  const url = new URL("/api/models/" + encodedId + "/tree/" + revision, HUB_ORIGIN);
  url.searchParams.set("recursive", "true");
  url.searchParams.set("expand", "true");
  if (cursor) url.searchParams.set("cursor", cursor);

  const init: RequestInit & { next?: { revalidate: number } } = {
    headers: {
      Accept: "application/json",
      "User-Agent": "CobitAIModelHub/0.1 (+https://github.com/KaiArsano/Cobit)",
    },
    next: { revalidate: 300 },
    signal: AbortSignal.timeout(15_000),
  };

  let response: Response;
  try {
    response = await fetch(url, init);
  } catch {
    throw new HubApiError("The model file list could not be reached. Please try again.", 503);
  }
  if (!response.ok) {
    const status = response.status === 429 ? 429 : response.status;
    const message = status === 404
      ? "The model files could not be found at this revision."
      : status === 429
        ? "The model catalogue is temporarily rate-limiting file-list requests."
        : "The model file list could not be loaded.";
    throw new HubApiError(message, status, response.headers.get("retry-after"));
  }

  let files: ModelFile[];
  try {
    files = (await response.json()) as ModelFile[];
  } catch {
    throw new HubApiError("The model file list returned an unreadable response.", 502);
  }
  if (!Array.isArray(files)) throw new HubApiError("The model file list had an unexpected shape.", 502);

  const validFiles = files.filter((file) =>
    file && (file.type === "file" || file.type === "directory") && isSafeRepoPath(file.path),
  );
  return { files: validFiles, nextCursor: nextCursorFromLink(response.headers.get("link")) };
}

export function formatBytes(bytes?: number | null): string {
  if (typeof bytes !== "number" || !Number.isFinite(bytes) || bytes < 0) return "Size unavailable";
  if (bytes === 0) return "0 B";
  const units = ["B", "KB", "MB", "GB", "TB"];
  const index = Math.min(Math.floor(Math.log(bytes) / Math.log(1024)), units.length - 1);
  return (bytes / 1024 ** index).toFixed(index === 0 ? 0 : 1) + " " + units[index];
}

export function formatCount(value?: number | null): string {
  if (typeof value !== "number" || !Number.isFinite(value)) return "—";
  return new Intl.NumberFormat("en", { notation: "compact", maximumFractionDigits: 1 }).format(value);
}
