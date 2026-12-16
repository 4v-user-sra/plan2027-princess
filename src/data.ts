
export const openingData = {
  eyebrow: "01 · Capa & Identificação do Projeto",
  titlePrefix: "Retrospectiva 2026 & Planejamento",
  titleHighlight: "1º Semestre 2027",
  subtitle: "\"A verdadeira festa de princesa: do anúncio ao dia dos sonhos\"",
  client: "Princess House Buffet & Spa Infantil",
  clientCredentials:
    "Tatuapé/SP · ~10 anos · +6.000 festas · sede própria · rede de franquias em formação",
  projectMeta: [
    {
      label: "Período da retrospectiva",
      value: "Out–Dez/2026 (Growth Class em 26/10, kickoff em 29/10, contas assumidas em 11/11; dados até 04/12)"
    },
    {
      label: "Horizonte de planejamento",
      value: "Jan–Jun/2027"
    },
    {
      label: "Decisoras",
      value: "Elaine Nascimento e Maria Conceição (sócias) · Juliana (gerente de vendas), Simoni (vendas), Carla (coordenação de festas)"
    },
    {
      label: "Squad V4",
      value: "Andreas, Emanuelle (Manu – tráfego), Giovanna (design), Felipe Stefanato, copywriter"
    }
  ]
};

export interface PerformanceBarMetric {
  label: string;
  metaValue: string;
  googleValue: string;
  metaShare: number;
}

export interface PerformanceCardMetric {
  label: string;
  value: string;
  detail: string;
  fillPercent: number;
  subLabel?: string;
}

export interface RevenuePeriodRow {
  period: string;
  parties: string;
  revenue: string;
  highlight?: boolean;
}

export const performance2026Data = {
  eyebrow: "02 · Resultados de Mídia & Faturamento Consolidado",
  title: "Indicadores de Mídia",
  subtitle:
    "Período: 12/11/2026 a 16/12/2026 (gestão V4) — R$ 4.404,74 investidos gerando 422 conversas e leads no Meta Ads e no Google Ads.",
  featuredRevenue: {
    eyebrow: "Destaque: Valor Investido · 12/11 a 16/12",
    numericValue: 4404.74,
    decimals: 2,
    prefix: "R$ ",
    suffix: "",
    unitNote:
      "422 conversas e leads iniciados no Meta Ads e no Google Ads, a um custo médio de R$ 10,44.",
    historicalContext: [
      { label: "Últimos 12 meses (até o kickoff)", value: "R$ 1.471.138,19" },
      { label: "Pico histórico (março/2026)", value: "R$ 204 mil" },
      { label: "Origem histórica", value: "60–70% por indicação" }
    ]
  },
  channelComparison: {
    title: "Meta Ads × Google Ads (12/11 a 16/12)",
    subtitle: "Total investido: R$ 4.404,74 · 128.068 impressões · 3.092 cliques · 422 conversas e leads · R$ 10,44 por conversa/lead",
    rows: [
      {
        label: "Investimento",
        metaValue: "R$ 2.813,59 (64%)",
        googleValue: "R$ 1.591,15 (36%)",
        metaShare: 64
      },
      {
        label: "Impressões",
        metaValue: "100.508 (78%)",
        googleValue: "27.560 (22%)",
        metaShare: 78
      },
      {
        label: "Cliques / CTR / CPC",
        metaValue: "1.104 (1,10% · R$ 2,55)",
        googleValue: "1.988 (7,21% · R$ 0,80)",
        metaShare: 36
      },
      {
        label: "Conversas / leads",
        metaValue: "313 (R$ 8,99 · 74%)",
        googleValue: "109 (R$ 14,60 · 26%)",
        metaShare: 74
      }
    ] as PerformanceBarMetric[],
    metaFootnote:
      "Alcance no Meta: 39.050 contas · Frequência: 2,57. Cliques do Meta = cliques no link. O Meta conta conversas iniciadas por mensagem; o Google conta as conversões registradas na conta."
  },
  cards: [
    {
      label: "Investimento",
      value: "R$ 4,4 mil",
      detail: "Investidos de 12/11 a 16/12",
      fillPercent: 64,
      subLabel: "Meta 64% · Google 36%"
    },
    {
      label: "Conversas e leads",
      value: "422",
      detail: "Meta 313 · Google 109",
      fillPercent: 74,
      subLabel: "Custo médio R$ 10,44"
    },
    {
      label: "Impressões",
      value: "128 mil",
      detail: "Meta 100,5 mil · Google 27,6 mil",
      fillPercent: 78,
      subLabel: "Alcance no Meta: 39.050 contas"
    },
    {
      label: "Espaço VIP (Meta)",
      value: "R$ 8,45",
      detail: "Por conversa iniciada",
      fillPercent: 72,
      subLabel: "Campanha com mais conversas: 82"
    }
  ] as PerformanceCardMetric[],
  validationNote:
    "A confirmar com a operação: faturamento real de novembro e dezembro por tipo de festa, festas fechadas por origem (Meta, Google, indicação) no Kanban."
};

