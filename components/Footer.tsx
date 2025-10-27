export default function Footer() {
  return (
    <footer className="mt-16 py-8 text-center text-sm text-text-secondary dark:text-gray-400 border-t border-gray-200 dark:border-gray-700">
      <p>
        © {new Date().getFullYear()} dnot daily – Tüm hakları saklıdır.
      </p>
      <p className="mt-1">
        web sitesini yapan{' '}
        <span className="font-medium text-brand-dark dark:text-highlight-gold">leddly yazılım a.ş.</span>
      </p>
    </footer>
  );
}
