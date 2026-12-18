// Removes a site's phone number from its built dist/ (owner, 19 Dec 2026: the brand
// subdomain sites must not show numbers that the national sites use).
// Used by redeploy.mjs for sites with "hide_phone": true; also runs alone:
//   node scripts/locksmith-fleet/strip-phone.mjs <dist-dir> "<phone>"
// What it does, per HTML/XML/TXT file:
//   1. drops every <a href="tel:..."> link (buttons, footer link, cookie link)
//   2. drops the JSON-LD "telephone" property
//   3. drops any remaining plain-text copy of the number, in any format
//   4. drops the element that held nothing but a removed link or number
//      (so no empty button rows or blank badges are left), and tidies the
//      sentences that pointed at the number
// It fails if any form of the number, or a tel: link, is still there.
import { readFileSync, writeFileSync, readdirSync, statSync } from "node:fs";
import { join, extname } from "node:path";
import { fileURLToPath } from "node:url";

const M = "\u0000"; // marker for a removed number/link
const TEXT_EXTS = new Set([".html", ".xml", ".txt", ".json", ".webmanifest"]);
const COLLAPSE_TAGS = "div|p|span|li|strong|b|em|small|button|h2|h3|h4";

export function phoneRegex(phone) {
  const digits = String(phone || "").replace(/\D/g, "");
  if (digits.length < 9) throw new Error(`strip-phone: bad phone "${phone}"`);
  const core = digits.replace(/^(44|0)/, "");
  const sep = "[\\s\\u00a0().-]*";
  const body = core.split("").join(sep);
  return new RegExp(`(?:\\+?44${sep}(?:\\(0\\)${sep})?|0)${body}(?!\\d)`, "g");
}

export function stripText(src, phone, log) {
  const num = phoneRegex(phone);
  let s = src;
  // 1. tel: links (anchors never nest, so the lazy match is safe)
  s = s.replace(/<a\b[^>]*\bhref\s*=\s*["']tel:[^"']*["'][^>]*>[\s\S]*?<\/a>/gi, M);
  // 2. JSON-LD telephone (minified or pretty)
  s = s.replace(/,\s*"telephone"\s*:\s*"[^"]*"/g, "").replace(/"telephone"\s*:\s*"[^"]*"\s*,?/g, "");
  // 3. plain-text number
  s = s.replace(num, M);
  // labels and contact-page copy that only made sense with the number
  s = s.replace(new RegExp(`<p\\b[^>]*>\\s*24/7 Emergency Line\\s*<\\/p>(\\s*)${M}`, "g"), `$1${M}`);
  s = s.replace(/For urgent assistance, call our emergency line directly\. For general enquiries or to book non-emergency work, call the same number: we answer 24 hours a day, 7 days a week\./g,
    "Our locksmiths work 24 hours a day, 7 days a week.");
  // 4. collapse containers that held only removed things
  const collapse = new RegExp(`<(${COLLAPSE_TAGS})\\b[^>]*>(?:\\s|${M})*${M}(?:\\s|${M})*<\\/\\1>`, "gi");
  for (let prev = ""; prev !== s; ) { prev = s; s = s.replace(collapse, M); }
  // the "Call Us 24/7" badge that sat beside the number
  s = s.replace(new RegExp(`<span\\b[^>]*>\\s*Call Us 24/7\\s*<\\/span>(\\s*)${M}`, "gi"), `$1${M}`);
  // sentences that pointed at the number
  s = s.replace(new RegExp(`\\s*You can also reach us on\\s*${M}\\.`, "g"), "");
  s = s.replace(new RegExp(`\\b(call|ring|phone|dial)(?:\\s+us)?(?:\\s+(?:now|today|directly))?\\s*(?:on|at)?\\s*${M}`, "gi"),
    (_, verb) => `${verb} us`);
  s = s.replace(new RegExp(`\\s*(?:on|at|:)\\s*${M}`, "g"), "");
  if (log) {
    const re = new RegExp(`[^<>${M}]{0,70}${M}[^<>${M}]{0,70}`, "g");
    for (const m of s.match(re) || []) if (/[A-Za-z]{3}/.test(m)) log.push(m.replace(new RegExp(M, "g"), "[#]").replace(/\s+/g, " ").trim());
  }
  s = s.split(M).join("");
  return s;
}

export function stripPhone(dist, phone, log) {
  const num = phoneRegex(phone);
  let files = 0;
  const leftovers = [];
  (function walk(dir) {
    for (const name of readdirSync(dir)) {
      const p = join(dir, name);
      if (statSync(p).isDirectory()) { walk(p); continue; }
      if (!TEXT_EXTS.has(extname(name).toLowerCase()) && name !== "_headers") continue;
      const src = readFileSync(p, "utf8");
      const out = stripText(src, phone, log);
      if (out !== src) { writeFileSync(p, out); files++; }
      num.lastIndex = 0;
      if (num.test(out) || /href\s*=\s*["']tel:/i.test(out)) leftovers.push(p);
    }
  })(dist);
  if (leftovers.length) throw new Error(`strip-phone: number still in ${leftovers.join(", ")}`);
  return files;
}

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  const [dist, phone] = process.argv.slice(2);
  const log = [];
  console.log(`strip-phone: ${stripPhone(dist, phone, log)} file(s) changed`);
  for (const l of log) console.log(`  text: ${l}`);
}
