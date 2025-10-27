"use client";
import about from '@/content/about.json';
import { Instagram, Youtube, Linkedin } from 'lucide-react';
import Image from 'next/image';

const socialIcons: Record<string, JSX.Element | null> = {
  instagram: <Instagram size={20} />,
  youtube: <Youtube size={20} />,
  linkedin: <Linkedin size={20} />
};

export default function About() {
  return (
    <div className="flex flex-col md:flex-row items-center md:items-start gap-8">
      <div className="flex-shrink-0">
        <Image
          src={about.photo}
          alt="Portre fotoğrafı"
          width={200}
          height={200}
          className="rounded-full shadow-card object-cover"
        />
      </div>
      <div className="flex-1">
        <h2 className="text-2xl font-semibold mb-4 text-brand-dark dark:text-white">Hakkımda</h2>
        <p className="text-text-secondary dark:text-gray-300 mb-4 whitespace-pre-line">
          {about.bio}
        </p>
        <ul className="list-disc list-inside space-y-1 mb-4 text-text-secondary dark:text-gray-300">
          {about.points.map((point, idx) => (
            <li key={idx}>{point}</li>
          ))}
        </ul>
        <div className="flex gap-6 items-center">
          {Object.entries(about.socials).map(([key, url]) => (
            <a
              key={key}
              href={url}
              target="_blank"
              rel="noopener noreferrer"
              className="text-text-secondary dark:text-gray-300 hover:text-highlight-gold transition-colors duration-300 hover:scale-110 transform"
              aria-label={key}
            >
              {socialIcons[key] ?? null}
            </a>
          ))}
        </div>
      </div>
    </div>
  );
}