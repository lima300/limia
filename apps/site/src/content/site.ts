// Everything the site says outside the lessons, in English and Portuguese,
// plus the links it points to. Facts about the system (numbers, what ships,
// what doesn't) come from the repository: keep them in step with it.

export type Locale = "en" | "pt";

export const GITHUB_URL = "https://github.com/lima300/limia";
export const AUTHOR_URL = "https://github.com/lima300";
export const LICENSE_URL = `${GITHUB_URL}/blob/main/LICENSE`;

/**
 * The docs site is a separate app ([ADR 0005](../../../../docs/adr/0005-docs-site.md)).
 * Set DOCS_URL when building; without it, dev points at the local docs server
 * and a production build points at the docs source on GitHub (and says so).
 */
const DOCS_BASE = (
  import.meta.env["DOCS_URL"] ?? (import.meta.env.DEV ? "http://localhost:4322" : `${GITHUB_URL}/tree/main/apps/docs`)
).replace(/\/+$/, "");
export const DOCS_IS_SET = Boolean(import.meta.env["DOCS_URL"]);

export function docs(path = "/"): string {
  return DOCS_IS_SET || import.meta.env.DEV ? `${DOCS_BASE}${path}` : DOCS_BASE;
}

/** The AI playground, a separate app. PLAYGROUND_URL works like DOCS_URL. */
export const PLAYGROUND_URL = (
  import.meta.env["PLAYGROUND_URL"] ?? (import.meta.env.DEV ? "http://localhost:4323" : `${GITHUB_URL}/tree/main/apps/playground`)
).replace(/\/+$/, "");

export const paths = {
  home: { en: "/", pt: "/pt/" },
  learn: { en: "/learn/", pt: "/pt/learn/" },
} satisfies Record<string, Record<Locale, string>>;

/** Language metadata, for <html lang>, hreflang and the switch. */
export const languages: Record<Locale, { lang: string; short: string; name: string; ogLocale: string }> = {
  en: { lang: "en", short: "EN", name: "English", ogLocale: "en_US" },
  pt: { lang: "pt-BR", short: "PT", name: "Português", ogLocale: "pt_BR" },
};

/** The header, footer and page chrome every page shares. */
export const chrome = {
  en: {
    skip: "Skip to content",
    navLabel: "Main",
    themeLabel: "Dark theme",
    homeLabel: "home",
    languageLabel: "Language",
    nav: [
      { href: "/#features", label: "Features" },
      { href: "/#components", label: "Components" },
      { href: "/#themes", label: "Themes" },
      { href: "/learn/", label: "Learn" },
    ],
    docsLabel: "Docs",
    cta: "Get started",
    footerNote: "LIMIA is an open-source design system, under the MIT license.",
    footerNavLabel: "LIMIA",
    footerLinks: { docs: "Docs", github: "GitHub", learn: "Learn", license: "MIT license" },
    credit: "Created by",
  },
  pt: {
    skip: "Pular para o conteúdo",
    navLabel: "Principal",
    themeLabel: "Tema escuro",
    homeLabel: "início",
    languageLabel: "Idioma",
    nav: [
      { href: "/pt/#features", label: "Recursos" },
      { href: "/pt/#components", label: "Componentes" },
      { href: "/pt/#themes", label: "Temas" },
      { href: "/pt/learn/", label: "Aprenda" },
    ],
    docsLabel: "Docs",
    cta: "Começar",
    footerNote: "LIMIA é um design system de código aberto, sob a licença MIT.",
    footerNavLabel: "LIMIA",
    footerLinks: { docs: "Documentação", github: "GitHub", learn: "Aprenda", license: "Licença MIT" },
    credit: "Criado por",
  },
} as const;

/** Documented components, with their docs page. */
export const components = [
  { name: "Button", slug: "button" },
  { name: "ButtonLink", slug: "button-link" },
  { name: "IconButton", slug: "icon-button" },
  { name: "Link", slug: "link" },
  { name: "TextField", slug: "text-field" },
  { name: "Textarea", slug: "textarea" },
  { name: "Select", slug: "select" },
  { name: "Combobox", slug: "combobox" },
  { name: "Checkbox", slug: "checkbox" },
  { name: "RadioGroup", slug: "radio-group" },
  { name: "Switch", slug: "switch" },
  { name: "Alert", slug: "alert" },
  { name: "Badge", slug: "badge" },
  { name: "Toast", slug: "toast" },
  { name: "Tooltip", slug: "tooltip" },
  { name: "Popover", slug: "popover" },
  { name: "Dialog", slug: "dialog" },
  { name: "CommandPalette", slug: "command-palette" },
  { name: "Tabs", slug: "tabs" },
  { name: "Menu", slug: "menu" },
  { name: "Card", slug: "card" },
  { name: "EmptyState", slug: "empty-state" },
  { name: "Skeleton and Spinner", slug: "skeleton-and-spinner" },
  { name: "Layout", slug: "layout" },
] as const;

