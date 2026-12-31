"use client";

import Link from "next/link";
import { useEffect, useState, type ChangeEvent } from "react";
import type { HuggingFaceModel } from "@/lib/huggingface";
import { formatBytes, formatCount, modelLicense } from "@/lib/huggingface";

const TASKS = [
  ["", "All tasks"],
  ["text-generation", "Text generation"],
  ["text2text-generation", "Text-to-text"],
  ["image-classification", "Image classification"],
  ["text-to-image", "Text to image"],
  ["automatic-speech-recognition", "Speech recognition"],
  ["text-to-speech", "Text to speech"],
  ["feature-extraction", "Embeddings"],
] as const;

function modelHref(id: string): string {
  const [owner, repo] = id.split("/");
  return "/models/" + encodeURIComponent(owner) + "/" + encodeURIComponent(repo);
}

function ModelCard({ model }: { model: HuggingFaceModel }) {
  const license = modelLicense(model);
  return (
    <article className="model-card">
      <div className="model-card-topline">
        <span className="eyebrow">{model.pipeline_tag?.replaceAll("-", " ") ?? "AI model"}</span>
        {model.gated ? <span className="pill pill-warn">Access gated</span> : <span className="pill">Public</span>}
      </div>
      <h2><Link href={modelHref(model.id)}>{model.id}</Link></h2>
      <p className="muted model-author">by {model.author ?? model.id.split("/")[0]}</p>
      <div className="model-stats">
        <span>↓ {formatCount(model.downloads)} downloads / 30d</span>
        <span>♡ {formatCount(model.likes)} likes</span>
        <span>{formatBytes(model.usedStorage)}</span>
      </div>
      <div className="tag-row">
        <span className="tag">{license ?? "No licence detected"}</span>
        {model.library_name && <span className="tag">{model.library_name}</span>}
      </div>
      <Link className="card-link" href={modelHref(model.id)}>View model <span aria-hidden="true">→</span></Link>
    </article>
  );
}

export function ModelBrowser() {
  const [search, setSearch] = useState("");
  const [task, setTask] = useState("");
  const [sort, setSort] = useState("downloads");
  const [models, setModels] = useState<HuggingFaceModel[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const controller = new AbortController();
    const timer = window.setTimeout(async () => {
      setLoading(true);
      setError(null);
      const params = new URLSearchParams({ search: search.trim(), task, sort, limit: "24" });
      try {
        const response = await fetch("/api/models?" + params.toString(), {
          signal: controller.signal,
          headers: { Accept: "application/json" },
        });
        const payload = await response.json() as { models?: HuggingFaceModel[]; error?: string };
        if (!response.ok) throw new Error(payload.error ?? "Model search failed.");
        setModels(Array.isArray(payload.models) ? payload.models : []);
      } catch (cause) {
        if (controller.signal.aborted) return;
        setError(cause instanceof Error ? cause.message : "Model search failed.");
        setModels([]);
      } finally {
        if (!controller.signal.aborted) setLoading(false);
      }
    }, 250);

    return () => {
      window.clearTimeout(timer);
      controller.abort();
    };
  }, [search, task, sort]);

  return (
    <>
      <section className="search-panel" aria-label="Search AI models">
        <label className="search-label" htmlFor="model-search">Find a model</label>
        <input
          id="model-search"
          className="search-input"
          type="search"
          value={search}
          onChange={(event: ChangeEvent<HTMLInputElement>) => setSearch(event.target.value)}
          placeholder="Search by model, publisher or capability"
          maxLength={100}
        />
        <div className="filter-row">
          <label>
            <span>Task</span>
            <select value={task} onChange={(event: ChangeEvent<HTMLSelectElement>) => setTask(event.target.value)}>
              {TASKS.map(([value, label]) => <option key={value || "all"} value={value}>{label}</option>)}
            </select>
          </label>
          <label>
            <span>Sort by</span>
            <select value={sort} onChange={(event: ChangeEvent<HTMLSelectElement>) => setSort(event.target.value)}>
              <option value="downloads">Most downloaded</option>
              <option value="likes">Most liked</option>
              <option value="lastModified">Recently updated</option>
            </select>
          </label>
        </div>
      </section>

      <section className="results-section" aria-live="polite">
        <div className="section-heading">
          <div>
            <p className="eyebrow">Hugging Face Hub catalogue</p>
            <h2>{search ? "Results for “" + search + "”" : "Explore popular models"}</h2>
          </div>
          <span className="result-count">{loading ? "Searching…" : models.length + " models"}</span>
        </div>
        {error && <div className="notice notice-error" role="alert">{error}</div>}
        {loading && <div className="loading-grid" aria-label="Loading models"><div /><div /><div /></div>}
        {!loading && !error && models.length === 0 && (
          <div className="empty-state"><h3>No models found</h3><p>Try a broader search or choose another task.</p></div>
        )}
        {!loading && models.length > 0 && (
          <div className="model-grid">{models.map((model) => <ModelCard key={model.id} model={model} />)}</div>
        )}
      </section>
    </>
  );
}