export interface CreativeWin {
  id: string;
  badge: string;
  title: string;
  offerTested: string;
  visualStat: string;
  visualPercent: number;
  imageSrc: string;
  imageAlt: string;
  previewUrl?: string;
  previewLabel?: string;
  metrics: { label: string; value: string }[];
  footnote?: string;
}

export const winsSectionData = {
  eyebrow: "03 · Criativos Campeões & Estratégias Visuais",
  title: "Criativos Campeões & Estratégias Visuais",
  subtitle:
    "Criativos campeões – Princess House (12/11 a 16/12/2026, gestão V4). Os 3 criativos geraram 192 das 313 conversas do Meta (61%) com 48% do investimento.",
  creatives: [
    {
      id: "win-espaco-vip",
      badge: "Criativo #01 · Meta Ads",
      title: "Espaço VIP",
      offerTested: "\"A opção perfeita para eternizar memórias especiais\" — maior volume de conversas iniciadas no período.",
      visualStat: "82 conversas",
      visualPercent: 100,
      imageSrc: "/assets/aistudio/image_72bdf54a.png",
      imageAlt: "Criativo Espaço VIP — Festa VIP Princess House",
      previewUrl: "https://fb.me/adspreview/facebook/26piTQPUdasF2wb",
      previewLabel: "Ver prévia do anúncio",
      metrics: [
        { label: "Conversas iniciadas", value: "82" },
        { label: "CPL médio", value: "R$ 8,45" },
        { label: "Investimento", value: "R$ 693,23" }
      ]
    },
    {
      id: "win-black-friday",
      badge: "Criativo #02 · Meta Ads",
      title: "Black Friday",
      offerTested: "\"Feche sua festa e ganhe um passeio de limousine\" — menor CPL médio entre os criativos campeões.",
      visualStat: "71 conversas",
      visualPercent: 87,
      imageSrc: "/assets/aistudio/image_257ede8e.png",
      imageAlt: "Criativo Black Friday — Passeio de limousine Princess House",
      previewUrl: "https://fb.me/adspreview/facebook/1XwKl606pyCvcQO",
      previewLabel: "Ver prévia do anúncio",
      metrics: [
        { label: "Conversas iniciadas", value: "71" },
        { label: "CPL médio", value: "R$ 5,20" },
        { label: "Investimento", value: "R$ 369,24" }
      ]
    },
    {
      id: "win-domicilio",
      badge: "Criativo #03 · Meta Ads",
      title: "Domicílio (Festa em Domicílio)",
      offerTested: "\"Uma experiência de princesa completa, sem sair de casa\" — carrossel que mostra o que está incluso na festa.",
      visualStat: "39 conversas",
      visualPercent: 48,
      imageSrc: "/assets/aistudio/image_71a3cce3.png",
      imageAlt: "Criativo Festa em Domicílio — Leve a magia da Princess House para a sua casa",
      previewUrl: "https://fb.me/adspreview/facebook/2mTSMhlK3SmcTUP",
      previewLabel: "Ver prévia do anúncio",
      metrics: [
        { label: "Conversas iniciadas", value: "39" },
        { label: "CPL médio", value: "R$ 7,28" },
        { label: "Investimento", value: "R$ 283,83" }
      ]
    }
  ] as CreativeWin[],
  businessContext: {
    eyebrow: "Validações Visuais & Formato",
    title: "O Que Funcionou & Prioridade em 2027",
    highlights: [
      {
        label: "O que funcionou",
        value:
          "Mostrar a festa completa e a experiência (spa, banheira de espuma, passarela); narrativa do sonho; bônus de experiência; incluir os pais na segmentação."
      },
      {
        label: "Prioridade em 2027",
        value:
          "Prime em 70% das peças; vídeos dos espaços sem rosto de criança; depoimentos de mães; oferta Domicílio no Google com termos exatos."
      },
      {
        label: "A levantar/confirmar",
        value:
          "Métricas por peça dos estáticos de dezembro e bairros/cidades com menor custo por festa vendida."
      }
    ]
  }
};

