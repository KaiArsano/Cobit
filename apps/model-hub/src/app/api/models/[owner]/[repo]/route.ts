import { NextResponse } from "next/server";
import { getModel, HubApiError, isValidModelId } from "@/lib/huggingface";

type RouteContext = { params: Promise<{ owner: string; repo: string }> };

export async function GET(_request: Request, context: RouteContext) {
  const { owner, repo } = await context.params;
  const modelId = owner + "/" + repo;
  if (!isValidModelId(modelId)) {
    return NextResponse.json({ error: "Invalid model identifier." }, { status: 400 });
  }
  try {
    const model = await getModel(modelId);
    return NextResponse.json({ model });
  } catch (error) {
    const status = error instanceof HubApiError ? error.status : 502;
    const message = error instanceof Error ? error.message : "Model details could not be loaded.";
    const headers = error instanceof HubApiError && error.retryAfter
      ? { "Retry-After": error.retryAfter }
      : undefined;
    return NextResponse.json({ error: message }, { status, headers });
  }
}
