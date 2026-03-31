/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { Problem } from './components/Problem';
import { Solution } from './components/Solution';
import { CashierGuard } from './components/CashierGuard';
import { Stats } from './components/Stats';
import { Pricing } from './components/Pricing';
import { CTA } from './components/CTA';
import { Footer } from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen bg-[var(--color-brand-bg)] selection:bg-[var(--color-brand-accent)] selection:text-white">
      <Navbar />
      <main>
        <Hero />
        <Problem />
        <Solution />
        <CashierGuard />
        <Stats />
        <Pricing />
        <CTA />
      </main>
      <Footer />
    </div>
  );
}
