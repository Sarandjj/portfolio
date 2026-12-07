import { getCollection, type CollectionEntry } from 'astro:content';

export type Project = CollectionEntry<'projects'>;

/** Apps built for a client: live on the stores now, or shipped earlier and since taken down. */
export const isClient = (p: Project | Project['data']) => {
  const status = 'data' in p ? p.data.status : p.status;
  return status === 'live' || status === 'shipped';
};

/** All projects in display order. */
export async function getProjects(): Promise<Project[]> {
  const all = await getCollection('projects');
  return all.sort((a, b) => a.data.order - b.data.order);
}