export const themeCode = `import { createTheme } from "@limia-ds/tokens";

const acme = createTheme({
  name: "acme",
  brand: "#2A5FAB",
  neutral: "cool",     // warm | cool | pure
  radius: "round",     // sharp | default | round
  density: "default",  // compact | default | comfortable
});

acme.toCSS();        // [data-theme="acme"] and "acme-dark"
acme.adjustments;    // colors changed to pass contrast`;

export const installCode = `pnpm add @limia-ds/react @limia-ds/tokens @limia-ds/fonts`;

export const usageCode = `import "@limia-ds/fonts";
import "@limia-ds/tokens/css";
import "@limia-ds/react/styles.css";

import { Button, TextField } from "@limia-ds/react";`;

/** The landing page. */
export const landing = {
  en: {
    metaTitle: "LIMIA: an open-source, accessible design system for React",
    metaDescription:
      "LIMIA is an open-source design system for React: design tokens, accessible components and themes made from a few colors, with contrast checked on every build. MIT licensed.",
    hero: {
      eyebrow: "Open source · MIT · v1.0",
      titleLead: "LIMIA is a design system where the accessible path is",
      titleEmphasis: "the easy one.",
      intro:
        "Design tokens, React components and themes, with focus, contrast and reflow checked before anything ships. Free to use, open to read.",
      primary: "Get started",
      secondary: "View on GitHub",
      previewAlt: "LIMIA components: buttons, a badge, a text field, a switch and an alert.",
      preview: {
        save: "Save changes",
        preview: "Preview",
        badge: "Ready",
        email: "Email",
        emailHint: "We only use it for your receipts.",
        switch: "Email me updates",
        alertTitle: "Theme applied",
        alert: "Every component reads the same tokens, so they all change at once.",
      },
    },
    features: {
      eyebrow: "Why LIMIA",
      title: "Care built into every layer",
      lead: "The rules that keep an interface usable live in the system, so a team doesn't have to remember them on every screen.",
      items: [
        {
          title: "Accessible from the start",
          text: "Focus that no theme can hide, labels wired to every field, and full keyboard support. Every story is checked with axe in five themes.",
        },
        {
          title: "Your brand, with contrast checked",
          text: "createTheme turns a brand color and a few choices into light and dark themes, and adjusts any color that would fail WCAG AA.",
        },
        {
          title: "Native first",
          text: "Native HTML for simple components, React Aria for the hard ones: Tabs, Dialog, Tooltip. Less JavaScript, fewer surprises.",
        },
        {
          title: "Plain CSS, server rendered",
          text: "CSS variables in cascade layers, with no CSS-in-JS runtime. Components render on the server, and your styles win without !important.",
        },
        {
          title: "Tokens in the W3C format",
          text: "One source for color, type, space, shape and motion, exported as CSS variables, JSON and typed names.",
        },
        {
          title: "Two languages built in",
          text: "The components' own words, like \"(optional)\" or \"opens in a new tab\", ship in English and Brazilian Portuguese.",
        },
      ],
    },
    components: {
      eyebrow: "Components",
      title: "What you need for real product screens",
      lead: "Actions, forms, feedback, navigation and layout. Each component has a docs page with live examples, its specification and keyboard and screen reader notes.",
      all: "Browse all components",
    },
    themes: {
      eyebrow: "Themes",
      title: "One system, many brands",
      lead: "LIMIA is the default. Make your own theme from a few seeds and every component follows. Status colors and focus stay locked, so no theme can make an error or the focus harder to see.",
      previewsLabel: "The same components in four themes",
      names: { light: "LIMIA", ocean: "Ocean", graphite: "Graphite", contrast: "Contrast" },
      button: "Continue",
      badge: "New",
      more: "Make a theme",
    },
    quality: {
      eyebrow: "Quality",
      title: "Measured, not promised",
      lead: "Each number comes from a check that runs in the repository.",
      metrics: [
        { value: "0", label: "axe violations, in 5 themes" },
        { value: "320px", label: "reflow with no sideways scroll" },
        { value: "100", label: "Lighthouse accessibility and performance, docs on a phone" },
        { value: "111.5 KB", label: "of fonts on the first visit" },
      ],
      note: "Contrast is calculated by script and manual screen reader testing is in progress, so these numbers are not a conformance claim.",
    },
    start: {
      eyebrow: "Get started",
      title: "Three packages, three CSS imports",
      lead: "No build plugin and no provider required. React 19.",
      install: "Install",
      use: "Use",
      guide: "Read the guide",
    },
    learn: {
      eyebrow: "Learn",
      title: "Lessons on modern frontend",
      lead: "Short, free lessons, in English and Portuguese, starting with accessibility. Each one ends with something you can use the same day.",
      all: "All lessons",
    },
    next: {
      badge: "Playground",
      title: "An AI layer that stays within the rules",
      text: "Describe a screen and get one built only from LIMIA components and tokens, checked against a schema and for accessibility before you see it. Then shape your own theme and watch the screen follow.",
      link: "Open the playground",
    },
    cta: {
      title: "Built in the open",
      text: "LIMIA is free and MIT licensed. Read the code, open an issue or suggest a component.",
      github: "Star on GitHub",
      docs: "Read the docs",
    },
  },
  pt: {
    metaTitle: "LIMIA: design system acessível e de código aberto para React",
    metaDescription:
      "LIMIA é um design system de código aberto para React: design tokens, componentes acessíveis e temas feitos a partir de poucas cores, com contraste verificado em todo build. Licença MIT.",
    hero: {
      eyebrow: "Código aberto · MIT · v1.0",
      titleLead: "LIMIA é um design system em que o caminho acessível é",
      titleEmphasis: "o mais fácil.",
      intro:
        "Design tokens, componentes React e temas, com foco, contraste e reflow verificados antes de qualquer coisa ir ao ar. Livre para usar, aberto para ler.",
      primary: "Começar",
      secondary: "Ver no GitHub",
      previewAlt: "Componentes LIMIA: botões, um selo, um campo de texto, um interruptor e um alerta.",
      preview: {
        save: "Salvar alterações",
        preview: "Visualizar",
        badge: "Pronto",
        email: "E-mail",
        emailHint: "Usamos só para enviar seus recibos.",
        switch: "Receber novidades por e-mail",
        alertTitle: "Tema aplicado",
        alert: "Todos os componentes leem os mesmos tokens, então mudam juntos.",
      },
    },
    features: {
      eyebrow: "Por que LIMIA",
      title: "Cuidado em cada camada",
      lead: "As regras que mantêm uma interface usável moram no sistema, para que o time não precise lembrar delas em cada tela.",
      items: [
        {
          title: "Acessível desde o início",
          text: "Foco que nenhum tema consegue esconder, rótulos ligados a todo campo e suporte completo a teclado. Toda story é verificada com axe em cinco temas.",
        },
        {
          title: "Sua marca, com contraste verificado",
          text: "createTheme transforma uma cor de marca e algumas escolhas em temas claro e escuro, e ajusta qualquer cor que reprovaria no WCAG AA.",
        },
        {
          title: "Nativo primeiro",
          text: "HTML nativo nos componentes simples, React Aria nos difíceis: Tabs, Dialog, Tooltip. Menos JavaScript, menos surpresas.",
        },
        {
          title: "CSS puro, renderizado no servidor",
          text: "Variáveis CSS em cascade layers, sem runtime de CSS-in-JS. Os componentes renderizam no servidor, e seus estilos vencem sem !important.",
        },
        {
          title: "Tokens no formato W3C",
          text: "Uma fonte única para cor, tipografia, espaço, forma e movimento, exportada como variáveis CSS, JSON e nomes tipados.",
        },
        {
          title: "Dois idiomas embutidos",
          text: "Os textos dos próprios componentes, como \"(opcional)\" ou \"abre em nova aba\", vêm em inglês e português do Brasil.",
        },
      ],
    },
    components: {
      eyebrow: "Componentes",
      title: "O que você precisa para telas de produto reais",
      lead: "Ações, formulários, feedback, navegação e layout. Cada componente tem uma página na documentação com exemplos ao vivo, especificação e notas de teclado e leitor de tela.",
      all: "Ver todos os componentes",
    },
    themes: {
      eyebrow: "Temas",
      title: "Um sistema, muitas marcas",
      lead: "A LIMIA é o padrão. Crie seu próprio tema a partir de poucas sementes e todos os componentes acompanham. Cores de status e o foco ficam travados, para que nenhum tema deixe um erro ou o foco mais difícil de ver.",
      previewsLabel: "Os mesmos componentes em quatro temas",
      names: { light: "LIMIA", ocean: "Oceano", graphite: "Grafite", contrast: "Contraste" },
      button: "Continuar",
      badge: "Novo",
      more: "Criar um tema",
    },
    quality: {
      eyebrow: "Qualidade",
      title: "Medido, não prometido",
      lead: "Cada número vem de uma verificação que roda no repositório.",
      metrics: [
        { value: "0", label: "violações no axe, em 5 temas" },
        { value: "320px", label: "de reflow sem rolagem lateral" },
        { value: "100", label: "no Lighthouse em acessibilidade e desempenho, docs no celular" },
        { value: "111,5 KB", label: "de fontes na primeira visita" },
      ],
      note: "O contraste é calculado por script e o teste manual com leitores de tela está em andamento, então estes números não são uma declaração de conformidade.",
    },
    start: {
      eyebrow: "Começar",
      title: "Três pacotes, três imports de CSS",
      lead: "Sem plugin de build e sem provider obrigatório. React 19.",
      install: "Instalar",
      use: "Usar",
      guide: "Ler o guia",
    },
    learn: {
      eyebrow: "Aprenda",
      title: "Aulas de frontend moderno",
      lead: "Aulas curtas e gratuitas, em português e inglês, começando pela acessibilidade. Cada uma termina com algo que você pode usar no mesmo dia.",
      all: "Todas as aulas",
    },
    next: {
      badge: "Playground",
      title: "Uma camada de IA que respeita as regras",
      text: "Descreva uma tela e receba uma montada só com componentes e tokens da LIMIA, validada por um schema e verificada em acessibilidade antes de você ver. Depois, monte seu próprio tema e veja a tela acompanhar.",
      link: "Abrir o playground",
    },
    cta: {
      title: "Feito em público",
      text: "A LIMIA é gratuita e tem licença MIT. Leia o código, abra uma issue ou sugira um componente.",
      github: "Dar uma estrela no GitHub",
      docs: "Ler a documentação",
    },
  },
} as const;

