import { defineCollection, z } from 'astro:content';
//z -> zod schema

const tests = defineCollection({
    schema: z.object({
        title: z.string(),
        author: z.string(),
        img: z.string(),
        description: z.string(),
        buy: z.object({
            spain: z.string().url(),
            usa: z.string().url(),
        }),
        
    })
})

export const collections = { tests }