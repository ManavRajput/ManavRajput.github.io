// Renders the page to static HTML so recruiters, search engines and AI crawlers
// see the full content without running JavaScript.
import { readFileSync, writeFileSync, rmSync } from "node:fs";
import { pathToFileURL } from "node:url";
import { resolve } from "node:path";

const { render } = await import(pathToFileURL(resolve("dist-ssr/entry-server.js")).href);
const file = resolve("dist/index.html");
const html = readFileSync(file, "utf8");
if (!html.includes("<!--app-html-->")) throw new Error("placeholder missing in index.html");
writeFileSync(file, html.replace("<!--app-html-->", render()));
rmSync("dist-ssr", { recursive: true, force: true });
console.log("Pre-rendered dist/index.html");
