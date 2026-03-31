import { FadeInSection } from './FadeInSection';

export function Pricing() {
  return (
    <section id="narxlar" className="py-[120px] px-6 bg-[#F5F5F5]">
      <div className="max-w-[1200px] mx-auto">
        <FadeInSection>
          <div className="text-center mb-16">
            <span className="text-[var(--color-brand-accent)] text-[14px] font-medium uppercase tracking-[0.05em] block mb-4">
              NARXLAR
            </span>
            <h2 className="text-[40px] md:text-[48px] font-semibold text-[var(--color-brand-primary)] tracking-tight leading-tight">
              Oddiy va shaffof narxlar
            </h2>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
            {/* Starter */}
            <div className="bg-white p-8 rounded-2xl border border-[#E5E5E5] flex flex-col">
              <h3 className="text-xl font-semibold text-[var(--color-brand-primary)] mb-2">Starter</h3>
              <p className="text-[var(--color-brand-secondary)] mb-6">1 filial</p>
              <div className="mb-2">
                <span className="text-[40px] font-bold text-[var(--color-brand-primary)]">$39</span>
                <span className="text-[var(--color-brand-secondary)]">/oy</span>
              </div>
              <p className="text-[14px] text-[var(--color-brand-secondary)] mb-8">~490 000 UZS</p>
              <a href="https://t.me/oyatillonabijonov" target="_blank" rel="noopener noreferrer" className="mt-auto w-full bg-white border border-[#E5E5E5] hover:border-[var(--color-brand-primary)] text-[var(--color-brand-primary)] px-6 py-3 rounded-full font-medium transition-colors text-center">
                Boshlash
              </a>
            </div>

            {/* Growth */}
            <div className="bg-white p-8 rounded-2xl border border-[#E5E5E5] flex flex-col relative">
              <div className="absolute top-0 right-6 -translate-y-1/2 bg-[#E8F5E9] text-[#2E7D32] text-xs font-bold px-3 py-1 rounded-full">
                15% tejash
              </div>
              <h3 className="text-xl font-semibold text-[var(--color-brand-primary)] mb-2">Growth</h3>
              <p className="text-[var(--color-brand-secondary)] mb-6">3+ filial</p>
              <div className="mb-2">
                <span className="text-[40px] font-bold text-[var(--color-brand-primary)]">$99</span>
                <span className="text-[var(--color-brand-secondary)]">/oy</span>
              </div>
              <p className="text-[14px] text-[var(--color-brand-secondary)] mb-8">~1 250 000 UZS</p>
              <a href="https://t.me/oyatillonabijonov" target="_blank" rel="noopener noreferrer" className="mt-auto w-full bg-white border border-[#E5E5E5] hover:border-[var(--color-brand-primary)] text-[var(--color-brand-primary)] px-6 py-3 rounded-full font-medium transition-colors text-center">
                Boshlash
              </a>
            </div>

            {/* Business (Highlighted) */}
            <div className="bg-white p-8 rounded-2xl border-2 border-[var(--color-brand-accent)] flex flex-col relative transform md:-translate-y-2 shadow-lg">
              <div className="absolute top-0 right-6 -translate-y-1/2 bg-[var(--color-brand-accent)] text-white text-xs font-bold px-3 py-1 rounded-full">
                28% tejash
              </div>
              <h3 className="text-xl font-semibold text-[var(--color-brand-primary)] mb-2">Business</h3>
              <p className="text-[var(--color-brand-secondary)] mb-6">7+ filial</p>
              <div className="mb-2">
                <span className="text-[40px] font-bold text-[var(--color-brand-primary)]">$229</span>
                <span className="text-[var(--color-brand-secondary)]">/oy</span>
              </div>
              <p className="text-[14px] text-[var(--color-brand-secondary)] mb-8">~2 880 000 UZS</p>
              <a href="https://t.me/oyatillonabijonov" target="_blank" rel="noopener noreferrer" className="mt-auto w-full bg-[var(--color-brand-accent)] hover:bg-[var(--color-brand-accent-hover)] text-white px-6 py-3 rounded-full font-medium transition-colors text-center">
                Boshlash
              </a>
            </div>

            {/* Enterprise */}
            <div className="bg-white p-8 rounded-2xl border border-[#E5E5E5] flex flex-col relative">
              <div className="absolute top-0 right-6 -translate-y-1/2 bg-[#E8F5E9] text-[#2E7D32] text-xs font-bold px-3 py-1 rounded-full">
                36% tejash
              </div>
              <h3 className="text-xl font-semibold text-[var(--color-brand-primary)] mb-2">Enterprise</h3>
              <p className="text-[var(--color-brand-secondary)] mb-6">12+ filial</p>
              <div className="mb-2">
                <span className="text-[40px] font-bold text-[var(--color-brand-primary)]">$299</span>
                <span className="text-[var(--color-brand-secondary)]">/oy</span>
              </div>
              <p className="text-[14px] text-[var(--color-brand-secondary)] mb-8">~3 760 000 UZS</p>
              <a href="https://t.me/oyatillonabijonov" target="_blank" rel="noopener noreferrer" className="mt-auto w-full bg-white border border-[#E5E5E5] hover:border-[var(--color-brand-primary)] text-[var(--color-brand-primary)] px-6 py-3 rounded-full font-medium transition-colors text-center">
                Boshlash
              </a>
            </div>
          </div>
          
          <p className="text-center text-[var(--color-brand-secondary)] text-[16px]">
            Barcha tariflarda 1 oy bepul sinov davri
          </p>
        </FadeInSection>
      </div>
    </section>
  );
}
