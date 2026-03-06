---
title: Installation
description: How to install My Project in your development environment
order: 2
---

# Installation

This guide covers the various ways to install My Project in your development environment.

## Prerequisites

Before installing, ensure you have:

- **Node.js** version 18.0 or higher
- **npm** (comes with Node.js) or **yarn** or **pnpm**

To check your Node.js version:

```bash
node --version
# Should output v18.0.0 or higher
```

## Install via npm

The recommended way to install My Project:

```bash
npm install my-project
```

Or with yarn:

```bash
yarn add my-project
```

Or with pnpm:

```bash
pnpm add my-project
```

## Global Installation

For CLI tools, install globally:

```bash
npm install -g my-project-cli
```

This makes the `my-project` command available anywhere:

```bash
my-project --version
my-project create my-app
```

## Verify Installation

After installation, verify everything works correctly:

```javascript
import { MyProject, createApp } from 'my-project';

const app = createApp({
  name: 'My Application',
  version: '1.0.0'
});

console.log(app.info());
// Output: { name: 'My Application', version: '1.0.0', ready: true }
```

> [!WARNING]
> Make sure you're using Node.js 18 or higher. Earlier versions may cause unexpected behavior.

## Project Structure

After creating a new project, you'll see this structure:

```
my-app/
├── public/
│   └── favicon.ico
├── src/
│   ├── components/
│   ├── pages/
│   │   └── index.js
│   ├── styles/
│   │   └── global.css
│   └── app.js
├── package.json
├── my-project.config.js
└── README.md
```

## Troubleshooting

### Common Issues

**Error: Cannot find module 'my-project'**

Try clearing your package cache:

```bash
npm cache clean --force
rm -rf node_modules
npm install
```

**Permission errors on Linux/Mac**

Avoid using `sudo`. Instead, fix npm permissions:

```bash
mkdir ~/.npm-global
npm config set prefix '~/.npm-global'
export PATH=~/.npm-global/bin:$PATH
```

> [!DANGER]
> Never run npm with sudo. This can cause permission issues and security vulnerabilities.

**TypeScript errors**

Make sure you have the type definitions installed:

```bash
npm install -D @types/my-project
```

## Next Steps

Now that you have My Project installed:

1. Continue to the [Quick Start guide](/getting-started)
2. Learn about [Configuration options](/configuration)
3. Explore the [API Reference](/api/overview)
