// Loads the built package the way users do and checks the formats agree.
import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';

const dist = new URL('../dist/', import.meta.url);
const text = (file) => readFileSync(new URL(file, dist), 'utf8');

const svgs = readdirSync(new URL('svg/', dist)).filter((f) => f.endsWith('.svg')).length;
assert.ok(svgs > 0, 'no icons were built');
assert.equal((text('sprite.svg').match(/<symbol\b/g) ?? []).length, svgs, 'sprite.svg');

const icons = await import(new URL('index.js', dist));
assert.ok(Object.keys(icons).length > 0, 'index.js has no exports');
const { spriteSheet, useIcon } = await import(new URL('sprite.js', dist));
assert.equal((spriteSheet.match(/<symbol\b/g) ?? []).length, svgs, 'sprite.js');
assert.equal(typeof useIcon, 'function');
assert.match(text('salve-icons.css'), /\.si\b/);

console.log(`ok: ${svgs} icons in every format`);
