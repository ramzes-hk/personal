import { getCollection } from 'astro:content';

// Drafts are visible while running `npm run dev`, hidden in the production build.
const isPublished = ({ data }: { data: { draft: boolean } }) => import.meta.env.DEV || !data.draft;

const newestFirst = (a: { data: { pubDate: Date } }, b: { data: { pubDate: Date } }) =>
	b.data.pubDate.valueOf() - a.data.pubDate.valueOf();

export const getPosts = async () => (await getCollection('blog', isPublished)).sort(newestFirst);

export const getProjects = async () =>
	(await getCollection('projects', isPublished)).sort(newestFirst);
