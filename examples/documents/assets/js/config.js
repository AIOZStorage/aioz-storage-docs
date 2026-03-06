/* ================================================================
   DOCUMENTATION SITE — config.js
   Edit this file to customize your documentation site.
   ================================================================ */

const CONFIG = {

  /* ── Site Metadata ───────────────────────────────────────────── */
  site: {
    title:       "Project Docs",
    description: "Documentation for My Project",
    logo: {
      light:  "./assets/images/logo.svg",
      dark:   "./assets/images/logo-dark.svg",
      height: 28,
    },
    favicon: "./assets/images/favicon.svg",
    version: "v2.0",
    baseUrl: "./docs/",
  },

  /* ── Header ──────────────────────────────────────────────────── */
  header: {
    nav: [
      { label: "Docs",     href: "#/",             active: true },
      { label: "API",      href: "#/api/overview"               },
      { label: "Examples", href: "https://examples.com", external: true },
    ],
    links: [
      { label: "GitHub",  href: "https://github.com/example/project", icon: "github" },
      { label: "Discord", href: "https://discord.gg/example",         icon: "discord" },
    ],
    showVersion: true,
  },

  /* ── Sidebar Navigation ──────────────────────────────────────── */
  sidebar: [
    {
      group: "Getting Started",
      collapsed: false,
      items: [
        { label: "Introduction",  path: "index" },
        { label: "Installation",  path: "installation" },
        { label: "Quick Start",   path: "getting-started" },
      ],
    },
    {
      group: "Guides",
      collapsed: false,
      items: [
        { label: "Configuration", path: "configuration" },
        { label: "Deployment",    path: "guides/deployment" },
        { label: "Plugins",       path: "guides/plugins" },
      ],
    },
    {
      group: "API Reference",
      collapsed: true,
      items: [
        { label: "Overview",   path: "api/overview" },
        { label: "Components", path: "api/components" },
        { label: "Functions",  path: "api/functions" },
      ],
    },
  ],

  /* ── Footer ──────────────────────────────────────────────────── */
  footer: {
    columns: [
      {
        title: "Resources",
        links: [
          { label: "Documentation", path: "index" },
          { label: "API Reference", path: "api/overview" },
          { label: "Examples",      href: "https://examples.com", external: true },
        ],
      },
      {
        title: "Community",
        links: [
          { label: "GitHub",  href: "https://github.com/example" },
          { label: "Discord", href: "https://discord.gg/example" },
          { label: "Twitter", href: "https://twitter.com/example" },
        ],
      },
      {
        title: "More",
        links: [
          { label: "Blog",         href: "https://blog.example.com" },
          { label: "Changelog",    href: "#" },
          { label: "Contributing", href: "#" },
        ],
      },
    ],
    copyright:   "© 2026 My Project. All rights reserved.",
    bottomLinks: [
      { label: "Privacy Policy",   href: "https://example.com/privacy" },
      { label: "Terms of Service", href: "https://example.com/terms" },
    ],
  },

  /* ── Theme ───────────────────────────────────────────────────── */
  theme: {
    defaultMode:             "dark",
    showToggle:              true,
    respectSystemPreference: true,
  },

  /* ── Feature Toggles ─────────────────────────────────────────── */
  features: {
    search:            true,
    searchPlaceholder: "Search documentation...",
    searchShortcut:    true,

    tableOfContents: true,
    tocTitle:        "On This Page",
    tocDepth:        3,

    feedback:     true,
    feedbackText: "Was this page helpful?",

    editLink: {
      enabled: true,
      baseUrl: "https://github.com/example/project/edit/main/docs/",
      text:    "Edit this page on GitHub",
    },

    prevNext:        true,
    copyCodeButton:  true,
    lineNumbers:     false,
    externalLinkIcon:true,
    scrollToTop:     true,
    lastUpdated:     false,
  },

  /* ── 404 ─────────────────────────────────────────────────────── */
  notFound: {
    title:       "Page Not Found",
    description: "The page you're looking for doesn't exist or has been moved.",
    homeLabel:   "← Back to Documentation",
    homePath:    "index",
  },

  /* ── Search Index ────────────────────────────────────────────── */
  searchIndex: [
    { title: "Introduction",   path: "index",              section: "Getting Started", content: "Welcome to the documentation. This guide will help you get started quickly with My Project.", keywords: ["intro","welcome","start","home"] },
    { title: "Installation",   path: "installation",       section: "Getting Started", content: "How to install the project using npm, yarn, or pnpm. Prerequisites and troubleshooting.", keywords: ["install","npm","yarn","pnpm","setup","node"] },
    { title: "Quick Start",    path: "getting-started",    section: "Getting Started", content: "Get up and running in under 5 minutes with a step-by-step guide.", keywords: ["quick","start","tutorial","guide","begin"] },
    { title: "Configuration",  path: "configuration",      section: "Guides",          content: "Learn how to configure the project with config files, environment variables, and plugins.", keywords: ["config","settings","options","env","environment"] },
    { title: "Deployment",     path: "guides/deployment",  section: "Guides",          content: "Deploy your project to production. Covers Vercel, Netlify, Docker, and more.", keywords: ["deploy","production","vercel","netlify","docker","hosting"] },
    { title: "Plugins",        path: "guides/plugins",     section: "Guides",          content: "Extend functionality with the plugin system. Create and use plugins.", keywords: ["plugin","extend","middleware","hook"] },
    { title: "API Overview",   path: "api/overview",       section: "API Reference",   content: "Overview of the API. Core concepts, authentication, and base URLs.", keywords: ["api","rest","endpoint","overview"] },
    { title: "Components",     path: "api/components",     section: "API Reference",   content: "Component API reference. Props, events, slots, and lifecycle.", keywords: ["component","props","events","slots","ui"] },
    { title: "Functions",      path: "api/functions",      section: "API Reference",   content: "Utility functions reference. Helpers, formatters, and validators.", keywords: ["function","utility","helper","format","validate"] },
  ],
};
