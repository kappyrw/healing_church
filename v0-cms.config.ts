import { z } from 'zod'
import {
  defaultSchema,
  defineCollection,
  defineConfig,
  fields,
} from 'v0-cms/config'

export default defineConfig({
  collections: {
    activities: defineCollection({
      label: 'Activities',
      schema: defaultSchema.extend({
        date: fields.date(),
        time: z.string().max(80).optional(),
        location: z.string().max(200).optional(),
        signupUrl: fields.url().optional(),
        imageAlt: z.string().max(300).optional(),
      }),
    }),
    projects: defineCollection({
      label: 'Projects',
      schema: z.object({
        title: z.string().min(1).max(160),
        kicker: z.string().min(1).max(60).default('COMMUNITY WATER ACCESS'),
        description: z.string().min(1).max(320),
        status: z.enum(['draft', 'published']).default('draft'),
        featured: z.boolean().default(false).meta({ description: 'Show as the large featured project' }),
        imageUrl: fields.image().meta({ title: 'Image', description: 'Photo shown on the project card' }),
        imageAlt: z.string().min(1).max(300),
      }),
    }),
  },
})
