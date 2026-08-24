import type { MetadataRoute } from 'next';

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: 'https://creatoriq.ai', //mock url it is
      lastModified: new Date(),
      priority: 1,
    },
    {
      url: 'https://creatoriq.ai/analyze', //mock url it is
      lastModified: new Date(),
      priority: 0.8,
    },
    {
      url: 'https://creatoriq.ai/compare', //mock url it is
      lastModified: new Date(),
      priority: 0.8,
    },
  ];
}
