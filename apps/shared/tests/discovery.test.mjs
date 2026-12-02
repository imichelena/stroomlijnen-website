import {test} from 'node:test';
import assert from 'node:assert/strict';
import {createDiscovery} from '../discovery.mjs';

function fixture(reduced = false) {
  const timers = new Map(); let next = 0, observer;
  const motion = Object.assign(new EventTarget(), {matches: reduced});
  const win = {
    matchMedia: () => motion,
    setTimeout: fn => {timers.set(++next, fn); return next;},
    clearTimeout: id => timers.delete(id),
    IntersectionObserver: class {
      constructor(callback) {this.callback = callback; observer = this;}
      observe() {this.connected = true;}
      disconnect() {this.connected = false;}
    }
  };
  const doc = Object.assign(new EventTarget(), {defaultView:win, hidden:false});
  const attrs = new Map([['aria-live', 'polite']]);
  const live = {getAttribute: key => attrs.get(key) ?? null, setAttribute: (key,value) => attrs.set(key,value), removeAttribute: key => attrs.delete(key)};
  const root = Object.assign(new EventTarget(), {ownerDocument:doc, dataset:{}, querySelectorAll:()=>[live]});
  const values=[];
  const controller=createDiscovery(root,{steps:[1,2,0],select:value=>values.push(value)});
  return {root,doc,motion,values,controller,attrs,timers,
    show(visible=true) {observer.callback([{isIntersecting:visible, intersectionRatio:visible?1:0}]);},
    tick() {const pending=[...timers.values()];timers.clear();pending.forEach(fn=>fn());}
  };
}

test('preview waits for visibility, cycles once, restores announcements and never restarts',()=>{
 const f=fixture();f.tick();assert.deepEqual(f.values,[]);
 f.show(); f.tick();assert.deepEqual(f.values,[1]);assert.equal(f.attrs.get('aria-live'),'off');
 f.tick();f.tick();f.tick();assert.deepEqual(f.values,[1,2,0]);assert.equal(f.controller.state,'done');
 assert.equal(f.attrs.get('aria-live'),'polite');
 f.show(false);f.show();f.tick();assert.deepEqual(f.values,[1,2,0]);
});
for(const event of ['pointerdown','click','keydown','focusin','input','change']) {
 test(`${event} cancels immediately and preserves the visitor's choice`,()=>{
  const f=fixture();f.show();f.tick();f.root.dispatchEvent(new Event(event));
  assert.equal(f.controller.state,'manual');assert.equal(f.attrs.get('aria-live'),'polite');
  f.show(false);f.show();f.tick();f.tick();assert.deepEqual(f.values,[1]);
 });
}
test('offscreen and hidden tabs pause the sequence',()=>{
 const f=fixture();f.show();f.tick();f.show(false);f.tick();assert.deepEqual(f.values,[1]);
 f.show();f.doc.hidden=true;f.doc.dispatchEvent(new Event('visibilitychange'));f.tick();assert.deepEqual(f.values,[1]);
 f.doc.hidden=false;f.doc.dispatchEvent(new Event('visibilitychange'));f.tick();assert.deepEqual(f.values,[1,2]);
});
test('reduced motion never auto-selects an option, including a changed preference',()=>{
 const f=fixture(true);f.show();f.tick();assert.deepEqual(f.values,[]);assert.equal(f.controller.state,'reduced');
 const g=fixture();g.show();g.motion.matches=true;g.motion.dispatchEvent(new Event('change'));g.tick();assert.deepEqual(g.values,[]);
});
test('unmount cleans up timers, observers, listeners and announcement state',()=>{
 const f=fixture();f.show();f.tick();f.controller.destroy();
 assert.equal(f.timers.size,0);assert.equal(f.root.dataset.discovery,undefined);assert.equal(f.attrs.get('aria-live'),'polite');
 f.root.dispatchEvent(new Event('click'));f.doc.dispatchEvent(new Event('visibilitychange'));f.tick();
 assert.equal(f.root.dataset.discovery,undefined);assert.deepEqual(f.values,[1]);
});