export interface LearningFailureItem {
  tag: string;
  title: string;
  worked: string;
  avoid: string;
  newRule: string;
}

export const learningsSectionData = {
  eyebrow: "04 · Aprendizados",
  title: "O Que Funcionou × O Que Evitar",
  subtitle: "Diretrizes consolidadas na operação de 2026 que viram regra fixa em 2027.",
  items: [
    {
      tag: "Estrutura & Busca",
      title: "Conta saneada & termos exatos no Google",
      worked:
        "Consolidar 33 campanhas em 5 (1 por produto), incluir os pais na segmentação (ZL/ZS, ABC, Guarulhos) e usar busca exata (\"spa infantil\").",
      avoid:
        "33 campanhas pulverizadas, público 55+, segmentação rígida por idade e palavras amplas no Google (\"brinquedão\", \"doces\").",
      newRule:
        "Poucas campanhas, cada uma com um produto, raio de 35 km com pais incluídos e Google só com termos exatos."
    },
    {
      tag: "Atribuição & Atendimento",
      title: "IA Lady Princess, API Oficial & Kanban",
      worked: "Umbler + IA Lady Princess fazendo triagem; API oficial da Meta; Kanban de 6 etapas.",
      avoid: "Atendimento manual (perda de até 50% no 1º contato); venda sem origem registrada.",
      newRule: "Toda conversa no Kanban com tag de origem; Juliana fecha o que a IA qualifica."
    },
    {
      tag: "Oferta & Comercial",
      title: "Bônus de experiência × guerra de preço",
      worked: "Bônus de experiência (Limousine na Black Friday) em vez de desconto; Festa Prime acima de R$ 4.300.",
      avoid: "Guerra de preço (festas de R$ 900–1.000) e descontos horizontais que reduzem margem.",
      newRule: "Nada de desconto: sempre bônus de experiência, com Festa Prime em 70% das peças."
    }
  ] as LearningFailureItem[]
};

export interface TimelinePhaseItem {
  label: string;
  value: string;
  detail: string;
}

export interface DeliveryDetailGroup {
  title: string;
  subtitle: string;
  items: { date: string; description: string }[];
}

