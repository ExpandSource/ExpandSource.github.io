import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

/**
 * ExpandSource Lab — Projects / Experiments Collection
 *
 * 새로운 프로덕트나 실험을 공개할 때 `src/content/lab/` 폴더에
 * `.md` 파일(언더스코어로 시작하지 않는 파일)을 추가하면
 * 메인 페이지의 Lab 섹션과 `/lab/[slug]` 상세 페이지가 자동으로 활성화됩니다.
 */
const lab = defineCollection({
  loader: glob({ pattern: '**/[^_]*.md', base: './src/content/lab' }),
  schema: z.object({
    title: z.string(),
    code: z.string().default('EXP-00'),
    summary: z.string(),
    category: z.enum(['PRODUCT', 'TOOL', 'RESEARCH', 'CURRICULUM']).default('PRODUCT'),
    status: z.enum(['SHIPPED', 'BETA', 'INCUBATING', 'ARCHIVED']).default('INCUBATING'),
    tags: z.array(z.string()).default([]),
    repoUrl: z.string().url().optional(),
    liveUrl: z.string().url().optional(),
    publishedAt: z.coerce.date().optional(),
    featured: z.boolean().default(false),
  }),
});

export const collections = { lab };