/** The /learn/ index. */
export const learnPage = {
  en: {
    metaTitle: "Learn modern frontend · LIMIA",
    metaDescription:
      "Free, short lessons on modern frontend from the LIMIA design system, starting with accessibility: visible focus, semantics, contrast and more, in English and Portuguese.",
    eyebrow: "Learn",
    title: "Modern frontend, one lesson at a time",
    lead: "Free tracks on how interfaces are built today, from HTML to AI, with accessibility in every lesson. Each lesson takes a few minutes and ends with a quick quiz.",
    track: {
      title: "Track 1: Accessibility",
      lead: "Who can use what you build? Eight lessons, ending with an audit of a real page.",
    },
    planned: {
      title: "Next tracks",
      lead: "Planned in this order. Each one opens with a question and ends with something you build.",
      eyebrow: (track: number, lessons: number) => `Track ${track} · ${lessons} lessons`,
      builds: "You build",
      badge: "Planned",
    },
    breadcrumbLabel: "Breadcrumb",
    home: "Home",
    labels: { lesson: "Lesson", available: "Available", soon: "Coming soon", minutes: "min" },
  },
  pt: {
    metaTitle: "Aprenda frontend moderno · LIMIA",
    metaDescription:
      "Aulas curtas e gratuitas de frontend moderno, do design system LIMIA, começando pela acessibilidade: foco visível, semântica, contraste e mais, em português e inglês.",
    eyebrow: "Aprenda",
    title: "Frontend moderno, uma aula de cada vez",
    lead: "Trilhas gratuitas sobre como se fazem interfaces hoje, do HTML à IA, com acessibilidade em todas as aulas. Cada aula leva poucos minutos e termina com um quiz rápido.",
    track: {
      title: "Trilha 1: Acessibilidade",
      lead: "Quem consegue usar o que você faz? Oito aulas, terminando com a auditoria de uma página real.",
    },
    planned: {
      title: "Próximas trilhas",
      lead: "Planejadas nesta ordem. Cada uma abre com uma pergunta e termina com algo que você constrói.",
      eyebrow: (track: number, lessons: number) => `Trilha ${track} · ${lessons} aulas`,
      builds: "Você constrói",
      badge: "Planejada",
    },
    breadcrumbLabel: "Trilha de navegação",
    home: "Início",
    labels: { lesson: "Aula", available: "Disponível", soon: "Em breve", minutes: "min" },
  },
} as const;
