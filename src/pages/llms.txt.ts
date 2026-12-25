import { getCollection } from "astro:content";
import type { APIRoute } from "astro";
import { howtoCategories, howtoCategoryPath, howtoRoot, type HowToCategory } from "../howto";

const line = (path: string, data: { title: string; description: string }, site: URL | undefined) =>
  `- [${data.title}](${new URL(path, site)}): ${data.description}`;

export const GET: APIRoute = async ({ site }) => {
  const docs = await getCollection("docs", ({ id, data }) => !data.draft && id !== "404");
  const home = docs.find(({ id }) => !id || id === "index")!;
  const pathFor = (id: string) => "/" + id.replace(/\/index$/, "") + "/";
  const howtoDocs = docs.filter(({ id }) => id === "how-to" || id.startsWith("how-to/"));
  const groups = new Map<string, string[]>();
  for (const { id, data } of docs.sort((a, b) => a.id.localeCompare(b.id))) {
    if (!id || id === "index") continue;
    const path = pathFor(id);
    if (path.startsWith(howtoRoot)) continue;
    const section = path.split("/").filter(Boolean)[0];
    const links = groups.get(section) ?? [];
    links.push(line(path, data, site));
    groups.set(section, links);
  }
  const lines = [
    "# bettercap", "", "> " + home.data.description, "",
    `- [Official documentation](${site})`,
    "- [Source code](https://github.com/bettercap/bettercap)",
    "- [Release notes](https://github.com/bettercap/bettercap/releases)",
  ];
  const howtoHome = howtoDocs.find(({ id }) => id === "how-to");
  if (howtoHome) {
    lines.push("", "## How Tos", "", line(howtoRoot, howtoHome.data, site));
    for (const category of Object.keys(howtoCategories) as HowToCategory[]) {
      const hubPath = howtoCategoryPath(category);
      const hub = howtoDocs.find(({ id }) => pathFor(id) === hubPath);
      const guides = howtoDocs
        .filter(({ data }) => data.howto?.category === category)
        .sort((a, b) => (a.data.howto?.order ?? 0) - (b.data.howto?.order ?? 0));
      if (!hub && guides.length === 0) continue;
      lines.push("", `### ${howtoCategories[category]}`, "");
      if (hub) lines.push(line(hubPath, hub.data, site));
      for (const guide of guides) lines.push(line(pathFor(guide.id), guide.data, site));
    }
  }
  for (const [section, links] of groups) {
    lines.push("", "## " + section[0].toUpperCase() + section.slice(1), "", ...links);
  }
  lines.push(
    "", "## Contact", "",
    "- [Documentation corrections](https://github.com/bettercap/website/issues)",
    "- [Project](https://github.com/bettercap)",
    "- [Community](https://discord.gg/btZpkp45gQ)",
    "- [Software author](https://www.evilsocket.net/)",
  );
  return new Response(lines.join("\n") + "\n", { headers: { "Content-Type": "text/plain; charset=utf-8" } });
};
