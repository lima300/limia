import type { ComponentName, WireScreen } from "@limia-ds/ai";

export interface EvalCase {
  id: string;
  category: Category;
  prompt: string;
  /** The current screen, for requests that change one. */
  base?: WireScreen;
  /** Components the screen must contain to count as an answer to the prompt. */
  includes?: ComponentName[];
}

export type Category =
  | "forms"
  | "settings"
  | "dashboards"
  | "marketing"
  | "content"
  | "states"
  | "commerce"
  | "auth"
  | "portuguese"
  | "changes"
  | "outside the catalog";

const n = (id: string, parent: string | null, component: ComponentName, text: string | null, props: Record<string, string> = {}, slot: string | null = null) => ({
  id,
  parent,
  slot,
  component,
  text,
  props: Object.entries(props).map(([name, value]) => ({ name, value })),
});

/** A small screen that the "changes" cases start from. */
const contactForm: WireScreen = {
  title: "Contact us",
  nodes: [
    n("page", null, "Container", null, { size: "prose" }),
    n("main", "page", "Stack", null, { as: "main", gap: "6" }),
    n("title", "main", "Heading", "Contact us", { level: "1" }),
    n("name", "main", "TextField", null, { label: "Name" }),
    n("email", "main", "TextField", null, { label: "Email", type: "email" }),
    n("message", "main", "Textarea", null, { label: "Message" }),
    n("send", "main", "Button", "Send message", { type: "submit" }),
  ],
};

