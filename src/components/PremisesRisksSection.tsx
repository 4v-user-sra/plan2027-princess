import { premisesAndRisksData } from '../data';
import { FadeIn } from './FadeIn';
import { ShieldAlert, AlertTriangle } from 'lucide-react';

export function PremisesRisksSection() {
  const { clientSide, agencySide, mainRisks } = premisesAndRisksData;

  return (
    <section
      id="premissas-riscos"
      className="py-24 md:py-32 px-6 md:px-14 bg-brand-surface/35 text-brand-ivory border-b border-brand-gold/15"
    >
      <div className="max-w-6xl mx-auto">
        <FadeIn>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-heading font-bold text-brand-ivory mb-4 text-balance">
            {premisesAndRisksData.title}
          </h2>
          <p className="text-base md:text-lg text-brand-ivory/75 max-w-3xl leading-relaxed mb-12">
            {premisesAndRisksData.subtitle}
          </p>
        </FadeIn>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8 mb-8">
          <FadeIn
            delay={0.06}
            className="bg-brand-black/92 border border-brand-gold/30 rounded-[14px] p-7 md:p-8"
          >
            <h3 className="text-2xl font-heading font-bold text-brand-ivory mb-5">
              {clientSide.title}
            </h3>
            <ul className="space-y-3.5 text-sm md:text-[15px] text-brand-ivory/85 leading-relaxed">
              {clientSide.points.map((point) => (
                <li key={point} className="flex gap-2.5">
                  <span className="text-brand-gold font-bold">·</span>
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </FadeIn>

          <FadeIn
            delay={0.12}
            className="bg-brand-black/92 border border-brand-gold/30 rounded-[14px] p-7 md:p-8"
          >
            <h3 className="text-2xl font-heading font-bold text-brand-ivory mb-5">
              {agencySide.title}
            </h3>
            <ul className="space-y-3.5 text-sm md:text-[15px] text-brand-ivory/85 leading-relaxed">
              {agencySide.points.map((point) => (
                <li key={point} className="flex gap-2.5">
                  <span className="text-brand-gold font-bold">·</span>
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </FadeIn>
        </div>

        <FadeIn delay={0.16}>
          <div className="bg-brand-black/92 border border-brand-gold/25 rounded-[14px] p-6 md:p-7">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-brand-gold mb-4">
              <AlertTriangle className="w-4 h-4 text-brand-gold" />
              <span>Riscos Principais Monitorados</span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 text-xs sm:text-sm text-brand-ivory/85">
              {mainRisks.map((risk, idx) => (
                <div key={risk} className="pt-3 border-t border-brand-gold/15">
                  <span className="font-mono text-[11px] font-bold text-brand-gold block mb-1">
                    0{idx + 1}
                  </span>
                  <span className="leading-snug">{risk}</span>
                </div>
              ))}
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
