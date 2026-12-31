import { NextRequest, NextResponse } from "next/server";
import {
  buildHubDownloadUrl,
  isSafeRepoPath,
  isValidModelId,
  isValidRevision,
} from "@/lib/huggingface";

type RouteContext = { params: Promise<{ owner: string; repo: string }> };

export async function GET(request: NextRequest, context: RouteContext) {
  const { owner, repo } = await context.params;
  const modelId = owner + "/" + repo;
  const revision = request.nextUrl.searchParams.get("revision") ?? "";
  const filePath = request.nextUrl.searchParams.get("path") ?? "";

  if (!isValidModelId(modelId) || !isValidRevision(revision) || !isSafeRepoPath(filePath)) {
    return NextResponse.json({ error: "Invalid model file download request." }, { status: 400 });
  }

  // Large files are downloaded directly from the upstream Hub. Cobit never
  // proxies, stores, executes, or modifies model binaries.
  const upstream = buildHubDownloadUrl(modelId, revision, filePath);
  return NextResponse.redirect(upstream, 307);
}
