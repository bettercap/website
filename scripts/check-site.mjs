import { existsSync, readFileSync, readdirSync, statSync } from "node:fs";
import { parse } from "parse5";

const read = (file) => readFileSync(`dist/${file}`, "utf8");
const origin = "https://" + read("CNAME").trim();
const pages = new Map();
const links = [];
const incoming = new Set();
const titles = new Set();
const descriptions = new Set();
const errors = [];
const index = read("llms.txt");
const locations = (file) => Array.from(read(file).matchAll(/<loc>(.*?)<\/loc>/g), (m) => m[1]);
const sitemap = new Set(locations("sitemap-index.xml").flatMap((url) => locations(new URL(url).pathname)));
const text = (node) => node.value ?? (node.childNodes ?? []).map(text).join("");

for (const file of readdirSync("dist", { recursive: true })) {
  if (!/(^|[\\/])index\.html$/.test(file)) continue;
  const path = "/" + file.slice(0, -"index.html".length).replaceAll("\\", "/");
  const url = origin + path;
  const ids = new Set();
  const meta = new Map();
  let title, canonical, page, firstParagraph, h1 = 0;
  const h2s = [];
  function walk(node, body = false) {
    const { tagName, childNodes = [], attrs = [] } = node;
    const attr = Object.fromEntries(attrs.map(({ name, value }) => [name, value]));
    if (attr.id) ids.add(attr.id);
    if (tagName === "title" && node.parentNode.tagName === "head") title = childNodes[0]?.value;
    if (tagName === "h1") h1++;
    if (tagName === "link" && attr.rel === "canonical") canonical = attr.href;
    if (tagName === "meta") meta.set(attr.name || attr.property, attr.content);
    if (tagName === "script" && attr.type === "application/ld+json") {
      const graph = JSON.parse(childNodes[0].value)["@graph"];
      page = graph?.find((entry) => entry["@id"] === url + "#page");
    }
    if ((tagName === "main" && path === "/") || attr.class?.split(" ").includes("sl-markdown-content")) body = true;
    if (tagName === "footer") body = false;
    if (body && tagName === "p") firstParagraph ??= node;
    if (body && tagName === "h2") h2s.push(text(node).trim());
    if (tagName === "a" && attr.href) {
      const dest = new URL(attr.href, url);
      if (dest.origin === origin) {
        links.push({ path, dest });
        if (body && dest.pathname !== path) incoming.add(dest.pathname);
      }
    }
    for (const child of childNodes) walk(child, body);
  }
  walk(parse(read(file)));
  if (path.startsWith("/modules/")) {
    // A reader may see the opening paragraph without the surrounding site navigation.
    if (!firstParagraph || !/\bbettercap\b/i.test(text(firstParagraph))) {
      errors.push(`${path} introduce Bettercap in the opening paragraph`);
    }
  }
  pages.set(path, ids);
  const description = meta.get("description");
  if (canonical !== url || meta.get("og:url") !== url) errors.push(`${path} canonical mismatch`);
  if (!title || titles.has(title)) errors.push(`${path} missing or duplicate title`);
  if (title && (title.length < 30 || title.length > 60)) {
    errors.push(`${path} title has ${title.length} characters (expected 30–60 including the site name)`);
  }
  if (path === "/" && !/WiFi security tools|network reconnaissance software|IPv6 network analysis/i.test(`${title} ${description}`)) {
    errors.push("Homepage metadata needs at least one tracked search phrase");
  }
  if (!description || descriptions.has(description)) errors.push(`${path} missing or duplicate description`);
  titles.add(title);
  descriptions.add(description);
  if (h1 !== 1 || meta.get("robots")?.includes("noindex")) errors.push(`${path} check H1 and robots`);
  if (!page || page.description !== description || (path !== "/" && !page.breadcrumb?.itemListElement?.length)) errors.push(`${path} invalid page schema`);
  const author = page?.author;
  const address = author?.address;
  if (address?.["@type"] !== "PostalAddress" || !address.addressLocality || !/^[A-Z]{2}$/.test(address.addressCountry)) {
    errors.push(`${path} missing project city or two-letter country code`);
  }
  if (page?.["@type"]?.includes("TechArticle") &&
      (!author?.name || !author.description?.trim() || !author.url || !author.sameAs?.length || !author["@type"])) {
    errors.push(`${path} missing article author or profile`);
  }
  const types = page ? [].concat(page["@type"] ?? []) : [];
  const steps = page?.step ? [].concat(page.step) : [];
  const stepHeadings = h2s.filter((heading) => /^Step \d+ (?:-|:) /.test(heading));
  if (steps.length || stepHeadings.length) {
    if (!types.includes("HowTo")) errors.push(`${path} has step headings but no HowTo schema`);
    if (steps.length !== stepHeadings.length) {
      errors.push(`${path} has ${steps.length} HowTo steps but ${stepHeadings.length} step headings`);
    }
    steps.forEach((step, index) => {
      if (step?.["@type"] !== "HowToStep") errors.push(`${path} step ${index + 1} is not a HowToStep`);
      if (!step?.name || !step?.text) errors.push(`${path} step ${index + 1} needs a name and text`);
      if (stepHeadings[index] && step?.name !== stepHeadings[index]) {
        errors.push(`${path} step ${index + 1} heading does not match the HowTo name`);
      }
    });
    if (!page?.tool?.length) errors.push(`${path} HowTo needs a tool`);
    if (page?.totalTime && !/^PT(?=\d)/.test(page.totalTime)) {
      errors.push(`${path} HowTo totalTime must be an ISO 8601 duration`);
    }
  }
  if (types.includes("HowTo") && (!steps.length || !stepHeadings.length)) {
    errors.push(`${path} HowTo schema without visible steps`);
  }
  if (meta.get("og:image") !== origin + "/social.png" || meta.get("og:image") !== meta.get("twitter:image")) errors.push(`${path} check preview image`);
  if (!sitemap.has(url) || !index.includes(`](${url})`)) errors.push(`${path} missing from sitemap or llms.txt`);
}

for (const { path, dest } of links) {
  const ids = pages.get(dest.pathname);
  if (!ids && !statSync("dist" + dest.pathname, { throwIfNoEntry: false })?.isFile()) {
    errors.push(`${path} links to missing or noncanonical ${dest.pathname}`);
  } else if (ids && dest.hash && !ids.has(decodeURIComponent(dest.hash.slice(1)))) {
    errors.push(`${path} links to missing ${dest.pathname}${dest.hash}`);
  }
}
for (const path of pages.keys()) {
  if (path.startsWith("/modules/") && !incoming.has(path)) errors.push(`${path} needs a contextual link`);
}
if (!pages.has("/modules/ethernet/")) errors.push("Missing Ethernet landing page linked by the project README");
if (!index.includes("## Contact\n") || !index.includes("https://github.com/bettercap/website/issues")) {
  errors.push("Missing llms.txt contact information");
}
if (sitemap.size !== pages.size) errors.push("Check sitemap size");
for (const asset of ["social.png", "logo.png", "logo_full.png", "favicon.png", "mascot.webp"]) {
  if (!existsSync(`dist/${asset}`)) errors.push(`Missing brand asset: ${asset}`);
}
if (errors.length) throw new Error([...new Set(errors)].join("\n"));
console.log(`Verified ${pages.size} pages and ${links.length} internal links, including navigation and fragments.`);
