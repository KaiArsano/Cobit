"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import type { HuggingFaceModel, ModelFile, ModelFilePage } from "@/lib/huggingface";
import {
  fileSafetyNote,
  formatBytes,
  formatCount,
  isGatedModel,
  modelLicense,
} from "@/lib/huggingface";

function fileDownloadHref(owner: string, repo: string, revision: string, path: string): string {
  const params = new URLSearchParams({ revision, path });
  return "/api/models/" + encodeURIComponent(owner) + "/" + encodeURIComponent(repo) + "/download?" + params.toString();
}

function ModelFileRow({ file, owner, repo, revision }: {
  file: ModelFile;
  owner: string;
  repo: string;
  revision: string;
}) {
  const safety = fileSafetyNote(file.path);
  const size = file.lfs?.size ?? file.size;
  return (
    <li className="file-row">
      <div className="file-info">
        <span className="file-name">{file.path}</span>
        <span className="file-meta">
          {formatBytes(size)}
          {file.lfs?.sha256 && <span title="SHA-256 digest"> · SHA-256 {file.lfs.sha256.slice(0, 12)}…</span>}
        </span>
        {safety === "pickle-risk" && (
          <span className="file-warning">Pickle-based format: loading this file can execute code in some ML runtimes.</span>
        )}
        {safety === "safetensors" && <span className="file-safe">Safetensors format · data-only tensor format</span>}
      </div>
      <a className="button button-small button-secondary" href={fileDownloadHref(owner, repo, revision, file.path)}>
        Download
      </a>
    </li>
  );
}

