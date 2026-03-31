import { FadeInSection } from './FadeInSection';

export function Stats() {
  return (
    <section className="py-[120px] px-6 bg-white border-b border-[#E5E5E5]">
      <div className="max-w-[1200px] mx-auto">
        <FadeInSection>
          <h2 className="text-[40px] md:text-[48px] font-semibold text-[var(--color-brand-primary)] tracking-tight leading-tight text-center mb-16">
            Raqamlar o'zi gapiradi
          </h2>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div className="flex flex-col">
              <span className="text-[48px] md:text-[56px] font-bold text-[var(--color-brand-accent)] leading-none mb-2">4 000+</span>
              <span className="text-[16px] text-[var(--color-brand-secondary)]">AZS O'zbekistonda</span>
            </div>
            <div className="flex flex-col">
              <span className="text-[48px] md:text-[56px] font-bold text-[var(--color-brand-accent)] leading-none mb-2">90%</span>
              <span className="text-[16px] text-[var(--color-brand-secondary)]">raqamli tizimga ega emas</span>
            </div>
            <div className="flex flex-col">
              <span className="text-[48px] md:text-[56px] font-bold text-[var(--color-brand-accent)] leading-none mb-2">$39</span>
              <span className="text-[16px] text-[var(--color-brand-secondary)]">oylik narx</span>
            </div>
            <div className="flex flex-col">
              <span className="text-[48px] md:text-[56px] font-bold text-[var(--color-brand-accent)] leading-none mb-2">2-4x</span>
              <span className="text-[16px] text-[var(--color-brand-secondary)]">ROI birinchi yilda</span>
            </div>
          </div>
        </FadeInSection>
      </div>
    </section>
  );
}