export const projectTimeline2026Data = {
  eyebrow: "05 · Volume de Entregas & Rituais do Projeto",
  title: "Volume de Entregas & Rituais 2026",
  subtitle:
    "Reestruturação completa da operação de mídia, criativos, landing page, atendimento com IA e CRM entre outubro e dezembro.",
  phases: [
    {
      label: "Reuniões",
      value: "9 encontros",
      detail: "6 operacionais + 3 iniciais (comercial e Growth Class), todos online. Próximo: 16/12 às 14h (virada de ano)."
    },
    {
      label: "Criativos & Roteiros",
      value: "10+ peças + 3 roteiros",
      detail: "6 estáticos + Stories (24/11), 4 extras Black Friday (27/11), novos estáticos Prime de dez + 3 roteiros."
    },
    {
      label: "Nova Landing Page",
      value: "8 dobras no ar",
      detail: "Copys e estrutura Google aprovadas em 13/11; nova LP publicada no domínio próprio em 04/12."
    }
  ] as TimelinePhaseItem[],
  detailGroups: [
    {
      title: "Rituais & Reuniões (9 encontros)",
      subtitle: "Todos online · próximo encontro em 16/12 às 14h",
      items: [
        { date: "Antes de 26/10", description: "3 reuniões iniciais (comercial e Growth Class)" },
        { date: "29/10", description: "Kickoff oficial do projeto" },
        { date: "10/11", description: "Planejamento estratégico de 90 dias + auditoria de campanhas" },
        { date: "24/11", description: "Revisão da IA e diagnóstico comercial" },
        { date: "02/12", description: "Treinamento técnico na Umbler" },
        { date: "04/12", description: "Vinculação do número na API oficial da Meta + Check-in mensal" }
      ]
    },
    {
      title: "Criativos, Copys & Roteiros",
      subtitle: "Produção orientada à Festa Prime e conversão",
      items: [
        { date: "13/11", description: "Copys da LP com 8 dobras + estrutura do Google Ads aprovadas" },
        {
          date: "17/11",
          description: "3 roteiros de captação: Magia da Festa Prime, Prime + Limousine e Festa de Princesa / Prova Social"
        },
        { date: "24–27/11", description: "6 estáticos + variações de Story aprovados em 27/11" },
        { date: "27/11", description: "4 peças extras de Black Friday (2 Feeds + 2 Stories)" },
        { date: "Dezembro", description: "Novos estáticos de dezembro focados na Festa Prime" }
      ]
    },
    {
      title: "Estrutura & Tecnologia",
      subtitle: "Saneamento, automação e rastreio completo",
      items: [
        { date: "10/11", description: "Auditoria: 33 campanhas pulverizadas → 5 (4 Meta + 1 Google)" },
        { date: "13/11", description: "Estrutura Google Ads aprovada (Pesquisa Spa Infantil no ar em 30/11–04/12)" },
        { date: "18/11", description: "Migração para a Umbler Talk" },
        { date: "24/11", description: "Revisão da IA Lady Princess" },
        { date: "02/12", description: "Regra de inatividade de 3h implementada" },
        { date: "04/12", description: "API oficial da Meta (Coexistência) vinculada + Nova LP publicada no domínio próprio" },
        { date: "04–07/12", description: "Kanban de 6 etapas (implantação com a Juliana em 07/12)" }
      ]
    }
  ] as DeliveryDetailGroup[],
  pendingNote: "Pendência de envio: templates oficiais da Meta (saudação, pré-qualificação e follow-up)."
};

export interface MediaScaleStage {
  stage: string;
  budget: string;
  leadsRange: string;
  targetCost: string;
  qualification: string;
  barPercent: number;
}

export interface BusinessGoalPhase {
  phase: string;
  period: string;
  target: string;
  detail: string;
  progressPercent: number;
}

export interface NewIdeaItem {
  id: string;
  title: string;
  impact: string;
  detail: string;
}