export function ModelDetail({ owner, repo }: { owner: string; repo: string }) {
  const [model, setModel] = useState<HuggingFaceModel | null>(null);
  const [files, setFiles] = useState<ModelFile[]>([]);
  const [nextCursor, setNextCursor] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [loadingMore, setLoadingMore] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [copyState, setCopyState] = useState("Copy command");
  const modelId = owner + "/" + repo;

  useEffect(() => {
    const controller = new AbortController();
    async function load() {
      setLoading(true);
      setError(null);
      try {
        const modelResponse = await fetch("/api/models/" + encodeURIComponent(owner) + "/" + encodeURIComponent(repo), {
          signal: controller.signal,
          headers: { Accept: "application/json" },
        });
        const modelPayload = await modelResponse.json() as { model?: HuggingFaceModel; error?: string };
        if (!modelResponse.ok || !modelPayload.model) {
          throw new Error(modelPayload.error ?? "Model details could not be loaded.");
        }
        setModel(modelPayload.model);

        // Resolve the current commit first, then list files at that exact revision.
        const revision = modelPayload.model.sha;
        if (!revision) throw new Error("The Hub did not provide an immutable revision for this model.");
        const params = new URLSearchParams({ revision });
        const filesResponse = await fetch(
          "/api/models/" + encodeURIComponent(owner) + "/" + encodeURIComponent(repo) + "/files?" + params.toString(),
          { signal: controller.signal, headers: { Accept: "application/json" } },
        );
        const payload = await filesResponse.json() as ModelFilePage & { error?: string };
        if (!filesResponse.ok) throw new Error(payload.error ?? "Model files could not be loaded.");
        setFiles(Array.isArray(payload.files) ? payload.files.filter((item) => item.type === "file") : []);
        setNextCursor(payload.nextCursor ?? null);
      } catch (cause) {
        if (controller.signal.aborted) return;
        setError(cause instanceof Error ? cause.message : "Model details could not be loaded.");
      } finally {
        if (!controller.signal.aborted) setLoading(false);
      }
    }
    void load();
    return () => controller.abort();
  }, [owner, repo]);

  const orderedFiles = useMemo(() => [...files].sort((a, b) => {
    const rank = (file: ModelFile) => file.path.toLowerCase().endsWith(".safetensors") ? 0 : 1;
    return rank(a) - rank(b) || a.path.localeCompare(b.path);
  }), [files]);
  const license = model ? modelLicense(model) : null;
  const hasSafetensors = (model?.safetensors?.total ?? 0) > 0 || orderedFiles.some((file) => file.path.toLowerCase().endsWith(".safetensors"));
  const command = model?.sha
    ? "hf download " + modelId + " --revision " + model.sha + " --local-dir ./" + repo.replace(/[^A-Za-z0-9._-]/g, "-")
    : "";

  async function loadMore() {
    if (!model?.sha || !nextCursor || loadingMore) return;
    setLoadingMore(true);
    try {
      const params = new URLSearchParams({ revision: model.sha, cursor: nextCursor });
      const response = await fetch(
        "/api/models/" + encodeURIComponent(owner) + "/" + encodeURIComponent(repo) + "/files?" + params.toString(),
        { headers: { Accept: "application/json" } },
      );
      const payload = await response.json() as ModelFilePage & { error?: string };
      if (!response.ok) throw new Error(payload.error ?? "More files could not be loaded.");
      setFiles((current) => [...current, ...(payload.files ?? []).filter((item) => item.type === "file")]);
      setNextCursor(payload.nextCursor ?? null);
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "More files could not be loaded.");
    } finally {
      setLoadingMore(false);
    }
  }

  async function copyDownloadCommand() {
    if (!command) return;
    try {
      await navigator.clipboard.writeText(command);
      setCopyState("Copied");
      window.setTimeout(() => setCopyState("Copy command"), 1800);
    } catch {
      setCopyState("Clipboard unavailable");
    }
  }

  if (loading) return <div className="page-shell"><div className="notice">Loading model information and files…</div></div>;
  if (error && !model) return <div className="page-shell"><div className="notice notice-error" role="alert">{error}</div><Link href="/">← Back to models</Link></div>;
  if (!model) return null;

  const gated = isGatedModel(model);
  return (
    <div className="page-shell">
      <div className="breadcrumbs"><Link href="/">AI Models</Link><span>/</span><span>{modelId}</span></div>
      <section className="detail-hero">
        <div className="detail-title-row">
          <div>
            <p className="eyebrow">Hugging Face model repository</p>
            <h1>{model.id}</h1>
            <p className="muted">Published by <strong>{model.author ?? owner}</strong></p>
          </div>
          <a className="button button-secondary" href={"https://huggingface.co/" + encodeURIComponent(owner) + "/" + encodeURIComponent(repo)} target="_blank" rel="noreferrer">Open on Hugging Face ↗</a>
        </div>
        <div className="model-stats detail-stats">
          <span>↓ {formatCount(model.downloads)} downloads / 30d</span>
          <span>♡ {formatCount(model.likes)} likes</span>
          <span>{formatBytes(model.usedStorage)}</span>
          <span>{model.pipeline_tag?.replaceAll("-", " ") ?? "Task not specified"}</span>
        </div>
        <div className="tag-row">
          <span className={gated ? "pill pill-warn" : "pill"}>{gated ? "Access gated on Hugging Face" : "Public repository"}</span>
          <span className="tag">{license ?? "No licence detected"}</span>
          {model.library_name && <span className="tag">{model.library_name}</span>}
          {model.lastModified && <span className="tag">Updated {new Date(model.lastModified).toLocaleDateString()}</span>}
        </div>
      </section>

      {!license && <div className="notice notice-warn"><strong>No licence detected.</strong> Repository visibility does not grant permission to reuse, modify or redistribute this model. Review its original model card and terms.</div>}
      {gated && <div className="notice notice-warn">This model has access restrictions. You must obtain access from its publisher on Hugging Face and use your own authorized browser or CLI session. Cobit does not collect or store Hub access tokens.</div>}
      {!hasSafetensors && <div className="notice notice-warn">No Safetensors weights were reported in the current model metadata or loaded file list. Review the file formats carefully before loading model weights.</div>}
      {error && <div className="notice notice-error" role="alert">{error}</div>}

      <section className="download-panel">
        <div>
          <p className="eyebrow">Reproducible download</p>
          <h2>Download this model</h2>
          <p className="muted">The command downloads the repository at the exact revision shown below. Install the Hugging Face CLI separately before running it.</p>
        </div>
        <div className="revision-box"><span>Resolved revision</span><code>{model.sha ?? "Not available"}</code></div>
        <div className="command-row"><code>{command || "A pinned download command is unavailable."}</code><button className="button button-small" type="button" disabled={!command} onClick={copyDownloadCommand}>{copyState}</button></div>
        <p className="small muted">Large files download directly from Hugging Face to your selected local directory. Cobit does not proxy or store model binaries.</p>
      </section>

      <section className="files-section">
        <div className="section-heading">
          <div><p className="eyebrow">Repository contents</p><h2>Files at this revision</h2></div>
          <span className="result-count">{orderedFiles.length} files shown</span>
        </div>
        {orderedFiles.length === 0 ? <p className="muted">No files were returned for this revision.</p> : (
          <ul className="file-list">
            {orderedFiles.map((file) => <ModelFileRow key={file.path} file={file} owner={owner} repo={repo} revision={model.sha!} />)}
          </ul>
        )}
        {nextCursor && <button className="button button-secondary load-more" onClick={loadMore} disabled={loadingMore}>{loadingMore ? "Loading…" : "Load more files"}</button>}
      </section>

      <section className="safety-panel">
        <h2>Before loading a downloaded model</h2>
        <ul>
          <li>Prefer <strong>Safetensors</strong> weights where available, and verify the publisher and pinned revision.</li>
          <li>Pickle-based formats such as some <code>.bin</code>, <code>.pt</code> and <code>.pkl</code> files can execute code when deserialized by ML tooling.</li>
          <li>Model files are not executed by Cobit. This feature only displays metadata and transfers selected files from the upstream Hub.</li>
          <li>Review the model card, licence, publisher and upstream security information. A download is not a safety certification.</li>
        </ul>
        <a href="https://huggingface.co/docs/hub/security-pickle" target="_blank" rel="noreferrer">Read Hugging Face model-file security guidance ↗</a>
      </section>
    </div>
  );
}
