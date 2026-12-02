import assert from 'node:assert/strict';
import test from 'node:test';
import {readFileSync, readdirSync} from 'node:fs';
import {join, relative} from 'node:path';
import {fileURLToPath} from 'node:url';

const root=fileURLToPath(new URL('..',import.meta.url));
const visuals=JSON.parse(readFileSync(join(root,'src/components/ArticleVisual/content.json'),'utf8'));
function articles(folder) {
 const walk=dir=>readdirSync(dir,{withFileTypes:true}).flatMap(entry=>entry.isDirectory()?walk(join(dir,entry.name)):/\.mdx?$/.test(entry.name)?[join(dir,entry.name)]:[]);
 return new Map(walk(folder).map(path=>[relative(folder,path).replace(/\.mdx?$/,''),readFileSync(path,'utf8')]));
}
const locales={nl:articles(join(root,'docs')),en:articles(join(root,'i18n/en/docusaurus-plugin-content-docs/current'))};
test('Every article has a translated visual aid with discovery controls',()=>{
 assert.deepEqual([...locales.nl.keys()].sort(),[...locales.en.keys()].sort());
 for(const [lang,pages] of Object.entries(locales)) for(const [slug,source] of pages) {
  assert.match(source,/<(?:ArticleVisual|ArchitectureDiagram|CapacityExplorer|ControlArchitecture|DayFlow|EssDiagram)\b/,`${lang}/${slug} needs a visual aid`);
  for(const [,topic] of source.matchAll(/<ArticleVisual topic="([^"]+)"/g)) assert.ok(visuals[topic],`${lang}/${slug}: missing visual ${topic}`);
  for(const [,locale] of source.matchAll(/<(?:ArticleVisual|CapacityExplorer|ControlArchitecture|DayFlow|EssDiagram)[^>]*locale="([^"]+)"/g)) assert.equal(locale,lang,`${slug}: wrong visual language`);
 }
});
test('Every scenario has complete bilingual labels, explanations and destinations',()=>{
 for(const [topic,visual] of Object.entries(visuals)) {
  assert.ok(visual.steps.length>=2,topic);
  for(const lang of ['nl','en']) {
   for(const text of [visual.title,visual.note,...visual.steps.flatMap(step=>[step.label,step.text,...(step.nodes||[]).map(node=>node.label)])]) assert.ok(text[lang]?.trim(),`${topic}: missing ${lang} copy`);
  }
  for(const step of visual.steps) if(step.href) for(const [lang,pages] of Object.entries(locales)) assert.ok(pages.has(step.href),`${topic}: broken ${lang} destination`);
 }
});
test('Security scenarios preserve local termination and a blocked direct Internet route',()=>{
 const [dc,ac,blocked]=visuals['security-layers'].steps;
 assert.match(dc.text.en,/direct API/);
 assert.match(ac.text.en,/terminates locally/);
 assert.equal(blocked.blocked,true);
 assert.equal(blocked.nodes.at(-1).icon,'stop');
 assert.match(visuals['technical/ocpp-overview'].steps[1].text.en,/existing equipment/);
 assert.match(visuals['technical/ocpp-overview'].steps[1].text.en,/do not sell OCPP 1.6/);
});
