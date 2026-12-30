import test from "node:test";
import assert from "node:assert/strict";
import {
  buildHubDownloadUrl,
  fileSafetyNote,
  formatBytes,
  isSafeRepoPath,
  isValidModelId,
  isValidRevision,
} from "./huggingface.ts";

test("accepts ordinary owner/model identifiers only", () => {
  assert.equal(isValidModelId("google-bert/bert-base-uncased"), true);
  assert.equal(isValidModelId("org.name/model_v2"), true);
  assert.equal(isValidModelId("../../etc/passwd"), false);
  assert.equal(isValidModelId("owner/model/extra"), false);
  assert.equal(isValidModelId("owner/../model"), false);
});

test("requires a full immutable revision hash", () => {
  assert.equal(isValidRevision("a".repeat(40)), true);
  assert.equal(isValidRevision("b".repeat(64)), true);
  assert.equal(isValidRevision("main"), false);
  assert.equal(isValidRevision("a".repeat(39)), false);
});

test("rejects unsafe repository paths", () => {
  assert.equal(isSafeRepoPath("model-00001-of-00002.safetensors"), true);
  assert.equal(isSafeRepoPath("weights/model.safetensors"), true);
  assert.equal(isSafeRepoPath("../outside.bin"), false);
  assert.equal(isSafeRepoPath("folder/../../outside.bin"), false);
  assert.equal(isSafeRepoPath("/absolute.bin"), false);
  assert.equal(isSafeRepoPath("folder\\file.bin"), false);
});

test("constructs downloads only on the official Hub and pins the revision", () => {
  const url = new URL(buildHubDownloadUrl("org/model", "a".repeat(40), "weights/model.safetensors"));
  assert.equal(url.origin, "https://huggingface.co");
  assert.match(url.pathname, /\/org\/model\/resolve\/[a]{40}\/weights\/model\.safetensors$/);
  assert.equal(url.searchParams.get("download"), "true");
  assert.throws(() => buildHubDownloadUrl("org/model", "main", "model.bin"), TypeError);
});

test("distinguishes Safetensors from pickle-based weight names", () => {
  assert.equal(fileSafetyNote("weights/model.safetensors"), "safetensors");
  assert.equal(fileSafetyNote("pytorch_model.bin"), "pickle-risk");
  assert.equal(fileSafetyNote("config.json"), "ordinary");
});

test("formats file sizes for the UI", () => {
  assert.equal(formatBytes(0), "0 B");
  assert.equal(formatBytes(1024), "1.0 KB");
  assert.equal(formatBytes(undefined), "Size unavailable");
});
