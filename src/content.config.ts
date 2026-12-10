import { defineCollection, type SchemaContext } from 'astro:content';
import { file, glob } from 'astro/loaders';
import { z } from 'astro/zod';

/*
  Every public claim carries `sources`: ids from the private
  SOURCE_VERIFICATION.md (e.g. "S14") or "resume". `basis` says how strong
  the evidence is, and the page words claims accordingly:
    issuer  = certificate or official document from the organiser
    college = KPTM staff write-up only (shown as "according to KPTM")
    resume  = Irfan's own resume only
*/
const basis = z.enum(['issuer', 'college', 'resume']);
// "irfan" = Irfan's own written answer (2026-12-11), recorded in MISSING_INFORMATION.md
const sources = z.array(z.string().regex(/^(S\d+|L\d+|resume|irfan)$/)).min(1); // L = Irfan's local folder (SOURCE_VERIFICATION Part C)

const photo = ({ image }: SchemaContext) =>
  z.object({
    src: image(),
    alt: z.string().min(10),
    caption: z.string(),
    credit: z.string().optional(),
    ratio: z.enum(['portrait', 'landscape', 'wide']).default('landscape'),
  });

const chapters = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/chapters' }),
  schema: ({ image }) =>
    z.object({
      group: z.enum(['work', 'path']),     // work = large case study; path = About chapters
      order: z.number().int(),
      name: z.string(),
      type: z.string().optional(),         // case-study label, e.g. "Final-year project"
      tech: z.string().optional(),
      tagline: z.string().optional(),      // one factual line for the cover
      place: z.string(),
      period: z.string(),                  // human-readable, e.g. "2023 – 2025"
      status: z.enum(['completed', 'in-progress']).default('completed'),
      feature: z.enum(['dns-trace']).optional(), // interactive piece shown after the text
      photos: z.array(photo({ image })).default([]),
      branches: z
        .array(
          z.object({
            label: z.string(),
            result: z.string(),
            award: z.boolean().default(false),
            date: z.string(),
            issuer: z.string(),
            basis,
            sources,
            certificate: z.string().optional(), // id in the certificates collection
          }),
        )
        .default([]),
      basis,
      sources,
    }),
});

const certificates = defineCollection({
  loader: glob({ pattern: '**/*.{yaml,yml}', base: './src/content/certificates' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      issuer: z.string(),
      date: z.string(),
      kind: z.enum(['academic', 'competition', 'course', 'copyright', 'publication', 'appointment', 'programme']),
      preview: image().optional(),           // sanitised render only: no serials or IC numbers
      sources,
    }),
});

const profile = defineCollection({
  loader: file('./src/content/profile.yaml'),
  schema: ({ image }) =>
    z.object({
      name: z.string(),
      shortName: z.string(),
      identity: z.string(),
      now: z.string(),
      location: z.string(),
      email: z.email(),
      linkedin: z.url(),
      cv: z.string().optional(),             // path under /public once the public-safe CV exists
      portrait: photo({ image }),
      facts: z.array(z.object({ value: z.string(), label: z.string(), issuer: z.string(), basis, sources })),
    }),
});

export const collections = { chapters, certificates, profile };
