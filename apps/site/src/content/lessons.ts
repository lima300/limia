// The lessons, in both languages. The accessibility track is the one being
// written: its lessons link once they exist and read "coming soon" until then.
// The other tracks are planned; the full plan, lesson by lesson, is in
// docs/15-learning-plan.md. Keep the two in step.

import type { Locale } from "./site";

export interface LessonSummary {
  number: number;
  title: string;
  summary: string;
  minutes?: number;
  /** null until the lesson exists. */
  href: string | null;
}

export interface TrackSummary {
  title: string;
  /** Every track opens with a question. */
  question: string;
  /** What you build by the end. */
  builds: string;
  lessons: number;
}

export const lessons: Record<Locale, LessonSummary[]> = {
  en: [
    {
      number: 1,
      title: "Visible focus: why it matters and how to do it well",
      summary: "The keyboard user's cursor, and the three rules that keep it visible on any background.",
      minutes: 12,
      href: "/learn/visible-focus/",
    },
    {
      number: 2,
      title: "Semantics before ARIA",
      summary: "Native elements do most of the work. When ARIA helps, and when it gets in the way.",
      minutes: 12,
      href: "/learn/semantics-before-aria/",
    },
    {
      number: 3,
      title: "Contrast and color",
      summary: "Reading the numbers, and designing so color is never the only signal.",
      minutes: 11,
      href: "/learn/contrast-and-color/",
    },
    {
      number: 4,
      title: "Keyboard patterns",
      summary: "Tab between widgets, arrows inside them, Escape to leave, and where focus goes next.",
      href: null,
    },
    {
      number: 5,
      title: "Forms that explain themselves",
      summary: "Labels, hints and errors that a person can read, and a screen reader can announce.",
      href: null,
    },
    {
      number: 6,
      title: "Names and announcements",
      summary: "How an element gets its accessible name, and how to say that something changed.",
      href: null,
    },
    {
      number: 7,
      title: "Motion, zoom and reflow",
      summary: "Interfaces that hold up at 400% zoom, with large text, and for people who get sick from motion.",
      href: null,
    },
    {
      number: 8,
      title: "Testing accessibility",
      summary: "What automated checks catch, what only a person finds, and an audit of a real page.",
      href: null,
    },
  ],
  pt: [
    {
      number: 1,
      title: "Foco visível: por que importa e como fazer bem",
      summary: "O cursor de quem usa teclado, e as três regras que o mantêm visível em qualquer fundo.",
      minutes: 12,
      href: "/pt/learn/visible-focus/",
    },
    {
      number: 2,
      title: "Semântica antes de ARIA",
      summary: "Elementos nativos fazem a maior parte do trabalho. Quando ARIA ajuda, e quando atrapalha.",
      minutes: 12,
      href: "/pt/learn/semantics-before-aria/",
    },
    {
      number: 3,
      title: "Contraste e cor",
      summary: "Como ler os números, e projetar para que a cor nunca seja o único sinal.",
      minutes: 11,
      href: "/pt/learn/contrast-and-color/",
    },
    {
      number: 4,
      title: "Padrões de teclado",
      summary: "Tab entre componentes, setas dentro deles, Esc para sair, e para onde o foco vai depois.",
      href: null,
    },
    {
      number: 5,
      title: "Formulários que se explicam",
      summary: "Rótulos, dicas e erros que uma pessoa consegue ler e um leitor de tela consegue anunciar.",
      href: null,
    },
    {
      number: 6,
      title: "Nomes e anúncios",
      summary: "Como um elemento ganha seu nome acessível, e como avisar que algo mudou.",
      href: null,
    },
    {
      number: 7,
      title: "Movimento, zoom e reflow",
      summary: "Interfaces que aguentam zoom de 400%, texto grande, e quem passa mal com movimento.",
      href: null,
    },
    {
      number: 8,
      title: "Testando acessibilidade",
      summary: "O que os testes automáticos pegam, o que só uma pessoa encontra, e a auditoria de uma página real.",
      href: null,
    },
  ],
};

export const TRACK_LENGTH = lessons.en.length;

