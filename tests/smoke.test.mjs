import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync, existsSync } from "node:fs";

const root = new URL("../", import.meta.url);
const read = (f) => readFileSync(new URL(f, root), "utf8");

test("entry files exist", () => {
  for (const f of ["app/page.tsx", "app/layout.tsx", "app/globals.css", "README.md", "LICENSE", "package.json"]) {
    assert.ok(existsSync(new URL(f, root)), `${f} should exist`);
  }
});

test("package.json declares Next.js app scripts", () => {
  const pkg = JSON.parse(read("package.json"));
  assert.equal(pkg.name, "ara-202");
  assert.match(pkg.scripts.dev, /next dev/);
  assert.match(pkg.scripts.build, /next build/);
  assert.ok(pkg.dependencies.next && pkg.dependencies.react);
});

test("README documents flashcards and spaced repetition", () => {
  const readme = read("README.md");
  assert.match(readme, /[Ff]lashcards/);
  assert.match(readme, /repetição espaçada/);
});

test("layout renders html shell with metadata", () => {
  const layout = read("app/layout.tsx");
  assert.match(layout, /<html/);
  assert.match(layout, /globals\.css/);
});
