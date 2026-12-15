import { goals2027Data } from '../data';
import { FadeIn } from './FadeIn';
import { AnimatedCounter } from './AnimatedCounter';
import { Target, BarChart3, Lightbulb, CalendarCheck, Heart, Video, School, Gift, Store } from 'lucide-react';
import { motion } from 'motion/react';

const ideaIcons = {
  'garanta-marco': CalendarCheck,
  'mae-filha': Heart,
  'depoimentos-video': Video,
  'escolas-particulares': School,
  'indicacao-brinde': Gift,
  franquias: Store
};

export function Objectives() {
  const { businessPhases, mediaScale, newIdeasSection } =
    goals2027Data;

  return (
    <section
      id="metas-2027"
      className="py-24 md:py-32 px-6 md:px-14 bg-brand-surface/35 text-brand-ivory border-b border-brand-gold/15"
    >
      <div className="max-w-6xl mx-auto">
        <FadeIn>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-heading font-bold text-brand-ivory mb-4 text-balance">
            {goals2027Data.title}
          </h2>
          <p className="text-base md:text-lg text-brand-ivory/75 max-w-3xl leading-relaxed mb-12">
            {goals2027Data.subtitle}
          </p>
        </FadeIn>

        {/* 1. Business Goals: Revenue Target directly in outer quadrant */}
        <FadeIn delay={0.05} className="mb-8">
          <div className="bg-brand-black/92 border border-brand-gold/40 rounded-[16px] p-7 md:p-9">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-brand-gold mb-4">
              <Target className="w-4 h-4 text-brand-gold" />
              <span>Metas de Negócio · 1º Semestre 2027</span>
            </div>

            <div className="text-4xl sm:text-5xl md:text-6xl font-heading font-bold text-brand-gold-light tracking-tight tabular-nums leading-tight mb-3">
              <AnimatedCounter value={180} prefix="R$ " suffix=" mil" />
              <span className="text-brand-gold font-semibold mx-2 sm:mx-3">a</span>
              <AnimatedCounter value={200} prefix="R$ " suffix=" mil/mês" />
            </div>

            {businessPhases[0]?.detail && (
              <p className="text-sm sm:text-base text-brand-ivory/80 leading-relaxed max-w-3xl">
                {businessPhases[0].detail}
              </p>
            )}
          </div>
        </FadeIn>

        {/* 2. Media Scale & Lead Qualification Projection */}
        <div className="mb-8">
          <FadeIn
            delay={0.1}
            className="bg-brand-black/92 border border-brand-gold/30 rounded-[16px] p-7 md:p-8"
          >
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-brand-gold mb-2">
              <BarChart3 className="w-4 h-4 text-brand-gold" />
              <span>{mediaScale.eyebrow}</span>
            </div>
            <h3 className="text-xl font-heading font-bold text-brand-ivory mb-6">
              {mediaScale.title}
            </h3>

            <div className="space-y-5">
              {mediaScale.stages.map((item) => (
                <div key={item.stage} className="pt-4 border-t border-brand-gold/15 first:pt-0 first:border-t-0">
                  <div className="flex flex-wrap items-baseline justify-between gap-2 mb-1.5 tabular-nums">
                    <span className="text-sm font-bold text-brand-ivory">{item.stage}</span>
                    <div className="flex flex-wrap items-center gap-2 text-xs">
                      <span className="text-brand-gold font-semibold">{item.budget}</span>
                      <span aria-hidden="true" className="text-brand-ivory/35">·</span>
                      <span className="text-brand-gold-light font-bold">{item.leadsRange}</span>
                      <span aria-hidden="true" className="text-brand-ivory/35">·</span>
                      <span className="text-brand-ivory/80">{item.targetCost}</span>
                    </div>
                  </div>
                  <div className="h-2.5 w-full rounded-[4px] bg-brand-surface overflow-hidden mb-1.5">
                    <motion.div
                      initial={{ scaleX: 0 }}
                      whileInView={{ scaleX: 1 }}
                      viewport={{ once: true, margin: '-40px' }}
                      transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
                      style={{ width: `${item.barPercent}%`, transformOrigin: 'left' }}
                      className="h-full bg-gradient-to-r from-brand-gold to-brand-gold-light rounded-[4px]"
                    />
                  </div>
                  <p className="text-xs text-brand-ivory/70">{item.qualification}</p>
                </div>
              ))}
            </div>
          </FadeIn>
        </div>

        {/* 3. Growth Levers for 2027 */}
        <FadeIn delay={0.16}>
          <div className="bg-brand-black/92 border border-brand-gold/35 rounded-[16px] p-8 md:p-10">
            <div className="pb-6 mb-8 border-b border-brand-gold/20">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-brand-gold mb-2">
                <Lightbulb className="w-4 h-4 text-brand-gold-light" />
                <span>{newIdeasSection.eyebrow}</span>
              </div>
              <h3 className="text-2xl sm:text-3xl font-heading font-bold text-brand-ivory">
                {newIdeasSection.title}
              </h3>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-8">
              {newIdeasSection.ideas.map((idea) => {
                const Icon = ideaIcons[idea.id as keyof typeof ideaIcons] ?? Lightbulb;
                return (
                  <div key={idea.id} className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-[10px] bg-brand-surface border border-brand-gold/25 flex items-center justify-center shrink-0 mt-0.5">
                      <Icon className="w-5 h-5 text-brand-gold-light" />
                    </div>
                    <div>
                      <div className="text-[11px] font-bold uppercase tracking-wider text-brand-gold mb-1">
                        {idea.impact}
                      </div>
                      <h4 className="text-lg font-heading font-bold text-brand-ivory mb-1.5">
                        {idea.title}
                      </h4>
                      <p className="text-sm text-brand-ivory/80 leading-relaxed">
                        {idea.detail}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
