import { groups } from "./components";

export interface NavLink {
  href: string;
  label: string;
}

export interface NavSection {
  title: string;
  links: NavLink[];
}

export const nav: NavSection[] = [
  {
    title: "Start",
    links: [
      { href: "/", label: "Overview" },
      { href: "/getting-started/", label: "Getting started" },
    ],
  },
  {
    title: "Foundations",
    links: [
      { href: "/foundations/color/", label: "Color" },
      { href: "/foundations/typography/", label: "Typography" },
      { href: "/foundations/space-and-shape/", label: "Space and shape" },
    ],
  },
  {
    title: "Guides",
    links: [
      { href: "/themes/", label: "Themes" },
      { href: "/accessibility/", label: "Accessibility" },
    ],
  },
  ...groups.map((g) => ({
    title: g.group,
    links: g.items.map((c) => ({ href: `/components/${c.slug}/`, label: c.name })),
  })),
];
