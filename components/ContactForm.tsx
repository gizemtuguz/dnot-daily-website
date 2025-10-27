"use client";
import { useState } from 'react';
import { Instagram, Youtube, Linkedin } from 'lucide-react';
import about from '@/content/about.json';

export default function ContactForm() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [agree, setAgree] = useState(false);
  const [loading, setLoading] = useState(false);
  const [alert, setAlert] = useState<{ type: 'success' | 'error'; message: string } | null>(null);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!agree) {
      setAlert({ type: 'error', message: 'KVKK onayı gerekli.' });
      return;
    }
    setLoading(true);
    setAlert(null);
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, subject, message })
      });
      if (res.ok) {
        setAlert({ type: 'success', message: 'Teşekkürler! Mesajınız başarıyla gönderildi.' });
        setName('');
        setEmail('');
        setSubject('');
        setMessage('');
        setAgree(false);
      } else {
        const data = await res.json();
        throw new Error(data.error || 'Gönderim sırasında hata oluştu.');
      }
    } catch (err: any) {
      setAlert({ type: 'error', message: err.message });
    } finally {
      setLoading(false);
    }
  };

  const socialIcons: Record<string, JSX.Element | null> = {
    instagram: <Instagram size={20} />,
    youtube: <Youtube size={20} />,
    linkedin: <Linkedin size={20} />
  };

  return (
    <div className="max-w-xl mx-auto">
      <h2 className="text-2xl font-semibold mb-6 text-brand-dark dark:text-white">İletişim</h2>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-text-primary dark:text-gray-300 mb-1">Ad Soyad *</label>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
            className="w-full px-3 py-2 border border-gray-300 dark:border-gray-700 rounded-md bg-white dark:bg-gray-900 text-text-primary dark:text-gray-200"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-text-primary dark:text-gray-300 mb-1">E‑posta *</label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            className="w-full px-3 py-2 border border-gray-300 dark:border-gray-700 rounded-md bg-white dark:bg-gray-900 text-text-primary dark:text-gray-200"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-text-primary dark:text-gray-300 mb-1">Konu</label>
          <input
            type="text"
            value={subject}
            onChange={(e) => setSubject(e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 dark:border-gray-700 rounded-md bg-white dark:bg-gray-900 text-text-primary dark:text-gray-200"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-text-primary dark:text-gray-300 mb-1">Mesaj *</label>
          <textarea
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            required
            rows={5}
            className="w-full px-3 py-2 border border-gray-300 dark:border-gray-700 rounded-md bg-white dark:bg-gray-900 text-text-primary dark:text-gray-200"
          />
        </div>
        <div className="flex items-center">
          <input
            type="checkbox"
            checked={agree}
            onChange={(e) => setAgree(e.target.checked)}
            id="agree"
            className="mr-2"
            required
          />
          <label htmlFor="agree" className="text-sm text-text-secondary dark:text-gray-400">
            KVKK onayını kabul ediyorum.
          </label>
        </div>
        {alert && (
          <div
            className={`p-3 rounded-md text-sm ${
              alert.type === 'success' ? 'bg-green-100 text-green-700 dark:bg-green-900 dark:text-green-200' : 'bg-red-100 text-red-700 dark:bg-red-900 dark:text-red-200'
            }`}
          >
            {alert.message}
          </div>
        )}
        <button
          type="submit"
          disabled={loading}
          className="px-6 py-3 bg-highlight-gold text-white font-medium rounded-md hover:bg-yellow-700 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {loading ? 'Gönderiliyor...' : 'Gönder'}
        </button>
      </form>
      <div className="mt-8 flex gap-6 justify-center items-center">
        {Object.entries(about.socials).map(([key, url]) => (
          <a
            key={key}
            href={url}
            target="_blank"
            rel="noopener noreferrer"
            className="text-text-secondary dark:text-gray-400 hover:text-highlight-gold transition-colors duration-300 hover:scale-110 transform"
            aria-label={key}
          >
            {socialIcons[key as keyof typeof socialIcons] ?? null}
          </a>
        ))}
      </div>
    </div>
  );
}