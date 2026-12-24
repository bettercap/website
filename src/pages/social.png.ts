import { readFile } from "node:fs/promises";
import type { APIRoute } from "astro";
import sharp from "sharp";

// Shared 1200 × 630 link preview, rendered once during the static build.
export const GET: APIRoute = async () => {
  const logo = (await readFile("public/logo.png")).toString("base64");
  const card = `<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="1200" height="630">
    <rect width="1200" height="630" fill="#12151d"/>
    <path d="M0 0H1200" stroke="#90aaff" stroke-width="24"/>
    <g font-family="DejaVu Sans, sans-serif">
      <text x="75" y="130" font-size="27" letter-spacing="4" fill="#a5baff">BETTERCAP.ORG</text>
      <text x="68" y="303" font-size="119" font-weight="bold" fill="white">bettercap</text>
      <text x="75" y="394" font-size="41" fill="#e1e6f4">Network and wireless security</text>
      <text x="75" y="524" font-size="31" fill="#a5baff">Wi-Fi  ·  BLE  ·  HID  ·  CAN bus  ·  IPv4  ·  IPv6</text>
    </g>
    <image x="826" y="196" width="297" height="236" xlink:href="data:image/png;base64,${logo}"/>
  </svg>`;
  const png = await sharp(Buffer.from(card)).png().toBuffer();
  return new Response(new Uint8Array(png), { headers: { "Content-Type": "image/png" } });
};
