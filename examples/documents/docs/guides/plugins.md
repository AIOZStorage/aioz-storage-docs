---
title: Plugins
description: Extend My Project with the plugin system
order: 6
---

# Plugins

My Project has a flexible plugin system that lets you extend functionality without modifying core code. This guide covers using existing plugins and creating your own.

## Using Plugins

### Installation

Install plugins via npm:

```bash
npm install @my-project/plugin-analytics
npm install @my-project/plugin-seo
npm install @my-project/plugin-sitemap
```

### Registration

Add plugins to your configuration file:

```javascript
import analytics from '@my-project/plugin-analytics';
import seo from '@my-project/plugin-seo';
import sitemap from '@my-project/plugin-sitemap';

export default {
  plugins: [
    analytics({ trackingId: 'UA-XXXXXXXXX' }),
    seo({ defaultTitle: 'My App' }),
    sitemap({ hostname: 'https://myapp.com' }),
  ],
};
```

> [!NOTE]
> Plugins are executed in the order they appear in the array. Some plugins may depend on others — check their documentation for requirements.

## Official Plugins

### Analytics

Track page views and events:

```javascript
import analytics from '@my-project/plugin-analytics';

analytics({
  trackingId: 'UA-XXXXXXXXX',
  anonymizeIp: true,
  respectDoNotTrack: true,
});
```

| Option | Type | Default | Description |
|--------|------|---------|-------------|
| `trackingId` | `string` | — | Required. Your tracking ID |
| `anonymizeIp` | `boolean` | `false` | Anonymize visitor IP |
| `respectDoNotTrack` | `boolean` | `true` | Honor DNT header |

### SEO

Automatic meta tags and Open Graph data:

```javascript
import seo from '@my-project/plugin-seo';

seo({
  defaultTitle: 'My App',
  titleTemplate: '%s | My App',
  defaultDescription: 'Build amazing apps',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    siteName: 'My App',
  },
});
```

### Sitemap

Generate `sitemap.xml` automatically:

```javascript
import sitemap from '@my-project/plugin-sitemap';

sitemap({
  hostname: 'https://myapp.com',
  exclude: ['/admin/*', '/private/*'],
  changefreq: 'weekly',
  priority: 0.8,
});
```

### Image Optimization

Automatically optimize images at build time:

```javascript
import images from '@my-project/plugin-images';

images({
  formats: ['webp', 'avif'],
  quality: 80,
  sizes: [640, 960, 1280, 1920],
  lazy: true,
});
```

> [!TIP]
> The image plugin generates responsive `srcset` attributes automatically, serving the optimal format and size for each visitor.

## Creating a Plugin

### Plugin Structure

A plugin is a function that returns an object with lifecycle hooks:

```javascript
export default function myPlugin(options = {}) {
  return {
    name: 'my-plugin',

    // Called when plugin is registered
    setup(app) {
      console.log('Plugin initialized with:', options);
    },

    // Called before each page renders
    beforeRender(page) {
      page.meta.customField = 'value';
      return page;
    },

    // Called after each page renders
    afterRender(html) {
      return html.replace('</body>', '<script>/*injected*/</script></body>');
    },

    // Called during build
    buildStart() {
      console.log('Build starting...');
    },

    // Called after build completes
    buildEnd(stats) {
      console.log(`Built ${stats.pages} pages in ${stats.time}ms`);
    },
  };
}
```

### Lifecycle Hooks

| Hook | When | Arguments | Returns |
|------|------|-----------|---------|
| `setup` | Plugin registration | `app` instance | — |
| `beforeRender` | Before page render | `page` object | Modified page |
| `afterRender` | After page render | `html` string | Modified HTML |
| `buildStart` | Build begins | — | — |
| `buildEnd` | Build completes | `stats` object | — |
| `transformContent` | Content processing | `content`, `filePath` | Modified content |

### Example: Reading Time Plugin

```javascript
export default function readingTime(options = {}) {
  const wordsPerMinute = options.wpm || 200;

  return {
    name: 'reading-time',

    beforeRender(page) {
      if (page.content) {
        const words = page.content.split(/\s+/).length;
        const minutes = Math.ceil(words / wordsPerMinute);
        page.meta.readingTime = `${minutes} min read`;
      }
      return page;
    },
  };
}
```

Usage:

```javascript
import readingTime from './plugins/reading-time.js';

export default {
  plugins: [
    readingTime({ wpm: 250 }),
  ],
};
```

### Publishing a Plugin

1. Create a new npm package
2. Follow the naming convention: `my-project-plugin-*`
3. Export a function as the default export
4. Include TypeScript types
5. Publish to npm

```bash
npm publish
```

> [!WARNING]
> Always validate plugin options and provide helpful error messages. Plugins run in the same process as the application — bugs can affect the entire build.

## Community Plugins

Browse community plugins at [npmjs.com/search?q=my-project-plugin](https://npmjs.com):

- `my-project-plugin-i18n` — Internationalization
- `my-project-plugin-pwa` — Progressive Web App support
- `my-project-plugin-feed` — RSS/Atom feed generation
- `my-project-plugin-search` — Full-text search
- `my-project-plugin-auth` — Authentication helpers

## Next Steps

- [Configuration](/configuration) — Configure plugin options
- [API Reference](/api/overview) — Plugin API details
- [Deployment](/guides/deployment) — Deploy with plugins
