---
title: Introduction
description: Welcome to the documentation for My Project — a modern toolkit for building fast, scalable applications.
order: 1
---

# Introduction

Welcome to **My Project** documentation! This guide will help you get started with building modern applications quickly and efficiently.

My Project is a powerful toolkit that provides:

- ⚡️ Lightning-fast performance
- 🛠️ Easy configuration and setup
- 🔌 Extensive plugin ecosystem
- 🎨 Beautiful default styling
- 📱 Mobile-first responsive design

## Quick Start

Get up and running in less than 5 minutes:

```bash
# Install the package
npm install my-project

# Create a new project
npx create-my-project my-app

# Start development server
cd my-app && npm run dev
```

Your application will be running at `http://localhost:3000`.

> [!TIP]
> Check out our [Quick Start guide](/getting-started) for a detailed walkthrough of building your first project.

## Why My Project?

| Feature | My Project | Others |
|---------|-----------|--------|
| Setup Time | 2 minutes | 15+ minutes |
| Bundle Size | 12kb | 50kb+ |
| Performance | 98/100 | 70-85 |
| Plugins | 200+ | Limited |

## Core Concepts

### Convention over Configuration

My Project follows sensible defaults so you can start building immediately. Override anything when you need to — the configuration system is flexible and well-documented.

### File-based Routing

Routes are automatically generated from your file structure. No manual route configuration needed:

```
pages/
├── index.js        → /
├── about.js        → /about
└── blog/
    ├── index.js    → /blog
    └── [slug].js   → /blog/:slug
```

### Built-in Optimizations

Every project comes with automatic code splitting, image optimization, and static generation. No configuration required.

## Learn More

- [Installation](/installation) — Detailed installation instructions
- [Configuration](/configuration) — Customize your setup
- [API Reference](/api/overview) — Complete API documentation

## Community

Join our growing community of developers:

- [GitHub Discussions](https://github.com/example/my-project/discussions) — Ask questions and share ideas
- [Discord Server](https://discord.gg/example) — Real-time chat with the community
- [Twitter](https://twitter.com/myproject) — Latest updates and announcements

> [!NOTE]
> We're always looking for contributors! Check out our contributing guide to get involved.
