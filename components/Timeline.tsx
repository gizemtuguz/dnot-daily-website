import cv from '@/content/cv.json';

interface TimelineItem {
  year: string;
  position: string;
  company: string;
  description: string;
}

export default function Timeline() {
  const items = cv.timeline as TimelineItem[];
  return (
    <div>
      <h2 className="text-2xl font-semibold mb-6 text-brand-dark dark:text-white">Özgeçmiş</h2>
      <div className="relative border-l border-gray-300 dark:border-gray-700 pl-6 space-y-8">
        {items.map((item, idx) => (
          <div key={idx} className="relative">
            <span className="absolute -left-3 top-1.5 h-3 w-3 rounded-full bg-highlight-gold"></span>
            <h3 className="text-lg font-medium text-brand-dark dark:text-white">
              {item.year} — {item.position}
            </h3>
            <p className="text-sm italic text-text-secondary dark:text-gray-400">{item.company}</p>
            <p className="mt-1 text-text-secondary dark:text-gray-300">{item.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
}