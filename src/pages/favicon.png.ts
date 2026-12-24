import type { APIRoute } from "astro";
import sharp from "sharp";

// Keep the complete mark visible in the square browser icon.
export const GET: APIRoute = async () => {
  const icon = await sharp("public/logo.png")
    .resize(96, 96, { fit: "contain", background: "#00000000" })
    .png()
    .toBuffer();
  return new Response(new Uint8Array(icon), { headers: { "Content-Type": "image/png" } });
};
