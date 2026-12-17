import { cpSync, mkdirSync, rmSync, existsSync } from "node:fs";
const out = "dist";
rmSync(out, { recursive: true, force: true });
mkdirSync(out + "/vendor", { recursive: true });
mkdirSync(out + "/fonts", { recursive: true });
for (const p of ["index.html", "css", "js", "images"]) if (existsSync(p)) cpSync(p, out + "/" + p, { recursive: true });
const nm = "node_modules/";
const copy = {
  "vendor/gsap.min.js": "gsap/dist/gsap.min.js",
  "vendor/ScrollTrigger.min.js": "gsap/dist/ScrollTrigger.min.js",
  "vendor/SplitText.min.js": "gsap/dist/SplitText.min.js",
  "vendor/lenis.min.js": "lenis/dist/lenis.min.js",
  "fonts/figtree-wght.woff2": "@fontsource-variable/figtree/files/figtree-latin-wght-normal.woff2",
  "fonts/instrument-serif-400.woff2": "@fontsource/instrument-serif/files/instrument-serif-latin-400-normal.woff2",
  "fonts/instrument-serif-400-italic.woff2": "@fontsource/instrument-serif/files/instrument-serif-latin-400-italic.woff2",
};
for (const [to, from] of Object.entries(copy)) cpSync(nm + from, out + "/" + to);
console.log("built", Object.keys(copy).length, "npm files into dist/");
