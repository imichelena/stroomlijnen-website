import {readFile, readdir} from 'node:fs/promises';
import {join, relative, resolve} from 'node:path';
import {fileURLToPath} from 'node:url';

// Keep internal source material out of HTML, client bundles, search indexes and
// downloads. This complements editorial review; it is not a classification tool.
const rules = [
  ['local filesystem path', /(?:^|[\s"'`=:(>])(?:file:\/\/)?\/(?:Users|home|private|var\/folders|srv|opt\/buildhome)\/[^\s"'<>]+/],
  ['internal report identifier', /\b(?:TSZ\d[A-Z0-9-]*|SEKSZ\d[A-Z0-9-]*)\b/i],
  ['internal architecture document', /Stroomlijnen[-\s]+(?:376|382)\b|Bastion[-\s]+Advanced[-\s]+Features|Unified[-\s]+Architecture[-\s]+Specification/i],
  ['source attachment name', /WhatsApp (?:Image|Video) \d{4}|codex-clipboard-[a-f0-9-]+/i],
];

export function publicContentFindings(text) {
  // Content can be serialized in scripts/search JSON or HTML attributes.
  let decoded = text
    .replace(/\\u([\da-f]{4})/gi, (_, code) => String.fromCharCode(parseInt(code, 16)))
    .replace(/\\x([\da-f]{2})/gi, (_, code) => String.fromCharCode(parseInt(code, 16)))
    .replace(/\\\//g, '/')
    .replace(/&#(?:x([\da-f]+)|(\d+));/gi, (original, hex, dec) => {
      const code = parseInt(hex || dec, hex ? 16 : 10);
      return code <= 0x10ffff ? String.fromCodePoint(code) : original;
    });
  // Two passes cover ordinary and nested URL encoding without recursive decoding.
  for (let pass = 0; pass < 2; pass++) decoded = decoded.replace(/%([\da-f]{2})/gi, (_, code) => String.fromCharCode(parseInt(code, 16)));
  return rules.filter(([, pattern]) => pattern.test(decoded)).map(([name]) => name);
}

export async function verifyDocsPublicContent(directory) {
  const findings = [];
  let scanned = 0;
  async function walk(folder) {
    for (const entry of await readdir(folder, {withFileTypes: true})) {
      const path = join(folder, entry.name);
      if (entry.isDirectory()) { await walk(path); continue; }
      const name = relative(directory, path);
      for (const reason of publicContentFindings(name)) findings.push(`${name}: ${reason} in asset name`);
      if (/\.(?:map|mdx?|docx?|xlsx?|zip|blend|pem|key)$|(?:^|\/)\.env(?:\.|$)/i.test(name)) {
        findings.push(`${name}: unexpected source/private download`);
      }
      if (!/\.(?:html?|js|json|svg|txt|xml|css)$/i.test(name)) continue;
      scanned++;
      for (const reason of publicContentFindings(await readFile(path, 'utf8'))) findings.push(`${name}: ${reason}`);
    }
  }
  await walk(directory);
  if (findings.length) throw new Error(`Public documentation sanitisation failed:\n${findings.join('\n')}`);
  console.log(`Public documentation sanitisation verified across ${scanned} generated text assets.`);
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  await verifyDocsPublicContent(resolve(process.argv[2] || 'release/docs.stroomlijnen.nl'));
}
