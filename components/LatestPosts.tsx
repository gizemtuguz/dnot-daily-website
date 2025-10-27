import feeds from '@/content/feeds.json';
import Image from 'next/image';

interface PostEntry {
  title: string;
  url: string;
  thumbnail: string;
  date: string;
}

export default function LatestPosts() {
  const entries: Record<string, PostEntry> = feeds as any;
  const platforms = [
    { key: 'instagram', label: 'Instagram Reels' },
    { key: 'youtube', label: 'YouTube Video' },
    { key: 'tiktok', label: 'TikTok' }
  ];
  return (
    <div>
      <h2 className="text-2xl font-semibold mb-6 text-brand-dark dark:text-white">Son Paylaşımlar</h2>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
        {platforms.map((platform) => {
          const post = entries[platform.key];
          return (
            <a
              key={platform.key}
              href={post.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group rounded-lg overflow-hidden shadow-card bg-white dark:bg-gray-900 transform transition hover:-translate-y-1"
            >
              <div className="relative w-full h-48">
                <Image
                  src={post.thumbnail}
                  alt={post.title}
                  fill
                  className="object-cover"/>
              </div>
              <div className="p-4">
                <h3 className="font-semibold text-brand-dark dark:text-white mb-1">
                  {post.title}
                </h3>
                <p className="text-sm text-text-secondary dark:text-gray-400">
                  {platform.label}
                </p>
              </div>
            </a>
          );
        })}
      </div>
    </div>
  );
}