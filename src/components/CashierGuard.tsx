import { FadeInSection } from './FadeInSection';

export function CashierGuard() {
  return (
    <section className="py-[120px] px-6 bg-[#F5F5F5]">
      <div className="max-w-[1200px] mx-auto">
        <FadeInSection>
          <div className="text-center mb-16">
            <span className="text-[var(--color-brand-accent)] text-[14px] font-medium uppercase tracking-[0.05em] block mb-4">
              ASOSIY INNOVATSIYA
            </span>
            <h2 className="text-[40px] md:text-[48px] font-semibold text-[var(--color-brand-primary)] tracking-tight leading-tight">
              Cashier Guard — sizning raqamli qo'riqchingiz
            </h2>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
            <div className="flex flex-col">
              <span className="text-[48px] font-bold text-[var(--color-brand-accent)] leading-none mb-4">01</span>
              <h3 className="text-xl font-semibold text-[var(--color-brand-primary)] mb-3">Tizim o'rganadi</h3>
              <p className="text-[18px] text-[var(--color-brand-secondary)] leading-[1.6]">
                Har bir kassirning ish ritmini tahlil qiladi
              </p>
            </div>
            <div className="flex flex-col">
              <span className="text-[48px] font-bold text-[var(--color-brand-accent)] leading-none mb-4">02</span>
              <h3 className="text-xl font-semibold text-[var(--color-brand-primary)] mb-3">Tizim kuzatadi</h3>
              <p className="text-[18px] text-[var(--color-brand-secondary)] leading-[1.6]">
                Anomaliya aniqlansa — signal
              </p>
            </div>
            <div className="flex flex-col">
              <span className="text-[48px] font-bold text-[var(--color-brand-accent)] leading-none mb-4">03</span>
              <h3 className="text-xl font-semibold text-[var(--color-brand-primary)] mb-3">Siz bilib olasiz</h3>
              <p className="text-[18px] text-[var(--color-brand-secondary)] leading-[1.6]">
                Telegramingizga ogohlantirish keladi
              </p>
            </div>
          </div>
          
          <div className="bg-white p-6 rounded-2xl border border-[#E5E5E5] shadow-sm">
            <div className="flex flex-col md:flex-row items-center justify-between gap-4">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-green-500"></div>
                <span className="text-[14px] font-medium text-[var(--color-brand-primary)]">90-100% Ishonchli</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-yellow-400"></div>
                <span className="text-[14px] font-medium text-[var(--color-brand-primary)]">70-89% Kuzatilmoqda</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-orange-500"></div>
                <span className="text-[14px] font-medium text-[var(--color-brand-primary)]">50-69% Nazorat</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-red-500"></div>
                <span className="text-[14px] font-medium text-[var(--color-brand-primary)]">0-49% Shubhali</span>
              </div>
            </div>
            <div className="w-full h-3 rounded-full mt-6 flex overflow-hidden">
              <div className="h-full bg-green-500 w-[40%]"></div>
              <div className="h-full bg-yellow-400 w-[30%]"></div>
              <div className="h-full bg-orange-500 w-[20%]"></div>
              <div className="h-full bg-red-500 w-[10%]"></div>
            </div>
          </div>
        </FadeInSection>
      </div>
    </section>
  );
}
