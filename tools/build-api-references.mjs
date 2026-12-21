#!/usr/bin/env node
// Builds the endpoint references of the sociavault-api skill from SociaVault's public API docs,
// so the skill says what the docs say:
//   - the OpenAPI spec behind https://docs.sociavault.com (every endpoint, its parameters, credit
//     cost, paging and the fields of its answer)
//   - the MCP server's tool list (the tool that calls each endpoint)
// It writes skills/sociavault-api/references/<platform>.md and the platform table in SKILL.md.
//
// Usage: node tools/build-api-references.mjs [--spec <file or URL>] [--mcp <file or URL>]
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const SKILL = path.join(ROOT, "skills", "sociavault-api");
const REFS = path.join(SKILL, "references");
const arg = (name, fallback) => {
  const i = process.argv.indexOf(`--${name}`);
  return i > 0 ? process.argv[i + 1] : fallback;
};
const SPEC = arg("spec", "https://docs.sociavault.com/api-reference/openapi.json");
const MCP = arg("mcp", "https://raw.githubusercontent.com/olamide-olaniyan/sociavault-mcp/main/src/endpoints.ts");

const read = async (src) => {
  if (!/^https?:\/\//.test(src)) return fs.readFileSync(src, "utf8");
  const res = await fetch(src);
  if (!res.ok) throw new Error(`${src} answered HTTP ${res.status}`);
  return res.text();
};

// Path segment → the platform's name and its reference file. The link-in-bio services share one.
const LINK_IN_BIO = ["linktree", "komi", "pillar", "linkbio", "linkme"];
const NAMES = {
  amazon: "Amazon",
  "apple-music": "Apple Music",
  bluesky: "Bluesky",
  cosmos: "Cosmos",
  facebook: "Facebook",
  "facebook-ad-library": "Facebook Ad Library",
  "facebook-marketplace": "Facebook Marketplace",
  github: "GitHub",
  google: "Google Search",
  "google-ad-library": "Google Ad Library",
  instagram: "Instagram",
  kick: "Kick",
  kwai: "Kwai",
  "link-in-bio": "Link in bio (Linktree, Komi, Pillar, Linkbio, Linkme)",
  linkedin: "LinkedIn",
  "linkedin-ad-library": "LinkedIn Ad Library",
  pinterest: "Pinterest",
  reddit: "Reddit",
  snapchat: "Snapchat",
  soundcloud: "SoundCloud",
  spotify: "Spotify",
  telegram: "Telegram",
  threads: "Threads",
  tiktok: "TikTok",
  "tiktok-ad-library": "TikTok Ad Library",
  "tiktok-shop": "TikTok Shop",
  truthsocial: "Truth Social",
  twitch: "Twitch",
  twitter: "X (Twitter)",
  youtube: "YouTube",
};
const fileOf = (segment) => (LINK_IN_BIO.includes(segment) ? "link-in-bio" : segment);

// Asides in the docs that don't belong in a reference (to fix in the docs too).
const WORDING = [
  [/\s*No idea why they call it this, but aweme is a name you'll find everywhere in tiktok responses\./gi, " TikTok calls a video an aweme everywhere in its answers."],
  [/\s*Not sure why TikTok calls it "digg" Maybe the user diggs it\?/gi, ""],
  [/digg_count === like_count\./g, "The like count."],
  [/\s*\(you'll want all of the 'thumbnail' images/gi, ""],
  [/[,.]?\s*I guess because you can clip different portions of a song\s*🤷\S*/gi, "."],
  [/\s*Not sure why they call it meme\./gi, ""],
];
// Our public writing has no em dashes (U+2014): the docs' spaced ones become ": ".
const clean = (text) =>
  WORDING.reduce((t, [from, to]) => t.replace(from, to), String(text ?? ""))
    .replace(/\r/g, "")
    .replace(/\s+\u2014\s+/g, ": ")
    .replace(/\u2014/g, ": ")
    .replace(/[ \t]+\n/g, "\n")
    .replace(/\n{3,}/g, "\n\n")
    .trim();
const oneLine = (text) => clean(text).replace(/\s*\n\s*/g, " ");

const COST = /\*\*Credit Cost:\*\*\s*([^\n*]+?)(?:\s*\*\*|\n|$)/i;
function creditLine(op) {
  const desc = String(op.description ?? "");
  const stated = desc.match(COST);
  if (stated) return clean(stated[1]).replace(/\.$/, "");
  const sentence = desc.match(/[^.]*\bcredits?\b[^.]*\./i);
  return sentence ? `1 credit per request. ${oneLine(sentence[0])}` : "1 credit per request";
}

function paramLines(op) {
  return (op.parameters ?? [])
    .filter((p) => p.in === "query" || p.in === "path")
    .map((p) => {
      const s = p.schema ?? {};
      const facts = [p.required ? "required" : null, s.enum ? `one of ${s.enum.map((v) => `\`${v}\``).join(", ")}` : null, s.default !== undefined ? `default \`${s.default}\`` : null]
        .filter(Boolean)
        .join(", ");
      return `- \`${p.name}\`${facts ? ` (${facts})` : ""}: ${oneLine(p.description) || "No description in the docs."}`;
    });
}

/** Up to `max` field paths from the docs' example answer, shallow ones first, from the top (`data.`). */
function examplePaths(op, max = 24) {
  const c = op.responses?.["200"]?.content?.["application/json"];
  const example = c?.example ?? c?.schema?.example ?? Object.values(c?.examples ?? {})[0]?.value;
  if (!example?.data || typeof example.data !== "object") return [];
  const out = [];
  const queue = [["data", example.data, 0]];
  while (queue.length && out.length < max) {
    const [at, value, depth] = queue.shift();
    if (Array.isArray(value)) {
      const items = value.slice(0, 3).filter((v) => v !== null && v !== undefined);
      if (!items.length) out.push(`${at}[]`);
      else if (items.every((v) => typeof v !== "object")) out.push(`${at}[]`);
      else {
        const merged = Object.assign({}, ...items.filter((v) => typeof v === "object" && !Array.isArray(v)));
        if (depth < 6) queue.push([`${at}[]`, merged, depth + 1]);
      }
    } else if (value && typeof value === "object") {
      if (depth >= 6 || !Object.keys(value).length) out.push(at);
      // at most 8 fields of one object, so its siblings get a turn
      else for (const [k, v] of Object.entries(value).slice(0, 8)) queue.push([`${at}.${k}`, v, depth + 1]);
    } else out.push(at);
  }
  return out.filter((p) => !/\.success$/.test(p));
}

function responseNotes(op) {
  const notes = clean(op.responses?.["200"]?.description).replace(/^Successful response\.?\s*/i, "");
  return notes.trim();
}

const spec = JSON.parse(await read(SPEC));
const mcpSource = await read(MCP);
const toolByPath = new Map();
for (const m of mcpSource.matchAll(/name:\s*"([a-z0-9_]+)"[\s\S]*?path:\s*"([^"]+)"/g)) toolByPath.set(m[2], m[1]);

const groups = new Map();
for (const [route, ops] of Object.entries(spec.paths)) {
  const m = route.match(/^\/v1\/scrape\/([^/]+)(?:\/|$)/);
  if (!m) continue; // /v1/credits is in SKILL.md
  for (const [method, op] of Object.entries(ops)) {
    const file = fileOf(m[1]);
    if (!groups.has(file)) groups.set(file, []);
    groups.get(file).push({ route, method: method.toUpperCase(), op });
  }
}

fs.mkdirSync(REFS, { recursive: true });
for (const f of fs.readdirSync(REFS)) if (f.endsWith(".md") && f !== "errors.md") fs.rmSync(path.join(REFS, f));
const table = [];
let count = 0;
for (const file of [...groups.keys()].sort()) {
  const name = NAMES[file] ?? file;
  const entries = groups.get(file);
  const out = [
    `# ${name}`,
    "",
    `Generated from SociaVault's API docs (https://docs.sociavault.com). Every request is a GET to \`https://api.sociavault.com\` with the key in the \`X-API-Key\` header. ${entries.length} endpoint${entries.length === 1 ? "" : "s"}.`,
    "",
  ];
  for (const { route, method, op } of entries) {
    const tool = toolByPath.get(route);
    const desc = clean(String(op.description ?? "").replace(COST, "")).trim();
    out.push(`## ${oneLine(op.summary) || route}`, "");
    out.push(`\`${method} ${route}\`${tool ? ` (MCP tool \`${tool}\`)` : ""}`, "");
    if (desc) out.push(desc, "");
    const params = paramLines(op);
    out.push("Parameters:", ...(params.length ? params : ["- None."]), "");
    out.push(`Credits: ${creditLine(op)}.`, "");
    const notes = responseNotes(op);
    if (notes) out.push("The answer:", "", notes, "");
    else {
      const fields = examplePaths(op);
      if (fields.length) out.push(`Fields in the docs' example answer: ${fields.map((f) => `\`${f}\``).join(", ")}.`, "");
    }
    count++;
  }
  fs.writeFileSync(path.join(REFS, `${file}.md`), out.join("\n").replace(/\.\.\n/g, ".\n").replace(/\n{3,}/g, "\n\n").trimEnd() + "\n");
  table.push(`| ${name} | [references/${file}.md](references/${file}.md) | ${entries.length} |`);
}

// The platform table in SKILL.md, between its markers.
const skillPath = path.join(SKILL, "SKILL.md");
const skill = fs.readFileSync(skillPath, "utf8");
const block = ["<!-- platforms:start -->", "| Platform | Reference | Endpoints |", "|---|---|---|", ...table, "<!-- platforms:end -->"].join("\n");
const next = skill.replace(/<!-- platforms:start -->[\s\S]*?<!-- platforms:end -->/, block);
if (next === skill && !skill.includes("<!-- platforms:start -->")) throw new Error("SKILL.md has no platforms markers");
fs.writeFileSync(skillPath, next);
const missingTools = [...groups.values()].flat().filter((e) => !toolByPath.has(e.route)).map((e) => e.route);
console.log(`${count} endpoints in ${groups.size} reference files; ${count - missingTools.length} with an MCP tool.`);
if (missingTools.length) console.log(`No MCP tool for: ${missingTools.join(", ")}`);