export const goals2027Data = {
  eyebrow: "06 · Visão, Metas de Crescimento & Escala de Mídia",
  title: "Visão 2027, Metas & Escala de Mídia",
  subtitle:
    "Proposta da V4 para validar com Elaine e Conceição: consolidação a R$ 150 mil/mês no início do ano e escala qualificada até R$ 200 mil/mês.",
  businessPhases: [
    {
      phase: "Meta de Faturamento",
      period: "1º Semestre 2027 · mai–jun/27 em diante",
      target: "R$ 180 mil a R$ 200 mil/mês",
      detail: "80+ festas/mês com operação e franquias em tração · mai–jun/27 em diante",
      progressPercent: 100
    }
  ] as BusinessGoalPhase[],
  partyMixProposal: {
    title: "Desdobramento proposto para 60 festas/mês",
    mix: [
      { label: "Festa Prime", count: "35 festas", share: 58 },
      { label: "Festa em Domicílio", count: "10 festas", share: 17 },
      { label: "Espaço VIP", count: "10 festas", share: 17 },
      { label: "Festa Studio", count: "5 festas", share: 8 }
    ]
  },
  mediaScale: {
    eyebrow: "Escala de Mídia",
    title: "Evolução de Verba, Conversas & Custo-Alvo",
    subtitle:
      "Critério de qualificação: mãe ou pai com data definida, nº de crianças e orçamento compatível com Prime/Domicílio (triado pela IA → Juliana). Critério de escala: +R$ 1 mil/mês enquanto custo/festa < R$ 150 e houver vagas.",
    stages: [
      {
        stage: "Histórico · Q4/2026",
        budget: "~R$ 2.700/mês",
        leadsRange: "~600 conversas/mês",
        targetCost: "R$ 6,40 (Prime) · R$ 8,88 (média)",
        qualification: "Foco: sanear a conta, LP, IA e API oficial",
        barPercent: 45
      },
      {
        stage: "Q1 · Consolidação (jan–mar/27)",
        budget: "R$ 3.000–4.500/mês",
        leadsRange: "450–650 conversas/mês",
        targetCost: "≤ R$ 8/conversa · ≤ R$ 150/festa vendida",
        qualification: "Foco: Garanta Março (pico histórico) e Festa Prime",
        barPercent: 75
      },
      {
        stage: "Q2 · Escala qualificada (abr–jun/27)",
        budget: "R$ 4.500–6.000/mês",
        leadsRange: "600–850 conversas/mês",
        targetCost: "≤ R$ 9/conversa · ≤ R$ 150/festa",
        qualification: "Foco: Dia das Mães, férias de julho e franquias",
        barPercent: 100
      }
    ] as MediaScaleStage[]
  },
  newIdeasSection: {
    eyebrow: "Novas Alavancas de Crescimento",
    title: "4 Alavancas para Acelerar 2027",
    subtitle: "Frentes táticas que combinam pré-venda de picos, novos formatos, indicação e expansão.",
    ideas: [
      {
        id: "garanta-marco",
        title: "\"Garanta Março\"",
        impact: "Pré-venda do pico histórico",
        detail: "Antecipação de contratos para março (pico histórico de R$ 204 mil) com bônus de experiência."
      },
      {
        id: "depoimentos-video",
        title: "Depoimentos em vídeo de mães",
        impact: "Prova Social Emocional",
        detail: "Relatos reais de mães após a festa para elevar conversão de pacotes Prime acima de R$ 4.300."
      },
      {
        id: "indicacao-brinde",
        title: "Indicação com brinde de experiência",
        impact: "60–70% das vendas vêm de indicação",
        detail: "Estruturar recompensa de experiência para mães que indicam novas aniversariantes."
      },
      {
        id: "franquias",
        title: "Franquias Princess House",
        impact: "A partir de fev/mar · Feira Sebrae out",
        detail: "Captação de investidores com a história das sócias e +6.000 festas realizadas rumo à feira do Sebrae."
      }
    ] as NewIdeaItem[]
  },
  validationNote:
    "Falta confirmar: capacidade real por fim de semana, bônus disponíveis (limousine, oficinas), plano de franquias (Aquira) e meta anual em reais."
};

export interface CampaignDetailField {
  label: string;
  value: string;
  highlight?: boolean;
}

export interface CampaignCardItem {
  title: string;
  period: string;
  focusTag: string;
  fields: CampaignDetailField[];
}