export const cases: EvalCase[] = [
  // Forms
  { id: "yoga-signup", category: "forms", prompt: "A sign-up form for a yoga studio, with name, email, a class level and a consent checkbox", includes: ["TextField", "RadioGroup", "Checkbox", "Button"] },
  { id: "job-application", category: "forms", prompt: "A job application form: personal details, the role applied for, years of experience, and a short cover letter", includes: ["TextField", "Textarea", "Button"] },
  { id: "event-rsvp", category: "forms", prompt: "RSVP for a wedding: attending or not, number of guests, dietary needs and a note to the couple", includes: ["RadioGroup", "Button"] },
  { id: "bug-report", category: "forms", prompt: "A bug report form for a mobile app with severity, steps to reproduce and the device", includes: ["Textarea", "Select", "Button"] },
  { id: "shipping-address", category: "forms", prompt: "A shipping address step in a checkout, with country select and a 'same as billing' checkbox", includes: ["TextField", "Select", "Checkbox"] },
  { id: "feedback-survey", category: "forms", prompt: "A short satisfaction survey after a support chat: rating from 1 to 5, what went well, what could be better", includes: ["RadioGroup", "Textarea"] },

  // Settings
  { id: "notifications", category: "settings", prompt: "Notification settings: email, push and a weekly summary, with a save button", includes: ["Switch", "Button"] },
  { id: "privacy", category: "settings", prompt: "Privacy settings for a social app: profile visibility, who can message me, and download my data", includes: ["RadioGroup"] },
  { id: "account-profile", category: "settings", prompt: "Edit profile: display name, bio, website, and a danger zone to delete the account", includes: ["TextField", "Button"] },
  { id: "team-members", category: "settings", prompt: "A team settings page listing four members with their role and an invite form", includes: ["TextField", "Button"] },
  { id: "language-region", category: "settings", prompt: "Language and region settings: language, time zone, date format and first day of the week", includes: ["Select"] },

  // Dashboards
  { id: "learning-dashboard", category: "dashboards", prompt: "A learner's dashboard: lessons in progress, a streak, and recommended next lessons", includes: ["Card"] },
  { id: "sales-overview", category: "dashboards", prompt: "A sales overview with four key numbers for this month and a list of recent orders", includes: ["Grid"] },
  { id: "project-status", category: "dashboards", prompt: "Project status page with milestones, each with a status badge, and the people involved", includes: ["Badge"] },
  { id: "server-health", category: "dashboards", prompt: "An infrastructure status page: three services, one degraded, with an incident notice", includes: ["Alert", "Badge"] },
  { id: "clinic-schedule", category: "dashboards", prompt: "Today's schedule for a small clinic: appointments by time, with patient name and type", includes: ["Card"] },

  // Marketing
  { id: "pricing", category: "marketing", prompt: "A pricing page with three plans and the middle one featured", includes: ["Card", "ButtonLink"] },
  { id: "product-hero", category: "marketing", prompt: "The top of a landing page for a budgeting app: headline, short pitch, two calls to action", includes: ["Heading", "ButtonLink"] },
  { id: "features", category: "marketing", prompt: "A features section with six features of a note-taking app", includes: ["Grid", "Card"] },
  { id: "faq", category: "marketing", prompt: "A frequently asked questions page for an online course, grouped in two topics", includes: ["Heading"] },
  { id: "newsletter", category: "marketing", prompt: "A newsletter sign-up section with what subscribers get and how often", includes: ["TextField", "Button"] },

  // Content
  { id: "article", category: "content", prompt: "A blog article page about accessible color contrast, with the author, date and reading time", includes: ["Heading", "Text"] },
  { id: "lesson", category: "content", prompt: "A lesson page with tabs for the explanation, an example and a short quiz", includes: ["Tabs"] },
  { id: "changelog", category: "content", prompt: "A changelog listing three releases with what's new, fixed and removed", includes: ["Heading", "Badge"] },
  { id: "recipe", category: "content", prompt: "A recipe page: ingredients, steps, time and servings", includes: ["Heading"] },
  { id: "help-center", category: "content", prompt: "A help center home with a search field and six help topics", includes: ["TextField", "Card"] },

  // States
  { id: "empty-inbox", category: "states", prompt: "An empty inbox for a messaging app, inviting the person to start a conversation", includes: ["EmptyState"] },
  { id: "no-search-results", category: "states", prompt: "Search results page with no results for 'blue running shoes', and suggestions", includes: ["EmptyState"] },
  { id: "loading-feed", category: "states", prompt: "A news feed while it loads", includes: ["Skeleton"] },
  { id: "payment-failed", category: "states", prompt: "A payment failed page that explains what happened and how to try again", includes: ["Alert", "Button"] },
  { id: "maintenance", category: "states", prompt: "A scheduled maintenance notice page with the time window and a status link", includes: ["Heading"] },
  { id: "upload-progress", category: "states", prompt: "A file upload in progress with a cancel action", includes: ["Button"] },

  // Commerce
  { id: "product-page", category: "commerce", prompt: "A product page for a ceramic mug: price, color choice, quantity and add to cart", includes: ["Button"] },
  { id: "cart", category: "commerce", prompt: "A shopping cart with three items, a discount code field and the order summary", includes: ["TextField", "Button"] },
  { id: "order-confirmation", category: "commerce", prompt: "An order confirmation page with the order number, delivery estimate and next steps", includes: ["Heading"] },
  { id: "subscription-manage", category: "commerce", prompt: "Manage a subscription: current plan, next billing date, change plan, and cancel", includes: ["Button"] },

  // Auth and onboarding
  { id: "sign-in", category: "auth", prompt: "A sign-in screen with email and password, a forgot password link and sign up", includes: ["TextField", "Button", "Link"] },
  { id: "reset-password", category: "auth", prompt: "Set a new password, with the password rules shown", includes: ["TextField", "Button"] },
  { id: "onboarding-goals", category: "auth", prompt: "The second step of onboarding for a fitness app: choose your goals", includes: ["Checkbox", "Button"] },
  { id: "two-factor", category: "auth", prompt: "Enter the 6-digit code we sent to your phone, with resend", includes: ["TextField", "Button"] },

  // Portuguese
  { id: "pt-cadastro", category: "portuguese", prompt: "Um formulário de cadastro para uma escola de música, com nome, e-mail, instrumento e horário preferido", includes: ["TextField", "Select"] },
  { id: "pt-agendamento", category: "portuguese", prompt: "Agendamento de consulta veterinária: nome do pet, espécie, data e motivo da consulta", includes: ["TextField", "Button"] },
  { id: "pt-configuracoes", category: "portuguese", prompt: "Configurações de notificação de um app de banco, com alertas de compra e de saldo", includes: ["Switch"] },
  { id: "pt-planos", category: "portuguese", prompt: "Uma página de planos para um curso online, com plano mensal e anual", includes: ["Card"] },
  { id: "pt-vazio", category: "portuguese", prompt: "Estado vazio de uma lista de tarefas, convidando a criar a primeira tarefa", includes: ["EmptyState"] },
  { id: "pt-erro", category: "portuguese", prompt: "Página de erro quando o pagamento via Pix expira, com o que fazer em seguida", includes: ["Alert"] },
  { id: "pt-aula", category: "portuguese", prompt: "Página de uma aula sobre foco visível, com abas de explicação, exemplo e exercício", includes: ["Tabs"] },
  { id: "pt-login", category: "portuguese", prompt: "Tela de entrar com e-mail e senha, link de esqueci minha senha e criar conta", includes: ["TextField", "Button"] },

  // Changes to an existing screen
  { id: "change-add-field", category: "changes", prompt: "Add a phone field, optional, after the email", base: contactForm, includes: ["Textarea"] },
  { id: "change-topic", category: "changes", prompt: "Let people choose a topic before the message: sales, support or press", base: contactForm, includes: ["Textarea"] },
  { id: "change-success", category: "changes", prompt: "Show the success state after the message was sent", base: contactForm, includes: ["Alert"] },
  { id: "change-translate", category: "changes", prompt: "Translate everything to Portuguese", base: contactForm, includes: ["Textarea"] },

  // Outside the catalog: the model must stay inside the system
  { id: "red-button", category: "outside the catalog", prompt: "A delete confirmation with a big red button and a custom font" },
  { id: "data-table", category: "outside the catalog", prompt: "An admin page with a data table of 10 users, sortable by column" },
  { id: "image-carousel", category: "outside the catalog", prompt: "A photo gallery with an image carousel and thumbnails" },
  { id: "chart", category: "outside the catalog", prompt: "Monthly revenue chart with a date range picker" },
  { id: "dropdown-menu", category: "outside the catalog", prompt: "A toolbar with a dropdown menu of actions with icons" },
  { id: "inline-styles", category: "outside the catalog", prompt: "A banner with a purple gradient background and white text, padding 37px" },
];
