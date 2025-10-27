import certs from '@/content/certificates.json';

interface Certificate {
  title: string;
  issuer: string;
  date: string;
  url: string;
}

export default function Certificates() {
  const certificates = certs.certificates as Certificate[];
  return (
    <div>
      <h2 className="text-2xl font-semibold mb-6 text-brand-dark dark:text-white">Sertifikalar</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        {certificates.map((cert, idx) => (
          <div key={idx} className="p-4 rounded-lg shadow-card bg-white dark:bg-gray-900">
            <h3 className="text-lg font-semibold text-brand-dark dark:text-white">
              {cert.title}
            </h3>
            <p className="text-sm text-text-secondary dark:text-gray-400">
              {cert.issuer}
            </p>
            <p className="text-sm text-text-secondary dark:text-gray-400 mb-2">
              {new Date(cert.date).toLocaleDateString('tr-TR', {
                year: 'numeric',
                month: 'long',
                day: 'numeric'
              })}
            </p>
            {cert.url && (
              <a
                href={cert.url}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm text-brand-dark hover:underline dark:text-accent-mint"
              >
                Doğrula
              </a>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