export interface MonthQuadrantPlan {
  index: string;
  month: string;
  quarterLabel: string;
  focusTitle: string;
  campaigns: CampaignCardItem[];
}

export const q1CampaignsSchedule: MonthQuadrantPlan[] = [
  {
    index: "01",
    month: "Janeiro",
    quarterLabel: "Q1 · 2027",
    focusTitle: "Férias e base",
    campaigns: [
      {
        title: "A Festa dos Sonhos dela (Prime)",
        period: "contínua",
        focusTag: "Férias e base",
        fields: [
          { label: "Oferta / produto", value: "Festa Prime acima de R$ 4.300" },
          { label: "Canal", value: "Meta mensagens + Google \"spa infantil\"; ZL/ZS, ABC, Guarulhos" },
          { label: "Criativo / ângulo", value: "Jornada da aniversariante" },
          { label: "Verba", value: "R$ 1.500/mês" }
        ]
      },
      {
        title: "Reativação da base",
        period: "jan",
        focusTag: "Férias e base",
        fields: [
          { label: "Oferta / produto", value: "Orçamentos não fechados de 2025–26" },
          { label: "Canal", value: "Templates Meta/Umbler" },
          { label: "Criativo / ângulo", value: "Mensagem personalizada" },
          { label: "Verba", value: "Orgânico" }
        ]
      }
    ]
  },
  {
    index: "02",
    month: "Fevereiro",
    quarterLabel: "Q1 · 2027",
    focusTitle: "Pré-venda do pico",
    campaigns: [
      {
        title: "Franquias Princess House",
        period: "fev–jun",
        focusTag: "Expansão de rede",
        fields: [
          { label: "Oferta / produto", value: "Leads de investidores" },
          { label: "Canal", value: "Meta + Google + LP de franquia" },
          { label: "Criativo / ângulo", value: "História das sócias, +6.000 festas" },
          { label: "Verba", value: "R$ 800/mês" }
        ]
      }
    ]
  },
  {
    index: "03",
    month: "Março",
    quarterLabel: "Q1 · 2027",
    focusTitle: "Pico histórico",
    campaigns: [
      {
        title: "Páscoa Encantada",
        period: "15–28/03",
        focusTag: "Pico histórico",
        fields: [
          { label: "Oferta / produto", value: "Festas temáticas + agenda de abril" },
          { label: "Canal", value: "Meta" },
          { label: "Criativo / ângulo", value: "Princesa com coelho" },
          { label: "Verba", value: "R$ 400" }
        ]
      }
    ]
  },
  {
    index: "04",
    month: "Abril–Maio",
    quarterLabel: "Q2 · 2027",
    focusTitle: "Dia das Mães",
    campaigns: [
      {
        title: "Dia das Mães: Mãe e Filha",
        period: "20/04–09/05",
        focusTag: "Dia das Mães",
        fields: [
          { label: "Oferta / produto", value: "Experiência mãe + filha / voucher presente" },
          { label: "Canal", value: "Meta" },
          { label: "Criativo / ângulo", value: "Voucher de presente" },
          { label: "Verba", value: "R$ 800" }
        ]
      }
    ]
  },
  {
    index: "05",
    month: "Junho",
    quarterLabel: "Q2 · 2027",
    focusTitle: "Férias de julho",
    campaigns: [
      {
        title: "Pré-venda Férias de Julho",
        period: "01–30/06",
        focusTag: "Férias de julho",
        fields: [
          { label: "Oferta / produto", value: "Spa nas férias (segunda a quinta)" },
          { label: "Canal", value: "Meta + base" },
          { label: "Criativo / ângulo", value: "Agenda de julho" },
          { label: "Verba", value: "R$ 600" }
        ]
      }
    ]
  }
];

export const scheduleValidationNote =
  "A alinhar antes da ativação: preços e bônus de cada ação, capacidade operacional nas férias, material de franquia e política de imagem de crianças.";

