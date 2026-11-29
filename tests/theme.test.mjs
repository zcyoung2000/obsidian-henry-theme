import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import postcss from 'postcss';

const css = readFileSync(new URL('../theme.css', import.meta.url), 'utf8');
const manifest = JSON.parse(readFileSync(new URL('../manifest.json', import.meta.url)));

test('release artifact parses and does not depend on Style Settings switches', () => {
  const ast = postcss.parse(css);
  assert.equal(manifest.name, 'Henry');
  assert.match(manifest.version, /^\d+\.\d+\.\d+$/);
  assert.ok(ast.nodes.length > 100);
  assert.doesNotMatch(css, /@import|@settings|body\.(?:callout-on|headers-one-color|h[12]-underline|kanban-full)\b/);
});

test('integrated CSS has no dangling legacy variables or file dependencies', () => {
  const ast = postcss.parse(css);
  const defined = new Set();
  ast.walkDecls(d => { if (d.prop.startsWith('--')) defined.add(d.prop); });
  const refs = [...css.matchAll(/var\((--(?:henry|gh)-[\w-]+)/g)].map(m => m[1]);
  assert.deepEqual(refs.filter(name => !defined.has(name)), []);
  ast.walkDecls(d => {
    for (const [, url] of d.value.matchAll(/url\(["']?([^"')]+)/g)) {
      assert.ok(url.startsWith('data:'), `External/local dependency: ${url}`);
    }
  });
});

test('ordinary note tables use native shared table rules', () => {
  const tables = readFileSync(new URL('../src/tables.css', import.meta.url), 'utf8');
  const ast = postcss.parse(tables);
  ast.walkRules(r => {
    if (r.selector.includes('table')) assert.doesNotMatch(r.selector, /ntn-table|ntn-root/);
  });
});
