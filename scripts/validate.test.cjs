'use strict';
const assert = require('node:assert/strict');
const { readdirSync, readFileSync, existsSync } = require('node:fs');
const { dirname, join, resolve, sep } = require('node:path');
const { test } = require('node:test');
const root = resolve(__dirname, '..');
const skills = readdirSync(join(root, 'skills'), { withFileTypes: true })
  .filter(entry => entry.isDirectory()).map(entry => entry.name).sort();
const docs = ['README.md', 'THIRD_PARTY.md', 'design-system/README.md', 'ui-kit/README.md', 'examples/spatial-card/checklist.md'];

test('a skill directory has a matching name, description and instructions', () => {
  assert.ok(skills.length > 0, 'expected skill directories');
  for (const name of skills) {
    const path = `skills/${name}/SKILL.md`;
    const source = readFileSync(join(root, path), 'utf8');
    // This project uses two unquoted, single-line YAML fields by design.
    const match = source.match(/^---\r?\nname: ([a-z0-9-]+)\r?\ndescription: ([^\r\n]+)\r?\n---\r?\n([\s\S]+)$/);
    assert.ok(match, path);
    assert.equal(match[1], name, path);
    assert.match(name, /^[a-z0-9]+(?:-[a-z0-9]+)*$/);
    assert.ok(name.length <= 64, path);
    assert.ok(match[2].trim().length > 0 && match[2].length <= 1024, path);
    assert.doesNotMatch(match[2], /:\s|\s#/u, path);
    assert.match(match[3], /^# \S/m, path);
  }
});

test('relative Markdown links resolve inside this repo', () => {
  for (const path of [...docs, ...skills.map(name => `skills/${name}/SKILL.md`)]) {
    const source = readFileSync(join(root, path), 'utf8');
    for (const [, target] of source.matchAll(/\]\(([^)\s]+)\)/g)) {
      if (/^(?:[a-z][a-z\d+.-]*:|#)/i.test(target)) continue;
      const full = resolve(root, dirname(path), target.split('#')[0]);
      assert.ok(full.startsWith(root + sep) && existsSync(full), `${path}: ${target}`);
    }
  }
});


test('showcase stylesheets exist and kit tokens are defined', () => {
  const path = 'examples/spatial-card/index.html';
  const page = readFileSync(join(root, path), 'utf8');
  const hrefs = [...page.matchAll(/rel="stylesheet" href="([^"]+)"/g)].map(match => match[1]);
  assert.deepEqual(hrefs, ['../../design-system/tokens.css', '../../ui-kit/components.css']);
  const [tokens, kit] = hrefs.map(href => readFileSync(resolve(root, dirname(path), href), 'utf8'));
  const defined = new Set([...tokens.matchAll(/(--z3d-[a-z-]+):/g)].map(match => match[1]));
  for (const [, name] of `${kit}\n${page}`.matchAll(/var\((--z3d-[a-z-]+)\)/g)) {
    assert.ok(defined.has(name), `undefined token ${name}`);
  }
});
