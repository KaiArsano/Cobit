import type { Metadata } from "next";
import { ModelDetail } from "@/components/ModelDetail";

type PageProps = { params: Promise<{ owner: string; repo: string }> };

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { owner, repo } = await params;
  return { title: owner + "/" + repo + " · AI Models · Cobit" };
}

export default async function ModelPage({ params }: PageProps) {
  const { owner, repo } = await params;
  return <ModelDetail owner={owner} repo={repo} />;
}
