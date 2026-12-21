import { test } from 'node:test';
import assert from 'node:assert/strict';

// Minimal DOM: just what the library touches.
globalThis.HTMLElement = class extends EventTarget {
  scrollTop = 0;
  clientHeight = 100;
  scrollHeight = 1000;
};
globalThis.window = new EventTarget();

const { default: LodScrolJS } = await import('../dist/esm/index.mjs');

const tick = () => new Promise((resolve) => setImmediate(resolve));
const scrollTo = async (element, top) => {
  element.scrollTop = top;
  element.dispatchEvent(new Event('scroll'));
  await tick();
};

test('rejects invalid options', () => {
  assert.throws(() => new LodScrolJS({}), /loadMore must be a function/);
  assert.throws(() => new LodScrolJS({ loadMore() {}, container: {} }), /container must be/);
  assert.throws(() => new LodScrolJS({ loadMore() {}, threshold: '5' }), /threshold must be a number/);
});

test('loads only within the threshold', async () => {
  const container = new HTMLElement();
  let calls = 0;
  new LodScrolJS({ container, threshold: 50, loadMore: async (done) => { calls++; done(); } });
  await scrollTo(container, 800);
  assert.equal(calls, 0);
  await scrollTo(container, 850);
  assert.equal(calls, 1);
});

test('accepts a threshold of 0', async () => {
  const container = new HTMLElement();
  let calls = 0;
  new LodScrolJS({ container, threshold: 0, loadMore: async (done) => { calls++; done(); } });
  await scrollTo(container, 899);
  assert.equal(calls, 0);
  await scrollTo(container, 900);
  assert.equal(calls, 1);
});

test('does not start a second load before done() is called', async () => {
  const container = new HTMLElement();
  let calls = 0;
  let finish;
  new LodScrolJS({ container, loadMore: async (done) => { calls++; finish = done; } });
  await scrollTo(container, 900);
  await scrollTo(container, 900);
  assert.equal(calls, 1);
  finish();
  await scrollTo(container, 900);
  assert.equal(calls, 2);
});

test('retries after a failed load', async (t) => {
  t.mock.method(console, 'error', () => {});
  const container = new HTMLElement();
  let calls = 0;
  new LodScrolJS({ container, loadMore: async () => { calls++; throw new Error('network'); } });
  await scrollTo(container, 900);
  await scrollTo(container, 900);
  assert.equal(calls, 2);
});

test('destroy() stops listening', async () => {
  const container = new HTMLElement();
  let calls = 0;
  const instance = new LodScrolJS({ container, loadMore: async (done) => { calls++; done(); } });
  instance.destroy();
  await scrollTo(container, 900);
  assert.equal(calls, 0);
});
