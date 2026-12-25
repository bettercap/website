import { defineCollection } from "astro:content";
import { z } from "astro/zod";
import { docsLoader } from "@astrojs/starlight/loaders";
import { docsSchema } from "@astrojs/starlight/schema";
import { autoSidebarLoader } from "starlight-auto-sidebar/loader";
import { autoSidebarSchema } from "starlight-auto-sidebar/schema";

const howtoMeta = z.object({
  category: z.enum(["wifi", "network", "devices", "tooling"]),
  kind: z.enum(["procedure", "explainer"]).default("procedure"),
  card: z.string().min(1).optional(),
  modules: z.array(z.string().min(1)).min(1),
  difficulty: z.enum(["beginner", "intermediate", "advanced"]),
  time: z.string().min(1),
  duration: z.string().regex(/^PT(?=\d)/).optional(),
  requirements: z.array(z.string().min(1)).default([]),
  reference: z.string().min(1),
  order: z.number().int().nonnegative(),
  steps: z
    .array(
      z.object({
        name: z.string().min(1),
        text: z.string().min(1),
      }),
    )
    .min(1)
    .optional(),
});

export const collections = {
  docs: defineCollection({
    loader: docsLoader(),
    schema: docsSchema({
      extend: z.object({
        howto: howtoMeta.optional(),
      }),
    }),
  }),
  autoSidebar: defineCollection({
    loader: autoSidebarLoader(),
    schema: autoSidebarSchema(),
  }),
};
