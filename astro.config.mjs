// @ts-check
import { readFile } from "node:fs/promises";
import sitemap from "@astrojs/sitemap";
import starlight from "@astrojs/starlight";
import { defineConfig } from "astro/config";
import starlightAutoSidebar from "starlight-auto-sidebar";
import starlightFullViewMode from "starlight-fullview-mode";

// https://astro.build/config
export default defineConfig({
  site: "https://www.bettercap.org",
  integrations: [
    sitemap({
      // Use the same Git date Starlight shows readers. New files have no date until committed.
      async serialize(item) {
        const path = new URL(item.url).pathname;
        const html = await readFile(new URL(`./dist${path}index.html`, import.meta.url), "utf8");
        const date = html.match(/"dateModified":"([^"]+)"/)?.[1];
        return date ? { ...item, lastmod: date } : item;
      },
    }),
    starlight({
      title: "bettercap",
      editLink: {
        baseUrl: "https://github.com/bettercap/website/edit/master/",
      },
      social: [
        {
          icon: "github",
          label: "GitHub",
          href: "https://github.com/bettercap/bettercap",
        },
        {
          icon: "x.com",
          label: "X",
          href: "https://x.com/bettercap",
        },
        {
          icon: "rss",
          label: "Blog",
          href: "https://www.evilsocket.net/tags/bettercap/",
        },
      ],
      sidebar: [
        {
          label: "Project",
          items: [{ autogenerate: { directory: "project" } }],
        },
        {
          label: "Usage",
          items: [{ autogenerate: { directory: "usage" } }],
        },
        {
          label: "How Tos",
          items: [
            { label: "All How Tos", slug: "how-to" },
            { label: "Wi-Fi", slug: "how-to/wifi" },
            { label: "Network", slug: "how-to/network" },
            { label: "Devices", slug: "how-to/devices" },
            { label: "Automation & Tooling", slug: "how-to/tooling" },
          ],
        },
        {
          label: "Modules",
          items: [{ autogenerate: { directory: "modules" } }],
        },
      ],
      favicon: "/favicon.png",
      plugins: [starlightAutoSidebar(), starlightFullViewMode()],
      lastUpdated: true,
      components: {
        Head: "./src/components/Head.astro",
        PageTitle: "./src/components/PageTitle.astro",
        Footer: "./src/components/Footer.astro",
      },
    }),
  ],
});
