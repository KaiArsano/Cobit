import { NextRequest, NextResponse } from "next/server";
import { getModelFiles, HubApiError, isValidModelId, isValidRevision } from "@/lib/huggingface";

type RouteContext = { params: Promise<{ owner: string; repo: string }> };

export async function GET(request: NextRequest, context: RouteContext) {
  const { owner, repo } = await context.params;
  const modelId = owner + "/" + repo;
  const revision = request.nextUrl.searchParams.get("revision") ?? "";
  const cursor = request.nextUrl.searchParams.get("cursor") ?? undefined;
  if (!isValidModelId(modelId) || !isValidRevision(revision)) {
    return NextResponse.json({ error: "A valid model and immutable revision are required." }, { status: 400 });
  }
  if (cursor && cursor.length > 2048) {
    return NextResponse.json({ error: "Invalid file-list cursor." }, { status: 400 });
  }

  try {
    const page = await getModelFiles(modelId, revision, cursor);
    return NextResponse.json(page);
  } catch (error) {
    const status = error instanceof HubApiError ? error.status : 502;
    const message = error instanceof Error ? error.message : "Model files could not be loaded.";
    const headers = error instanceof HubApiError && error.retryAfter
      ? { "Retry-After": error.retryAfter }
      : undefined;
    return NextResponse.json({ error: message }, { status, headers });
  }
}
