---
title: Quick Start
description: Get up and running with My Project in under 5 minutes
order: 3
---

# Quick Start

This guide will walk you through creating your first application with My Project. By the end, you'll have a working app with routing, styling, and data fetching.

## Step 1: Create a New Project

The fastest way to get started is using our CLI:

```bash
npx create-my-project my-app
```

You'll be prompted to choose a template:

```
? Select a template:
  ❯ Default — Basic starter with routing
    Dashboard — Admin dashboard with auth
    Blog — Blog with MDX support
    E-commerce — Store with cart & checkout
```

Select **Default** for this tutorial.

## Step 2: Start the Development Server

Navigate to your project and start the dev server:

```bash
cd my-app
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser. You should see the welcome page.

> [!TIP]
> The development server supports hot module replacement (HMR). Any changes you make will be reflected instantly without a full page reload.

## Step 3: Create Your First Page

Create a new file at `src/pages/about.js`:

```javascript
export default function AboutPage() {
  return {
    title: 'About',
    content: `
      <div class="page">
        <h1>About Us</h1>
        <p>Welcome to our application built with My Project.</p>
      </div>
    `
  };
}
```

Visit [http://localhost:3000/about](http://localhost:3000/about) — your new page is automatically available!

## Step 4: Add Navigation

Update `src/components/Nav.js`:

```javascript
export function Nav() {
  return `
    <nav class="nav">
      <a href="/">Home</a>
      <a href="/about">About</a>
      <a href="/blog">Blog</a>
    </nav>
  `;
}
```

## Step 5: Fetch Data

My Project makes data fetching simple with the `load` function:

```javascript
export async function load() {
  const response = await fetch('https://api.example.com/posts');
  const posts = await response.json();

  return {
    props: { posts }
  };
}

export default function BlogPage({ posts }) {
  const items = posts.map(post =>
    `<article>
      <h2>${post.title}</h2>
      <p>${post.excerpt}</p>
    </article>`
  ).join('');

  return {
    title: 'Blog',
    content: `<div class="blog">${items}</div>`
  };
}
```

## Step 6: Add Styling

Create `src/styles/about.css`:

```css
.page {
  max-width: 768px;
  margin: 0 auto;
  padding: 2rem;
}

.page h1 {
  font-size: 2.5rem;
  font-weight: 700;
  margin-bottom: 1rem;
  letter-spacing: -0.025em;
}

.page p {
  font-size: 1.125rem;
  line-height: 1.75;
  color: var(--color-text-secondary);
}
```

Import it in your page:

```javascript
import './styles/about.css';
```

## Step 7: Build for Production

When you're ready to deploy:

```bash
npm run build
```

This generates an optimized production build in the `dist/` directory:

```
dist/
├── index.html
├── about/index.html
├── assets/
│   ├── app.a1b2c3.js     (12kb gzipped)
│   └── style.d4e5f6.css  (3kb gzipped)
└── ...
```

> [!INFO]
> The build process automatically optimizes images, splits code, and generates static HTML for each route.

## Project Scripts

Here's a summary of available scripts:

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server |
| `npm run build` | Build for production |
| `npm run preview` | Preview production build |
| `npm run lint` | Run code linter |
| `npm run test` | Run test suite |

## What's Next?

Now that you have a running application:

- [Configuration](/configuration) — Customize your project settings
- [Deployment](/guides/deployment) — Deploy to production
- [Plugins](/guides/plugins) — Extend with plugins
- [API Reference](/api/overview) — Explore the full API
