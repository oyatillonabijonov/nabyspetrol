import { useState, useEffect } from 'react';
import { Logo } from './Logo';

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${isScrolled ? 'bg-white shadow-sm py-4' : 'bg-transparent py-6'}`}>
      <div className="max-w-[1200px] mx-auto px-6 flex items-center justify-between">
        <Logo isScrolled={isScrolled} />

        <div className={`hidden md:flex items-center gap-8 font-medium ${isScrolled ? 'text-[var(--color-brand-primary)]' : 'text-white/90'}`}>
          <a href="#imkoniyatlar" className="hover:text-[var(--color-brand-accent)] transition-colors">Imkoniyatlar</a>
          <a href="#narxlar" className="hover:text-[var(--color-brand-accent)] transition-colors">Narxlar</a>
          <a href="#aloqa" className="hover:text-[var(--color-brand-accent)] transition-colors">Aloqa</a>
        </div>
        <a href="https://t.me/oyatillonabijonov" target="_blank" rel="noopener noreferrer" className="bg-[var(--color-brand-accent)] hover:bg-[var(--color-brand-accent-hover)] text-white px-6 py-2.5 rounded-full font-medium transition-colors">
          Bepul sinash
        </a>

      </div>
    </nav>
  );
}
