import {
  howtoCategories,
  howtoCategoryPath,
  howtoRoot,
  type HowToCategory,
} from "./howto";

const overview = "/project/introduction/";
const ethernet = "/modules/ethernet/";
const sections = [
  { path: overview, name: "Capabilities" },
  { path: ethernet, name: "IPv4 and IPv6" },
  { path: ethernet + "proxies/introduction/", name: "Proxies" },
  { path: ethernet + "servers/introduction/", name: "Servers" },
  { path: ethernet + "spoofers/introduction/", name: "Spoofing" },
];
const howtoHubs = (Object.keys(howtoCategories) as HowToCategory[]).map((category) => ({
  category,
  path: howtoCategoryPath(category),
  name: howtoCategories[category],
}));

export const directories = new Set([
  ...sections.map(({ path }) => path),
  howtoRoot,
  ...howtoHubs.map(({ path }) => path),
]);

// Generate the visible trail and BreadcrumbList from the same real landing pages.
export function breadcrumbs(path: string, label: string) {
  const links = [{ path: "/", name: "bettercap" }];
  if (path === "/") return links;
  if (path === howtoRoot) {
    links.push({ path: howtoRoot, name: "How Tos" });
    return links;
  }
  if (path.startsWith(howtoRoot)) {
    links.push({ path: howtoRoot, name: "How Tos" });
    const hub = howtoHubs.find(({ path: hubPath }) => path.startsWith(hubPath));
    if (hub) {
      links.push({ path: hub.path, name: hub.name });
      if (path === hub.path) return links;
    }
    links.push({ path, name: label });
    return links;
  }
  if (path.startsWith("/modules/")) links.push(sections[0]);
  if (path.startsWith(ethernet) && path !== ethernet) {
    links.push(sections[1]);
    const parent = sections.slice(2).find((s) => path.startsWith(s.path.replace("introduction/", "")));
    if (parent && path !== parent.path) links.push(parent);
  }
  const current = sections.find((section) => section.path === path);
  links.push(current ?? { path, name: label });
  return links;
}