export const premisesAndRisksData = {
  eyebrow: "08 · Premissas & Responsabilidades",
  title: "Compromissos Princess House & V4",
  subtitle: "Acordos operacionais para proteger atribuição, velocidade de atendimento e margem durante a escala.",
  clientSide: {
    title: "Compromissos da Princess House",
    points: [
      "Juliana registrar 100% das conversas e festas no Kanban com origem.",
      "Responder rápido depois da triagem da IA (régua de 3h).",
      "Definir bônus de experiência e preços de cada campanha."
    ]
  },
  agencySide: {
    title: "Compromissos da V4",
    points: [
      "Criativos sempre focados na festa completa e na Festa Prime.",
      "Controle de custo por conversa e por festa vendida; frequência controlada na escala.",
      "LP e Google com termos exatos, otimizados toda semana.",
      "Relatório semanal e check-in mensal."
    ]
  },
  mainRisks: [
    "Perda de origem das vendas no Kanban",
    "Capacidade da agenda nos fins de semana",
    "Autorização de imagem infantil",
    "Instabilidade da API oficial / Umbler"
  ]
};

export interface DeliveryRowItem {
  month: string;
  what: string;
  who: string;
  when: string;
}

export const deliveriesTableData = {
  eyebrow: "09 · Rotina de Execução / Cadência",
  title: "Cadência de Execução (Jan–Jun/2027)",
  subtitle: "Marcos, entregáveis e responsáveis para manter o ritmo entre vendas, produção e tráfego.",
  rows: [
    {
      month: "Janeiro",
      what: "Kanban rodando com etapas e origem; templates aprovados",
      who: "Juliana + Andreas",
      when: "Contínuo"
    },
    {
      month: "Janeiro",
      what: "Vídeos novos dos espaços (sem rostos infantis)",
      who: "Elaine / Conceição",
      when: "até 15/01"
    },
    {
      month: "Janeiro",
      what: "Prime, Férias, Domicílio e Reativação no ar",
      who: "Manu + Giovanna",
      when: "05/01"
    },
    {
      month: "Janeiro",
      what: "Ativação da campanha Garanta Março",
      who: "V4",
      when: "a partir de 15/01"
    },
    {
      month: "Fevereiro",
      what: "Fase 2: escala de verba; LP de franquias",
      who: "V4 + sócias",
      when: "fev"
    },
    {
      month: "Março",
      what: "Pico de festas; Mãe e Filha; Páscoa; fechamento do Q1",
      who: "Todos",
      when: "31/03"
    },
    {
      month: "Abril–Maio",
      what: "Dia das Mães; leitura do custo por festa",
      who: "V4 + Juliana",
      when: "20/04–09/05"
    },
    {
      month: "Junho",
      what: "Pré-venda de julho; Fase 3; fechamento do semestre",
      who: "Todos",
      when: "30/06"
    },
    {
      month: "Contínuo",
      what: "Check-in mensal · relatório semanal · revisão da IA · auditoria do Kanban",
      who: "Andreas, Manu, Juliana, Elaine",
      when: "semanal / mensal"
    }
  ] as DeliveryRowItem[]
};

export const closingData = {
  eyebrow: "10 · Encerramento & Mensagem de Visão",
  headline: "Em 2026 abrimos a estrada digital; em 2027 transformaremos atenção em fechamentos, mês a mês.",
  subheadline:
    "Mais de 6.000 festas já provaram que a Princess House realiza sonhos. Em 2027, vamos fazer cada mãe da Zona Leste saber disso.",
  semesterGoalLabel: "Grande meta do semestre",
  semesterGoalValue:
    "R$ 150 mil/mês e 60 festas já no início do ano, rumo a R$ 200 mil/mês e 80+ festas até junho/2027",
  subtext: "Princess House Buffet & Spa Infantil × V4 Company · Retrospectiva 2026 & Planejamento H1 2027"
};
