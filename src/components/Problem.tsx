import { Search, FileText, BarChart2 } from 'lucide-react';
import { FadeInSection } from './FadeInSection';

export function Problem() {
  return (
    <section className="py-[120px] px-6 bg-[var(--color-brand-bg)]">
      <div className="max-w-[1200px] mx-auto">
        <FadeInSection>
          <div className="text-center mb-16">
            <span className="text-[var(--color-brand-accent)] text-[14px] font-medium uppercase tracking-[0.05em] block mb-4">
              MUAMMO
            </span>
            <h2 className="text-[40px] md:text-[48px] font-semibold text-[var(--color-brand-primary)] tracking-tight leading-tight">
              Shahobcha egalari har kuni pul yo'qotmoqda
            </h2>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white p-8 rounded-2xl border border-[#E5E5E5] shadow-[0_1px_2px_rgba(0,0,0,0.05)]">
              <div className="w-12 h-12 bg-[var(--color-brand-bg)] rounded-xl flex items-center justify-center mb-6 text-[var(--color-brand-primary)]">
                <Search size={24} />
              </div>
              <h3 className="text-xl font-semibold mb-4 text-[var(--color-brand-primary)]">Nazorat yo'q</h3>
              <p className="text-[var(--color-brand-secondary)] text-[18px] leading-[1.6]">
                Kassir necha litr sotganini faqat ertasi kuni bilasiz. O'g'irlik uchun ochiq maydon.
              </p>
            </div>
            
            <div className="bg-white p-8 rounded-2xl border border-[#E5E5E5] shadow-[0_1px_2px_rgba(0,0,0,0.05)]">
              <div className="w-12 h-12 bg-[var(--color-brand-bg)] rounded-xl flex items-center justify-center mb-6 text-[var(--color-brand-primary)]">
                <FileText size={24} />
              </div>
              <h3 className="text-xl font-semibold mb-4 text-[var(--color-brand-primary)]">Qog'oz hisobot</h3>
              <p className="text-[var(--color-brand-secondary)] text-[18px] leading-[1.6]">
                Excel va daftar. Xatolar, soxtalashtirish, vaqt yo'qotish — har kuni.
              </p>
            </div>
            
            <div className="bg-white p-8 rounded-2xl border border-[#E5E5E5] shadow-[0_1px_2px_rgba(0,0,0,0.05)]">
              <div className="w-12 h-12 bg-[var(--color-brand-bg)] rounded-xl flex items-center justify-center mb-6 text-[var(--color-brand-primary)]">
                <BarChart2 size={24} />
              </div>
              <h3 className="text-xl font-semibold mb-4 text-[var(--color-brand-primary)]">Ko'r boshqaruv</h3>
              <p className="text-[var(--color-brand-secondary)] text-[18px] leading-[1.6]">
                Qaysi yoqilg'i ko'p sotiladi? Qaysi operator yaxshi? Javob yo'q.
              </p>
            </div>
          </div>
        </FadeInSection>
      </div>
    </section>
  );
}