/** The planned tracks after accessibility, in the suggested order. */
export const tracks: Record<Locale, TrackSummary[]> = {
  en: [
    { title: "HTML and the browser", question: "What happens between a URL and a pixel?", builds: "A fast article page that works before any JavaScript loads.", lessons: 6 },
    { title: "Modern CSS", question: "How do you style something when you can't know its size?", builds: "A responsive, themeable layout with tokens, Grid and container queries.", lessons: 8 },
    { title: "JavaScript and TypeScript", question: "What does the browser do while your code waits?", builds: "A typed search field that fetches results, cancels stale requests and announces them.", lessons: 8 },
    { title: "React", question: "Where should this piece of state live?", builds: "A filterable lesson catalog with LIMIA components, rendered on the server.", lessons: 8 },
    { title: "Design systems", question: "How do a hundred screens end up feeling like one?", builds: "A small design system: tokens, three components, docs and a release.", lessons: 8 },
    { title: "Testing and quality", question: "How do you know it still works tomorrow?", builds: "A CI pipeline that tests a component in a real browser.", lessons: 6 },
    { title: "Performance", question: "Why does this page feel slow?", builds: "A slow page, measured and fixed, with the numbers before and after.", lessons: 6 },
    { title: "Data and state", question: "What does someone see while the data is on its way?", builds: "A dashboard with loading, empty, error and optimistic states.", lessons: 6 },
    { title: "Tooling and delivery", question: "What happens when you run the build?", builds: "A package in a monorepo, from the first commit to npm.", lessons: 6 },
    { title: "Internationalization", question: "Does your interface speak more than one language?", builds: "A page in two languages, with dates, plurals and a right-to-left layout.", lessons: 4 },
    { title: "Security and privacy", question: "What can a stranger do with your page?", builds: "A sign-up form with safe rendering, a Content Security Policy and no needless data.", lessons: 5 },
    { title: "AI in the interface", question: "How do you ship an interface you didn't write?", builds: "A feature that generates screens from a design system, with evals.", lessons: 6 },
  ],
  pt: [
    { title: "HTML e o navegador", question: "O que acontece entre uma URL e um pixel?", builds: "Uma página de artigo rápida, que funciona antes de qualquer JavaScript carregar.", lessons: 6 },
    { title: "CSS moderno", question: "Como estilizar algo quando você não sabe o tamanho que vai ter?", builds: "Um layout responsivo e com temas, usando tokens, Grid e container queries.", lessons: 8 },
    { title: "JavaScript e TypeScript", question: "O que o navegador faz enquanto o seu código espera?", builds: "Um campo de busca tipado que busca resultados, cancela pedidos antigos e os anuncia.", lessons: 8 },
    { title: "React", question: "Onde este estado deve morar?", builds: "Um catálogo de aulas com filtro, feito com componentes LIMIA e renderizado no servidor.", lessons: 8 },
    { title: "Design systems", question: "Como cem telas acabam parecendo uma só?", builds: "Um pequeno design system: tokens, três componentes, documentação e uma versão publicada.", lessons: 8 },
    { title: "Testes e qualidade", question: "Como saber que ainda funciona amanhã?", builds: "Uma pipeline de CI que testa um componente num navegador de verdade.", lessons: 6 },
    { title: "Performance", question: "Por que esta página parece lenta?", builds: "Uma página lenta, medida e corrigida, com os números de antes e depois.", lessons: 6 },
    { title: "Dados e estado", question: "O que a pessoa vê enquanto os dados não chegam?", builds: "Um painel com estados de carregamento, vazio, erro e atualização otimista.", lessons: 6 },
    { title: "Ferramentas e entrega", question: "O que acontece quando você roda o build?", builds: "Um pacote num monorepo, do primeiro commit ao npm.", lessons: 6 },
    { title: "Internacionalização", question: "Sua interface fala mais de uma língua?", builds: "Uma página em duas línguas, com datas, plurais e layout da direita para a esquerda.", lessons: 4 },
    { title: "Segurança e privacidade", question: "O que um estranho consegue fazer com a sua página?", builds: "Um formulário de cadastro com renderização segura, Content Security Policy e nenhum dado à toa.", lessons: 5 },
    { title: "IA na interface", question: "Como publicar uma interface que você não escreveu?", builds: "Um recurso que gera telas a partir de um design system, com evals.", lessons: 6 },
  ],
};
