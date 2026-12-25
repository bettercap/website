export const howtoRoot = "/how-to/";

export const howtoCategories = {
  wifi: "Wi-Fi",
  network: "Network",
  devices: "Devices",
  tooling: "Automation & Tooling",
} as const;

export type HowToCategory = keyof typeof howtoCategories;

export function isHowToCategory(value: string): value is HowToCategory {
  return value in howtoCategories;
}

export function howtoCategoryPath(category: HowToCategory) {
  return `${howtoRoot}${category}/`;
}
