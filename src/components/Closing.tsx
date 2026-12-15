import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { closingData } from '../data';
import { FadeIn } from './FadeIn';
import { ArrowUp } from 'lucide-react';

export function Closing() {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end end'],
  });
  const shapeY = useTransform(scrollYProgress, [0, 1], [40, -20]);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer
      ref={sectionRef}
      className="py-24 md:py-32 px-6 md:px-14 bg-brand-surface/35 text-brand-ivory relative overflow-hidden"
    >
      <motion.div
        style={{ y: shapeY }}
        aria-hidden="true"
        className="absolute -bottom-24 -right-24 w-[380px] h-[380px] bg-brand-gold/10 rounded-tl-[160px] border-t border-l border-brand-gold/20 pointer-events-none"
      />
      <div
        aria-hidden="true"
        className="absolute -top-24 -left-24 w-[280px] h-[280px] bg-brand-gold/10 rounded-br-[140px] border-b border-r border-brand-gold/20 pointer-events-none"
      />

      <div className="max-w-4xl mx-auto text-center relative z-10">
        <FadeIn>
          <h2 className="text-3xl sm:text-5xl md:text-6xl font-heading font-bold text-brand-gold-light mb-10 leading-[1.08] text-balance">
            {closingData.headline}
          </h2>

          <button
            type="button"
            onClick={scrollToTop}
            className="inline-flex items-center gap-2.5 bg-brand-gold hover:bg-brand-gold-light text-brand-black font-bold px-7 py-4 rounded-[10px] text-sm uppercase tracking-wider transition-colors cursor-pointer"
          >
            <ArrowUp className="w-4 h-4" />
            Voltar ao Início
          </button>
        </FadeIn>
      </div>
    </footer>
  );
}
