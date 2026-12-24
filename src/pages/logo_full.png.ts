import { readFile } from "node:fs/promises";
import type { APIRoute } from "astro";

// Preserve the original public URL without maintaining a second copy.
export const GET: APIRoute = async () =>
  new Response(new Uint8Array(await readFile("public/logo.png")), {
    headers: { "Content-Type": "image/png" },
  });
