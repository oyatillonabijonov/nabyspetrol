export function Footer() {
  return (
    <footer id="aloqa" className="bg-[#111111] pt-16 pb-8 px-6 text-white/70">
      <div className="max-w-[1200px] mx-auto">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8 mb-16">
          <div className="text-2xl font-bold tracking-tight">
            <span className="text-[var(--color-brand-accent)]">Nabys</span>
            <span className="text-white">Petrol</span>
          </div>
          
          <div className="flex items-center gap-8 font-medium">
            <a href="#imkoniyatlar" className="hover:text-white transition-colors">Imkoniyatlar</a>
            <a href="#narxlar" className="hover:text-white transition-colors">Narxlar</a>
            <a href="#aloqa" className="hover:text-white transition-colors">Aloqa</a>
          </div>
          
          <div className="text-sm">
            Toshkent, O'zbekiston | 2026
          </div>
        </div>
        
        <div className="text-center text-sm text-white/40 border-t border-white/10 pt-8">
          © 2026 NabysPetrol. Barcha huquqlar himoyalangan.
        </div>
      </div>
    </footer>
  );
}
