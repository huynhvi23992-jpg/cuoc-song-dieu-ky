import { getCollection, type CollectionEntry } from 'astro:content';

export type Post = CollectionEntry<'posts'>;

/** Bài đã đăng, mới nhất trước. Bài nháp chỉ hiện khi chạy `npm run dev`. */
export async function getPosts(): Promise<Post[]> {
  const posts = await getCollection('posts', ({ data }) => import.meta.env.DEV || !data.draft);
  return posts.sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());
}

/** Bài liên quan: cùng chủ đề được 2 điểm, mỗi thẻ trùng 1 điểm. */
export function related(post: Post, all: Post[], limit = 3): Post[] {
  const score = (p: Post) =>
    (p.data.topic === post.data.topic ? 2 : 0) + p.data.tags.filter((t) => post.data.tags.includes(t)).length;
  return all.filter((p) => p.id !== post.id).sort((a, b) => score(b) - score(a)).slice(0, limit);
}
