// Checks every external link in the content files still resolves.
// Usage: npm run check-links   (exits 1 if any link is broken)
import { readFileSync } from "node:fs";

const FILES = [
  "src/lib/plan-data.ts",
  "src/lib/guide-data.ts",
  "src/lib/projects-data.ts",
  "src/lib/job-data.ts",
];
const CONCURRENCY = 8;
const TIMEOUT_MS = 15_000;

const urls = [
  ...new Set(
    FILES.flatMap((f) => readFileSync(f, "utf8").match(/https?:\/\/[^\s"'`)]+/g) ?? []),
  ),
];

// YouTube answers 200 even for deleted or mistyped videos, so ask its oEmbed
// endpoint instead, which returns an error status when the video doesn't exist.
const isYouTubeVideo = (url) => /youtube\.com\/(watch|playlist)\?/.test(url);
const probeUrl = (url) =>
  isYouTubeVideo(url)
    ? `https://www.youtube.com/oembed?format=json&url=${encodeURIComponent(url)}`
    : url;

async function check(url) {
  const target = probeUrl(url);
  if (target !== url) {
    try {
      const res = await fetch(target, { signal: AbortSignal.timeout(TIMEOUT_MS) });
      // 401 = exists but embedding disabled; still a live video.
      return { url, status: res.status, ok: res.ok || res.status === 401 };
    } catch (err) {
      return { url, status: err.name === "TimeoutError" ? "timeout" : err.message, ok: false };
    }
  }
  const opts = {
    redirect: "follow",
    signal: AbortSignal.timeout(TIMEOUT_MS),
    headers: { "user-agent": "Mozilla/5.0 (link-checker)" },
  };
  try {
    let res = await fetch(url, { ...opts, method: "HEAD" });
    // Many sites reject HEAD; retry those with GET before calling the link dead.
    if (res.status >= 400) res = await fetch(url, { ...opts, method: "GET" });
    return { url, status: res.status, ok: res.ok };
  } catch (err) {
    return { url, status: err.name === "TimeoutError" ? "timeout" : err.message, ok: false };
  }
}

const results = [];
for (let i = 0; i < urls.length; i += CONCURRENCY) {
  results.push(...(await Promise.all(urls.slice(i, i + CONCURRENCY).map(check))));
}

const bad = results.filter((r) => !r.ok);
// 401/403/429 usually mean bot protection, not a dead page.
const blocked = bad.filter((r) => [401, 403, 429].includes(r.status));
const dead = bad.filter((r) => !blocked.includes(r));

console.log(`Checked ${urls.length} links: ${urls.length - bad.length} OK, ${blocked.length} blocked, ${dead.length} broken.`);
for (const r of blocked) console.log(`  blocked  ${r.status}  ${r.url}`);
for (const r of dead) console.log(`  BROKEN   ${r.status}  ${r.url}`);
process.exit(dead.length ? 1 : 0);
