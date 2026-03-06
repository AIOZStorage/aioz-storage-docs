---
title: Deployment
description: Deploy your My Project application to production
order: 5
---

# Deployment

This guide covers deploying your My Project application to various hosting platforms.

## Build for Production

Before deploying, create a production build:

```bash
npm run build
```

This generates optimized files in the `dist/` directory:

```
dist/
├── index.html
├── about/index.html
├── blog/index.html
├── assets/
│   ├── app.a1b2c3.js
│   ├── vendor.d4e5f6.js
│   └── style.g7h8i9.css
├── images/
│   └── optimized/
└── _redirects
```

> [!TIP]
> Run `npm run preview` to test the production build locally before deploying.

## Vercel

The recommended way to deploy My Project applications.

### Automatic Deployment

1. Push your code to GitHub, GitLab, or Bitbucket
2. Import your repository on [vercel.com](https://vercel.com)
3. Vercel auto-detects My Project and configures the build
4. Every push to `main` triggers a new deployment

### CLI Deployment

```bash
# Install Vercel CLI
npm install -g vercel

# Deploy
vercel

# Deploy to production
vercel --prod
```

### Configuration

Create a `vercel.json` for custom settings:

```json
{
  "buildCommand": "npm run build",
  "outputDirectory": "dist",
  "framework": "my-project",
  "routes": [
    { "handle": "filesystem" },
    { "src": "/(.*)", "dest": "/index.html" }
  ]
}
```

## Netlify

### Automatic Deployment

1. Connect your Git repository on [netlify.com](https://netlify.com)
2. Set build command: `npm run build`
3. Set publish directory: `dist`
4. Deploy

### CLI Deployment

```bash
# Install Netlify CLI
npm install -g netlify-cli

# Deploy preview
netlify deploy

# Deploy to production
netlify deploy --prod
```

### Redirects

Create a `_redirects` file in your `public/` directory:

```
/*    /index.html   200
```

## Docker

### Dockerfile

```dockerfile
# Build stage
FROM node:20-alpine AS builder
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build

# Production stage
FROM nginx:alpine
COPY --from=builder /app/dist /usr/share/nginx/html
COPY nginx.conf /etc/nginx/conf.d/default.conf
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
```

### Nginx Configuration

```
server {
    listen 80;
    server_name _;
    root /usr/share/nginx/html;
    index index.html;

    location / {
        try_files $uri $uri/ /index.html;
    }

    location /assets {
        expires 1y;
        add_header Cache-Control "public, immutable";
    }
}
```

### Build and Run

```bash
docker build -t my-app .
docker run -p 3000:80 my-app
```

## AWS S3 + CloudFront

### Upload to S3

```bash
# Build
npm run build

# Sync to S3
aws s3 sync dist/ s3://my-bucket-name --delete

# Invalidate CloudFront cache
aws cloudfront create-invalidation \
  --distribution-id EXXXXXXXXXX \
  --paths "/*"
```

### S3 Bucket Configuration

| Setting | Value |
|---------|-------|
| Static website hosting | Enabled |
| Index document | `index.html` |
| Error document | `index.html` |
| Public access | Enabled (or via CloudFront) |

> [!WARNING]
> For SPAs, set the error document to `index.html` to handle client-side routing.

## GitHub Pages

### Using GitHub Actions

Create `.github/workflows/deploy.yml`:

```yaml
name: Deploy to GitHub Pages

on:
  push:
    branches: [main]

jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: 20
      - run: npm ci
      - run: npm run build
      - uses: peaceiris/actions-gh-pages@v3
        with:
          github_token: ${{ secrets.GITHUB_TOKEN }}
          publish_dir: ./dist
```

> [!NOTE]
> Set `base: '/repository-name/'` in your config if deploying to `username.github.io/repository-name`.

## Environment Variables

Set environment variables on your hosting platform:

```bash
# Production environment variables
API_URL=https://api.production.com
NODE_ENV=production
```

Most platforms support environment variables through their dashboard or CLI.

## Performance Checklist

Before deploying to production, verify:

- [x] Production build succeeds without errors
- [x] All pages load correctly
- [x] Environment variables are set
- [x] HTTPS is configured
- [ ] Custom domain is configured
- [ ] CDN caching is enabled
- [ ] Error monitoring is set up
- [ ] Analytics tracking is active

## Next Steps

- [Configuration](/configuration) — Fine-tune your settings
- [Plugins](/guides/plugins) — Add monitoring and analytics plugins
- [API Reference](/api/overview) — Explore server-side options
