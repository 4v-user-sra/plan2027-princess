export function TopBar() {
  const scrollToSchedule = () => {
    document.getElementById('entregas-h1')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <header className="sticky top-0 z-30 bg-brand-black/85 backdrop-blur-md border-b border-brand-gold/15">
      <div className="max-w-6xl mx-auto px-6 md:px-14 py-3.5 flex items-center justify-between gap-8">
        <a
          href="#top"
          className="text-base sm:text-lg font-heading font-bold tracking-tight text-brand-ivory hover:text-brand-gold-light transition-colors whitespace-nowrap shrink-0"
        >
          Princess House × V4
        </a>

        <nav className="hidden md:flex items-center gap-6 text-xs font-medium text-brand-ivory/75">
          <a
            href="#performance-2026"
            className="hover:text-brand-gold-light hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
          >
            Resultados
          </a>
          <a
            href="#vitorias-2026"
            className="hover:text-brand-gold-light hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
          >
            Criativos
          </a>
          <a
            href="#volume-projeto-2026"
            className="hover:text-brand-gold-light hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
          >
            Entregas
          </a>
          <a
            href="#metas-2027"
            className="hover:text-brand-gold-light hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
          >
            Metas 2027
          </a>
          <a
            href="#cronograma-h1"
            className="hover:text-brand-gold-light hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
          >
            Campanhas
          </a>
        </nav>

        <div className="flex items-center shrink-0">
          <button
            type="button"
            onClick={scrollToSchedule}
            className="px-4 py-2 text-xs font-bold text-brand-black bg-brand-gold hover:bg-brand-gold-light rounded-[8px] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            Ver Cadência
          </button>
        </div>
      </div>
    </header>
  );
}
