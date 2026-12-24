import type { APIRoute } from "astro";
import sharp from "sharp";

// Starlight's default hero image crops non-square sources.
export const GET: APIRoute = async () => {
  const logo = await sharp("public/logo.png").resize(720).webp({ quality: 87 }).toBuffer();
  return new Response(new Uint8Array(logo), { headers: { "Content-Type": "image/webp" } });
};
