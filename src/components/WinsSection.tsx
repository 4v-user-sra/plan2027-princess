import { useState } from 'react';
import { winsSectionData } from '../data';
import { FadeIn } from './FadeIn';
import { Award, Sparkles, ExternalLink } from 'lucide-react';

function CreativePreviewImage({ src, alt, title }: { src: string; alt: string; title: string }) {
  const [hasError, setHasError] = useState(false);

  if (!src || hasError) {
    return (
      <div className="mb-6 rounded-[10px] border border-brand-gold/20 bg-gradient-to-br from-brand-surface via-brand-black to-brand-graphite h-80 flex flex-col items-center justify-center p-6 text-center gap-2">
        <Sparkles className="w-6 h-6 text-brand-gold" />
        <span className="text-sm font-heading font-semibold text-brand-gold-light">{title}</span>
        <span className="text-xs text-brand-ivory/55">Imagem do anúncio não enviada</span>
      </div>
    );
  }

  return (
    <div className="mb-6 rounded-[10px] border border-brand-gold/20 bg-brand-black/90 p-2 h-80 flex items-center justify-center overflow-hidden">
      <img
        src={src}
        alt={alt}
        loading="lazy"
        referrerPolicy="no-referrer"
        onError={() => setHasError(true)}
        className="max-h-full max-w-full w-auto h-auto object-contain rounded-[6px]"
      />
    </div>
  );
}

export function WinsSection() {
  const { creatives, businessContext } = winsSectionData;

  return (
    <section
      id="vitorias-2026"
      className="py-24 md:py-32 px-6 md:px-14 bg-transparent text-brand-ivory border-b border-brand-gold/15"
    >
      <div className="max-w-6xl mx-auto">
        <FadeIn>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-heading font-bold text-brand-ivory mb-4 text-balance">
            {winsSectionData.title}
          </h2>
          <p className="text-base md:text-lg text-brand-ivory/75 max-w-3xl leading-relaxed mb-14">
            {winsSectionData.subtitle}
          </p>
        </FadeIn>

        {/* 3-column grid of winning creatives */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 md:gap-8 mb-10">
          {creatives.map((item, idx) => (
            <FadeIn
              key={item.id}
              delay={0.05 + idx * 0.05}
              className="bg-brand-surface/92 border border-brand-gold/25 rounded-[14px] p-7 flex flex-col justify-between"
            >
              <div>
                <div className="flex flex-wrap items-baseline justify-between gap-2 mb-4 pb-3 border-b border-brand-gold/15">
                  <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-brand-gold">
                    {item.badge}
                  </span>
                  <span className="text-xl font-heading font-bold text-brand-gold-light tabular-nums">
                    {item.visualStat}
                  </span>
                </div>

                <h3 className="text-xl sm:text-2xl font-heading font-bold text-brand-ivory mb-2">
                  {item.title}
                </h3>
                <p className="text-sm text-brand-ivory/75 leading-relaxed mb-5">
                  {item.offerTested}
                </p>

                <CreativePreviewImage src={item.imageSrc} alt={item.imageAlt} title={item.title} />
              </div>

              <div>
                <div className="grid grid-cols-1 gap-2.5 pt-4 border-t border-brand-gold/15">
                  {item.metrics.map((metric) => (
                    <div
                      key={metric.label}
                      className="flex items-baseline justify-between gap-3 text-sm"
                    >
                      <span className="text-xs text-brand-ivory/70">{metric.label}</span>
                      <span className="font-heading font-bold tabular-nums text-right text-brand-gold-light">
                        {metric.value}
                      </span>
                    </div>
                  ))}
                </div>
                {item.previewUrl && (
                  <a
                    href={item.previewUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-4 pt-3.5 border-t border-brand-gold/15 inline-flex items-center gap-2 text-xs font-semibold text-brand-gold hover:text-brand-gold-light hover:underline underline-offset-4 transition-colors"
                  >
                    <span>{item.previewLabel ?? 'Ver prévia'}</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                )}
              </div>
            </FadeIn>
          ))}
        </div>

        {/* Visual validations & 2027 priorities strip */}
        <FadeIn delay={0.18}>
          <div className="bg-brand-surface/92 border border-brand-gold/30 rounded-[16px] p-7 md:p-8">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-brand-gold mb-2">
              <Award className="w-4 h-4 text-brand-gold" />
              <span>{businessContext.eyebrow}</span>
            </div>
            <h3 className="text-xl font-heading font-bold text-brand-ivory mb-5">
              {businessContext.title}
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-5 border-t border-brand-gold/15">
              {businessContext.highlights.slice(0, 2).map((h) => (
                <div key={h.label}>
                  <div className="text-[11px] font-bold uppercase tracking-wider text-brand-gold/85 mb-1.5">
                    {h.label}
                  </div>
                  <div className="text-sm font-medium text-brand-ivory/85 leading-relaxed">
                    {h.value}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
