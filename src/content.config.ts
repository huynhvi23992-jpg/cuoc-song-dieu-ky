import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { TOPIC_IDS } from './config';
import { SCENE_IDS } from './lib/art';

const posts = defineCollection({
  loader: glob({ pattern: '**/[^_]*.md', base: './src/content/bai-viet' }),
  schema: ({ image }) =>
    z.object({
      title: z.string().max(90),
      summary: z.string().max(200),
      date: z.coerce.date(),
      topic: z.enum(TOPIC_IDS),
      tags: z.array(z.string()).default([]),
      /** Hình minh họa có sẵn, dùng khi bài chưa có ảnh thật */
      art: z.enum(SCENE_IDS).default('tea'),
      /** Ảnh thật, ví dụ ./hinh/bua-com.jpg */
      image: image().optional(),
      imageAlt: z.string().optional(),
      featured: z.boolean().default(false),
      draft: z.boolean().default(false),
      /** true: hiện dòng ghi chú "bài mẫu" */
      sample: z.boolean().default(false),
    }).refine((p) => !p.image || p.imageAlt, { message: 'Bài có image thì cần imageAlt để mô tả ảnh' }),
});

export const collections = { posts };
