import { getCollection, type CollectionEntry } from 'astro:content';

export type Post = CollectionEntry<'blog'>;

const categoryAccent: Record<string, string> = {
  'Social Media': '#2bb6e6',
  'Inteligencia Artificial': '#7c4df2',
  Búsqueda: '#e9389b',
  'SEO & GEO': '#6ec7b0',
};

export const accentOf = (category: string) => categoryAccent[category] ?? '#7c4df2';

export const formatDate = (date: Date) =>
  date.toLocaleDateString('es-CL', { day: 'numeric', month: 'long', year: 'numeric' });

export const isoDate = (date: Date) => date.toISOString().slice(0, 10);

export const readingTime = (body = '') =>
  Math.max(1, Math.round(body.trim().split(/\s+/).length / 200));

export const getPosts = async (): Promise<Post[]> => {
  const posts = await getCollection('blog', ({ data }) => !data.draft);
  return posts.sort((a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf());
};
