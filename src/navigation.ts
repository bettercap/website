const overview = "/project/introduction/";
const ethernet = "/modules/ethernet/";
const sections = [
  { path: overview, name: "Capabilities" },
  { path: ethernet, name: "IPv4 and IPv6" },
  { path: ethernet + "proxies/introduction/", name: "Proxies" },
  { path: ethernet + "servers/introduction/", name: "Servers" },
  { path: ethernet + "spoofers/introduction/", name: "Spoofing" },
];

export const directories = new Set(sections.map(({ path }) => path));

// Generate the visible trail and BreadcrumbList from the same real landing pages.
export function breadcrumbs(path: string, label: string) {
  const links = [{ path: "/", name: "bettercap" }];
  if (path === "/") return links;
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
