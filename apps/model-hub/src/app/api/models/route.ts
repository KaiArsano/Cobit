import { NextRequest, NextResponse } from "next/server";
import { HubApiError, searchModels, type ModelSort } from "@/lib/huggingface";

const ALLOWED_SORTS = new Set<ModelSort>(["downloads", "likes", "lastModified"]);
const ALLOWED_TASKS = new Set([
  "text-generation", "text2text-generation", "text-classification",
  "question-answering", "summarization", "translation", "image-classification",
  "text-to-image", "image-to-text", "automatic-speech-recognition",
  "text-to-speech", "feature-extraction",
]);

export async function GET(request: NextRequest) {
  const params = request.nextUrl.searchParams;
  const search = (params.get("search") ?? "").trim().slice(0, 100);
  const requestedTask = params.get("task") ?? "";
  const requestedSort = params.get("sort") ?? "downloads";
  const rawLimit = Number(params.get("limit") ?? 24);
  const limit = Number.isFinite(rawLimit) ? Math.min(Math.max(Math.trunc(rawLimit), 1), 30) : 24;

  if (requestedTask && !ALLOWED_TASKS.has(requestedTask)) {
    return NextResponse.json({ error: "Unsupported task filter." }, { status: 400 });
  }
  const sort: ModelSort = ALLOWED_SORTS.has(requestedSort as ModelSort)
    ? requestedSort as ModelSort
    : "downloads";

  try {
    const models = await searchModels({ search, task: requestedTask, sort, limit });
    return NextResponse.json({ models });
  } catch (error) {
    const status = error instanceof HubApiError ? error.status : 502;
    const message = error instanceof Error ? error.message : "Model search failed.";
    const headers = error instanceof HubApiError && error.retryAfter
      ? { "Retry-After": error.retryAfter }
      : undefined;
    return NextResponse.json({ error: message }, { status, headers });
  }
}
