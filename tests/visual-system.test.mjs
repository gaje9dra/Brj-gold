import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const page = await readFile(new URL("../src/app/page.tsx", import.meta.url), "utf8");
const styles = await readFile(new URL("../src/app/globals.css", import.meta.url), "utf8");

test("homepage includes the BRJ Gold hero and collection navigation", () => {
  assert.match(page, /id="hero-title"/);
  assert.match(page, /href="#collections"/);
  assert.match(page, /BRJ<span>GOLD<\/span>/);
});

test("hero includes layered jewellery showcase content", () => {
  assert.match(page, /hero-showcase__main/);
  assert.match(page, /hero-showcase__floating--top/);
  assert.match(page, /hero-showcase__floating--left/);
  assert.match(page, /Made to mean more/);
});

test("dark rose visual system tokens and floating motion are defined", () => {
  assert.match(styles, /--paper:\s*#111013/i);
  assert.match(styles, /--rose:\s*#ec78a6/i);
  assert.match(styles, /@keyframes showcase-float/);
});

test("floating hero animation respects reduced-motion preferences", () => {
  assert.match(styles, /@media\s*\(prefers-reduced-motion:\s*reduce\)/);
  assert.match(styles, /hero-showcase__main,\s*\.hero-showcase__floating\s*\{\s*animation:\s*none\s*!important;/);
});
