import fs from "node:fs/promises";
import path from "node:path";
import { createHash } from "node:crypto";
import { parse } from "node-html-parser";
import type { Manifest, Question } from "../../quiz/src/types.js";

export function searchableQuestion(q: Question): string {
  const html = [q.stemHtml, ...("choices" in q ? q.choices.map(c => c.contentHtml) : [])].join(" ");
  return parse(html).text.replace(/\s+/g, " ").trim();
}

// This catalog is a derived delivery format. It must never affect selection,
// publication fingerprints, or the authoritative v3 release catalog.
export async function writeQuestionIndex(root: string, manifest: Manifest, questions: Question[], text: string[]) {
  if (manifest.preview || questions.some(q => q.status !== "published") || text.length !== questions.length)
    throw new Error("Expected the published question catalog");
  const bankFingerprint = manifest.bankFingerprint;
  const save = async (kind: string, payload: object) => {
    const json = JSON.stringify({ bankFingerprint, ...payload });
    const hash = createHash("sha256").update(json).digest("hex").slice(0, 16);
    const filename = `catalog/\${kind}.\${hash}.json`;
    await fs.writeFile(path.join(root, filename), json);
    return filename;
  };
  const rows = [];
  const parts: string[] = [];
  let batch: Question[] = [];
  let bytes = 0;
  const flush = async () => {
    if (!batch.length) return;
    parts.push(await save("part", { questions: batch }));
    batch = [];
    bytes = 0;
  };
  for (const question of questions) {
    const size = Buffer.byteLength(JSON.stringify(question));
    if (batch.length === 10 || bytes + size > 320 * 1024) await flush();
    const { id, version, type, status, topicIds, conceptIds, difficulty, cognitiveLevel, style } = question;
    rows.push({
      id,
      version,
      type,
      status,
      topicIds,
      conceptIds,
      difficulty,
      cognitiveLevel,
      style,
      part: parts.length
    });
    batch.push(question);
    bytes += size;
  }
  await flush();
  const search = await save("search", { text });
  const questionIndex = await save("index", { version: 1, rows, parts, search });
  const next = { ...manifest, catalogs: { ...manifest.catalogs, questionIndex } };
  const temp = path.join(root, "manifest.json.tmp");
  await fs.writeFile(temp, JSON.stringify(next));
  await fs.rename(temp, path.join(root, "manifest.json"));
}
