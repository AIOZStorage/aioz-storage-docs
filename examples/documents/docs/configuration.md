---
title: Configuration
description: Learn how to configure My Project for your needs
order: 4
---

# Configuration

My Project can be configured through a configuration file in the root of your project. This page covers all available options.

## Configuration File

Create a `my-project.config.js` file in your project root:

```javascript
/** @type {import('my-project').Config} */
export default {
  // Your configuration options
  appName: 'My App',
  port: 3000,
  output: 'dist',
};
```

You can also use JSON or YAML formats:

- `my-project.config.js` (recommended)
- `my-project.config.json`
- `my-project.config.yaml`
- `.myprojectrc`

## Core Options

### `appName`

- **Type:** `string`
- **Default:** `"My Project App"`

The name of your application. Used in the HTML title and meta tags.

```javascript
export default {
  appName: 'My Portfolio',
};
```

### `port`

- **Type:** `number`
- **Default:** `3000`

The port for the development server.

```javascript
export default {
  port: 8080,
};
```

### `output`

- **Type:** `string`
- **Default:** `"dist"`

The output directory for production builds.

```javascript
export default {
  output: 'build',
};
```

### `base`

- **Type:** `string`
- **Default:** `"/"`

The base URL path when deploying to a subdirectory.

```javascript
export default {
  base: '/my-app/',
};
```

## Environment Variables

My Project supports `.env` files for environment-specific configuration:

```bash
# .env
API_URL=https://api.example.com
API_KEY=your-api-key

# .env.local (not committed to git)
SECRET_KEY=super-secret

# .env.production
API_URL=https://api.production.com
```

Access them in your code:

```javascript
const apiUrl = process.env.API_URL;
const apiKey = process.env.API_KEY;
```

> [!WARNING]
> Never commit `.env.local` files to version control. Add them to your `.gitignore` file.

## Routing Options

### `routes`

Configure custom routing behavior:

```javascript
export default {
  routes: {
    // Custom 404 page
    notFound: 'src/pages/404.js',

    // Route aliases
    aliases: {
      '/docs': '/documentation',
      '/blog/:slug': '/posts/:slug',
    },

    // Excluded paths
    exclude: ['src/pages/_*.js'],
  },
};
```

### `middleware`

Add global middleware to all routes:

```javascript
export default {
  middleware: [
    'src/middleware/auth.js',
    'src/middleware/analytics.js',
  ],
};
```

## Build Options

### `build`

Configure the build process:

```javascript
export default {
  build: {
    // Enable or disable minification
    minify: true,

    // Source maps in production
    sourcemap: false,

    // Target browsers
    target: ['es2020', 'chrome80', 'firefox78', 'safari14'],

    // Asset handling
    assets: {
      // Inline assets smaller than this (in bytes)
      inlineLimit: 4096,
    },
  },
};
```

## Plugin Configuration

Plugins are configured in the `plugins` array:

```javascript
import analytics from '@my-project/plugin-analytics';
import seo from '@my-project/plugin-seo';

export default {
  plugins: [
    analytics({
      trackingId: 'UA-XXXXXXXXX',
    }),
    seo({
      sitemap: true,
      robots: true,
    }),
  ],
};
```

> [!TIP]
> See the [Plugins guide](/guides/plugins) for a complete list of official plugins.

## TypeScript

My Project has built-in TypeScript support. Create a `tsconfig.json`:

```json
{
  "compilerOptions": {
    "target": "ES2020",
    "module": "ESNext",
    "moduleResolution": "bundler",
    "strict": true,
    "jsx": "preserve",
    "paths": {
      "@/*": ["./src/*"]
    }
  },
  "include": ["src/**/*"],
  "exclude": ["node_modules", "dist"]
}
```

> [!NOTE]
> TypeScript compilation is handled automatically. No additional configuration is needed beyond `tsconfig.json`.

## Full Example

Here's a complete configuration example:

```javascript
/** @type {import('my-project').Config} */
export default {
  appName: 'My Production App',
  port: 3000,
  output: 'dist',
  base: '/',

  routes: {
    notFound: 'src/pages/404.js',
  },

  build: {
    minify: true,
    sourcemap: false,
    target: ['es2020'],
  },

  plugins: [
    // Add your plugins here
  ],

  // Custom Vite options (advanced)
  vite: {
    // Any valid Vite configuration
  },
};
```

## Next Steps

- [Deployment](/guides/deployment) — Deploy your configured project
- [Plugins](/guides/plugins) — Extend with plugins
- [API Reference](/api/overview) — Full API documentation
