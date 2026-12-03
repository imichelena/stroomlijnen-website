import test from 'node:test';
import assert from 'node:assert/strict';
import {mkdtemp, mkdir, writeFile, rm} from 'node:fs/promises';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import {publicContentFindings, verifyDocsPublicContent} from '../verify-docs-public-content.mjs';

test('public product standards and brochure URLs remain permitted', () => {
  assert.deepEqual(publicContentFindings('UN 38.3, UN 3480 Class 9, IP55, OCPP 2.0.1. /brochures/Stroomlijnen-ESS-261-Brochure-EN.pdf'), []);
  assert.deepEqual(publicContentFindings('https://public.example/users/guide'), []);
});

test('private references are detected in rendered prose and serialized search data', () => {
  assert.deepEqual(publicContentFindings('See report TSZ26EXAMPLE-01'), ['internal report identifier']);
  assert.deepEqual(publicContentFindings(String.raw`{"source":"\/Users\/example\/Internal\u002Fdesign.pdf"}`), ['local filesystem path']);
  assert.deepEqual(publicContentFindings('&#47;home&#47;example&#47;private.pdf'), ['local filesystem path']);
  assert.deepEqual(publicContentFindings('Stroomlijnen-382-Bastion-Unified-Architecture-Specification'), ['internal architecture document']);
  assert.deepEqual(publicContentFindings('file%3A%2F%2F%2FUsers%2Fexample%2FInternal%2Fdesign.pdf'), ['local filesystem path']);
});

test('release scan checks binary asset names as well as nested generated text', async () => {
  const root = await mkdtemp(join(tmpdir(), 'public-docs-test-'));
  try {
    await mkdir(join(root, 'downloads'));
    await writeFile(join(root, 'downloads', 'Stroomlijnen-ESS-261-Brochure-EN.pdf'), 'public brochure fixture');
    await verifyDocsPublicContent(root);
    const privateAsset = join(root, 'downloads', 'Stroomlijnen-382-Bastion-Unified-Architecture-Specification.pdf');
    await writeFile(privateAsset, 'private attachment fixture');
    await assert.rejects(verifyDocsPublicContent(root), /internal architecture document in asset name/);
    await rm(privateAsset);
    await writeFile(join(root, 'downloads', 'search-index.json'), JSON.stringify({text:'Report TSZ26EXAMPLE-01'}));
    await assert.rejects(verifyDocsPublicContent(root), /internal report identifier/);
  } finally { await rm(root, {recursive:true, force:true}); }
});
