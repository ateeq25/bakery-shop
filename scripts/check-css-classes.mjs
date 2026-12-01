import { readdirSync, readFileSync, statSync, existsSync } from "node:fs";
import { join, dirname } from "node:path";

const problems = [];

function walk(dir) {
  return readdirSync(dir).flatMap((name) => {
    const path = join(dir, name);
    return statSync(path).isDirectory() ? walk(path) : [path];
  });
}

function resolves(fromFile, spec) {
  const base = join(dirname(fromFile), spec);
  return [base, `${base}.js`, `${base}.jsx`, `${base}.css`, join(base, "index.js"), join(base, "index.jsx")]
    .some((p) => existsSync(p) && statSync(p).isFile());
}

const files = walk("src").filter((f) => f.endsWith(".jsx") && !f.endsWith(".test.jsx"));

for (const file of files) {
  const source = readFileSync(file, "utf8");

  // 1. Broken relative imports
  for (const [, spec] of source.matchAll(/from\s+["'](\.[^"']+)["']/g)) {
    if (!resolves(file, spec)) problems.push(`${file}: broken import "${spec}"`);
  }

  // 2. CSS Module classes used vs defined
  const cssImport = source.match(/import\s+(\w+)\s+from\s+["'](\.\/[\w.-]+\.module\.css)["']/);
  if (!cssImport) continue;

  const [, name, cssPath] = cssImport;
  const cssFile = join(dirname(file), cssPath);
  if (!existsSync(cssFile)) {
    problems.push(`${file}: imports missing file ${cssPath}`);
    continue;
  }

  const css = readFileSync(cssFile, "utf8").replace(/\/\*[\s\S]*?\*\//g, "");
  const defined = new Set([...css.matchAll(/\.([A-Za-z_][\w-]*)/g)].map((m) => m[1]));
  const used = new Set([...source.matchAll(new RegExp(`${name}\\.(\\w+)`, "g"))].map((m) => m[1]));

  for (const cls of used) {
    if (!defined.has(cls)) problems.push(`${file}: uses ${name}.${cls} but ${cssPath} doesn't define it`);
  }
  for (const cls of defined) {
    if (!used.has(cls)) problems.push(`${cssFile}: ".${cls}" is never used by its component (obsolete?)`);
  }
}

console.log(problems.length ? problems.join("\n") : "No problems found.");