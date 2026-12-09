import { z } from "zod"
import { defineCollection, defineConfig, fields } from "v0-cms/config"

export default defineConfig({
  collections: {
    products: defineCollection({
      label: "Store products",
      schema: z.object({
        title: z.string().min(1),
        description: fields.textarea(),
        price: z.number().positive(),
        category: z.enum(["Outerwear", "Tops & Tees", "Bottoms", "Essentials"]),
        sku: z.string().min(1),
        sizes: z.array(z.string()).min(1),
        image: fields.image(),
        altImage: fields.image().optional(),
        material: z.string(),
        GSM: z.number().optional(),
        status: z.enum(["draft", "published"]).default("published"),
        featured: z.boolean().default(false),
        lowStock: z.boolean().default(false),
        createdAt: z.string(),
      }),
    }),
  },
})
