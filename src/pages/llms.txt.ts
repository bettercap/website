import { getCollection } from "astro:content";
import type { APIRoute } from "astro";

export const GET: APIRoute = async ({ site }) => {
  const docs = await getCollection("docs", ({ id, data }) => !data.draft && id !== "404");
  const home = docs.find(({ id }) => !id || id === "index")!;
  const groups = new Map<string, string[]>();
  for (const { id, data } of docs.sort((a, b) => a.id.localeCompare(b.id))) {
    if (!id || id === "index") continue;
    const path = id.replace(/\/index$/, "") + "/";
    const section = path.split("/")[0];
    const links = groups.get(section) ?? [];
    links.push(`- [${data.title}](${new URL(path, site)}): ${data.description}`);
    groups.set(section, links);
  }
  const lines = [
    "# bettercap", "", "> " + home.data.description, "",
    `- [Official documentation](${site})`,
    "- [Source code](https://github.com/bettercap/bettercap)",
    "- [Release notes](https://github.com/bettercap/bettercap/releases)",
  ];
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
