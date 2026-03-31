import { FadeInSection } from './FadeInSection';

export function CTA() {
  return (
    <section className="py-[120px] px-6 bg-[var(--color-brand-dark)] text-center">
      <div className="max-w-[800px] mx-auto">
        <FadeInSection>
          <h2 className="text-[40px] md:text-[48px] font-semibold text-white tracking-tight leading-tight mb-6">
            Shahobchangizda bugun nima bo'layapti?
          </h2>
          <p className="text-[#9E9E9E] text-xl mb-12">
            NabysPetrol bilan — siz har doim bilasiz.
          </p>
          <a href="https://t.me/oyatillonabijonov" target="_blank" rel="noopener noreferrer" className="bg-[var(--color-brand-accent)] hover:bg-[var(--color-brand-accent-hover)] text-white px-10 py-4 rounded-full font-medium transition-colors text-lg cursor-pointer inline-block">
            Hozir boshlash
          </a>

        </FadeInSection>
      </div>
    </section>
  );
}
