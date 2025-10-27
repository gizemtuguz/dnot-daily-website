"use client";
import { useState, useEffect } from 'react';
import site from '@/content/site.json';
import { Menu, X, Sun, Moon } from 'lucide-react';

const navItems = [
  { href: '#welcome', label: 'Welcome' },
  { href: '#about', label: 'Hakkımda' },
  { href: '#cv', label: 'CV & Sertifikalar' },
  { href: '#posts', label: 'Son Paylaşımlar' },
  { href: '#contact', label: 'İletişim' },
];

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [darkMode, setDarkMode] = useState(false);

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

  const toggleDarkMode = () => setDarkMode(!darkMode);

  return (
    <header className="w-full py-4 px-4 sm:px-6 flex items-center justify-between bg-background/80 backdrop-blur-md fixed top-0 left-0 z-50 border-b border-gray-200 dark:border-gray-700">
      <div className="flex items-center space-x-2">
        <img
          src="/brand/dnot-daily-logo.png"
          alt="Logo"
          className="w-8 h-8"
        />
        <span className="font-bold text-lg text-text-primary dark:text-white">
          {site.brandName}
        </span>
      </div>
      {/* Desktop nav */}
      <nav className="hidden md:flex space-x-6">
        {navItems.map((item) => (
          <a
            key={item.href}
            href={item.href}
            className="text-sm font-medium text-text-secondary hover:text-highlight-gold transition-colors duration-200"
          >
            {item.label}
          </a>
        ))}
        <button
          className="ml-4 p-1 rounded-md hover:bg-gray-100 dark:hover:bg-gray-800"
          onClick={toggleDarkMode}
          aria-label="Tema değiştir"
        >
          {darkMode ? <Sun size={20} /> : <Moon size={20} />}
        </button>
      </nav>
      {/* Mobile menu button */}
      <div className="md:hidden flex items-center">
        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="p-2 text-text-primary dark:text-white"
          aria-label="Mobil menü"
        >
          {mobileOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>
      {/* Mobile nav dropdown */}
      {mobileOpen && (
        <div className="absolute top-full left-0 right-0 bg-background border-t border-gray-200 dark:border-gray-700 md:hidden">
          <nav className="flex flex-col p-4 space-y-4">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="text-text-secondary hover:text-highlight-gold"
                onClick={() => setMobileOpen(false)}
              >
                {item.label}
              </a>
            ))}
            <button
              className="self-start mt-2 p-1 rounded-md hover:bg-gray-100 dark:hover:bg-gray-800"
              onClick={toggleDarkMode}
              aria-label="Tema değiştir"
            >
              {darkMode ? <Sun size={20} /> : <Moon size={20} />}
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}