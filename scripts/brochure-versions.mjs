import { createHash } from 'node:crypto';
import { readdir, readFile, writeFile } from 'node:fs/promises';
import { join } from 'node:path';

export async function brochureVersions(directory) {
  const versions = new Map();
  for (const name of await readdir(directory)) {
    if (!name.endsWith('.pdf')) continue;
    const bytes = await readFile(join(directory, name));
    versions.set(name, createHash('sha256').update(bytes).digest('hex').slice(0, 12));
  }
  return versions;
}

// Version static links. Docusaurus also versions its MDX before compilation so
// its client-side chunks receive new filenames whenever brochure versions change.
export async function versionBrochureLinks(directory, versions) {
  for (const entry of await readdir(directory, { withFileTypes: true })) {
    const path = join(directory, entry.name);
    if (entry.isDirectory()) {
      await versionBrochureLinks(path, versions);
    } else if (entry.name.endsWith('.html')) {
      const before = await readFile(path, 'utf8');
      const after = before.replace(
        /\/brochures\/(Stroomlijnen-[A-Za-z0-9.-]+-Brochure-(?:NL|EN)\.pdf)(?:\?v=[a-f0-9]+)?/g,
        (url, name) => versions.has(name) ? `/brochures/${name}?v=${versions.get(name)}` : url
      );
      if (after !== before) await writeFile(path, after);
    }
  }
}
