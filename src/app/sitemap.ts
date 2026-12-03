import type { MetadataRoute } from 'next';
import {canonicalRoutes,canonicalSite} from '@/lib/site';
import {getUpdatePosts} from '@/data/updates';

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    ...canonicalRoutes.map(path=>({url:new URL(path,canonicalSite).href})),
    ...getUpdatePosts().map(post=>({url:new URL(`/updates/${post.slug}`,canonicalSite).href,lastModified:post.date})),
  ];
}
