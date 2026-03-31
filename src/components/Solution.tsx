import { Activity, ShieldCheck, Bell, Building2, LineChart, Smartphone } from 'lucide-react';
import { FadeInSection } from './FadeInSection';

export function Solution() {
  const features = [
    {
      icon: <Activity size={24} />,
      title: "Real vaqt monitoring",
      desc: "Har bir tranzaksiya soniyalar ichida qayd bo'ladi"
    },
    {
      icon: <ShieldCheck size={24} />,
      title: "Cashier Guard",
      desc: "AI-asosli 3 darajali anomaliya aniqlash"
    },
    {
      icon: <Bell size={24} />,
      title: "Telegram ogohlantirish",
      desc: "30 daqiqa sukut — egaga xabar keladi"
    },
    {
      icon: <Building2 size={24} />,
      title: "Ko'p filial",
      desc: "Barcha shahobchalar yagona panelda"
    },
    {
      icon: <LineChart size={24} />,
      title: "Moliyaviy dashboard",
      desc: "Grafik, trend, eng band soatlar"
    },
    {
      icon: <Smartphone size={24} />,
      title: "Mobil PWA",
      desc: "Smartfon yoki planshet yetarli"
    }
  ];

  return (
    <section id="imkoniyatlar" className="py-[120px] px-6 bg-white">
      <div className="max-w-[1200px] mx-auto">
        <FadeInSection>
          <div className="text-center mb-16">
            <span className="text-[var(--color-brand-accent)] text-[14px] font-medium uppercase tracking-[0.05em] block mb-4">
              YECHIM
            </span>
            <h2 className="text-[40px] md:text-[48px] font-semibold text-[var(--color-brand-primary)] tracking-tight leading-tight">
              Hamma narsa bitta ekranda
            </h2>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-16">
            {features.map((feature, idx) => (
              <div key={idx} className="flex flex-col items-start">
                <div className="text-[var(--color-brand-accent)] mb-4">
                  {feature.icon}
                </div>
                <h3 className="text-[18px] font-bold text-[var(--color-brand-primary)] mb-2">
                  {feature.title}
                </h3>
                <p className="text-[16px] text-[var(--color-brand-secondary)] leading-[1.6]">
                  {feature.desc}
                </p>
              </div>
            ))}
          </div>
        </FadeInSection>
      </div>
    </section>
  );
}
