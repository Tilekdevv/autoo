# 🚀 Руководство по развертыванию

## Vercel (Рекомендуется)

Vercel - это платформа от создателей Next.js, идеально подходит для развертывания.

### 1. Через GitHub

1. Загрузите проект на GitHub
2. Зайдите на [vercel.com](https://vercel.com)
3. Нажмите "Import Project"
4. Выберите ваш репозиторий
5. Нажмите "Deploy"

### 2. Через CLI

```bash
# Установить Vercel CLI
npm i -g vercel

# Войти в аккаунт
vercel login

# Развернуть
vercel

# Развернуть в production
vercel --prod
```

### 3. Настройки проекта

В Vercel Dashboard:

- **Framework Preset**: Next.js
- **Build Command**: `npm run build`
- **Output Directory**: `.next`
- **Install Command**: `npm install`

---

## Netlify

### 1. Через GitHub

1. Загрузите проект на GitHub
2. Зайдите на [netlify.com](https://netlify.com)
3. Нажмите "Add new site" → "Import an existing project"
4. Выберите ваш репозиторий
5. Настройте:
   - **Build command**: `npm run build`
   - **Publish directory**: `.next`
6. Нажмите "Deploy"

### 2. Через CLI

```bash
# Установить Netlify CLI
npm i -g netlify-cli

# Войти в аккаунт
netlify login

# Развернуть
netlify deploy

# Развернуть в production
netlify deploy --prod
```

---

## Railway

### 1. Через GitHub

1. Загрузите проект на GitHub
2. Зайдите на [railway.app](https://railway.app)
3. Нажмите "New Project" → "Deploy from GitHub repo"
4. Выберите ваш репозиторий
5. Railway автоматически определит Next.js

### 2. Настройки

Добавьте в `package.json`:

```json
{
  "scripts": {
    "dev": "next dev",
    "build": "next build",
    "start": "next start -p $PORT"
  }
}
```

---

## Docker

### 1. Создать Dockerfile

```dockerfile
FROM node:18-alpine AS base

# Install dependencies only when needed
FROM base AS deps
RUN apk add --no-cache libc6-compat
WORKDIR /app

COPY package.json package-lock.json ./
RUN npm ci

# Rebuild the source code only when needed
FROM base AS builder
WORKDIR /app
COPY --from=deps /app/node_modules ./node_modules
COPY . .

RUN npm run build

# Production image, copy all the files and run next
FROM base AS runner
WORKDIR /app

ENV NODE_ENV production

RUN addgroup --system --gid 1001 nodejs
RUN adduser --system --uid 1001 nextjs

COPY --from=builder /app/public ./public
COPY --from=builder --chown=nextjs:nodejs /app/.next/standalone ./
COPY --from=builder --chown=nextjs:nodejs /app/.next/static ./.next/static

USER nextjs

EXPOSE 3000

ENV PORT 3000

CMD ["node", "server.js"]
```

### 2. Создать .dockerignore

```
node_modules
.next
.git
.gitignore
README.md
.env*.local
```

### 3. Обновить next.config.js

```js
/** @type {import('next').NextConfig} */
const nextConfig = {
  output: "standalone",
};

module.exports = nextConfig;
```

### 4. Собрать и запустить

```bash
# Собрать образ
docker build -t autoparts-mobile .

# Запустить контейнер
docker run -p 3000:3000 autoparts-mobile
```

---

## VPS (Ubuntu/Debian)

### 1. Подготовка сервера

```bash
# Обновить систему
sudo apt update && sudo apt upgrade -y

# Установить Node.js
curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
sudo apt install -y nodejs

# Установить PM2
sudo npm install -g pm2

# Установить Nginx
sudo apt install -y nginx
```

### 2. Загрузить проект

```bash
# Клонировать репозиторий
git clone https://github.com/your-username/autoparts-mobile.git
cd autoparts-mobile

# Установить зависимости
npm install

# Собрать проект
npm run build
```

### 3. Настроить PM2

```bash
# Запустить приложение
pm2 start npm --name "autoparts" -- start

# Автозапуск при перезагрузке
pm2 startup
pm2 save
```

### 4. Настроить Nginx

Создайте `/etc/nginx/sites-available/autoparts`:

```nginx
server {
    listen 80;
    server_name your-domain.com;

    location / {
        proxy_pass http://localhost:3000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
    }
}
```

Активируйте конфигурацию:

```bash
sudo ln -s /etc/nginx/sites-available/autoparts /etc/nginx/sites-enabled/
sudo nginx -t
sudo systemctl restart nginx
```

### 5. Настроить SSL (Let's Encrypt)

```bash
# Установить Certbot
sudo apt install -y certbot python3-certbot-nginx

# Получить сертификат
sudo certbot --nginx -d your-domain.com

# Автообновление сертификата
sudo certbot renew --dry-run
```

---

## Переменные окружения

### 1. Создать .env.local

```env
# API
NEXT_PUBLIC_API_URL=https://api.example.com

# Analytics
NEXT_PUBLIC_GA_ID=G-XXXXXXXXXX

# Другие переменные
NEXT_PUBLIC_SITE_URL=https://autoparts.com
```

### 2. Использовать в коде

```tsx
const apiUrl = process.env.NEXT_PUBLIC_API_URL;
```

### 3. Настроить в Vercel

1. Зайдите в Settings → Environment Variables
2. Добавьте переменные
3. Выберите окружение (Production, Preview, Development)

---

## Оптимизация для production

### 1. Включить compression

В `next.config.js`:

```js
module.exports = {
  compress: true,
};
```

### 2. Оптимизировать изображения

```js
module.exports = {
  images: {
    formats: ["image/avif", "image/webp"],
    deviceSizes: [640, 750, 828, 1080, 1200],
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
  },
};
```

### 3. Включить SWC minification

```js
module.exports = {
  swcMinify: true,
};
```

### 4. Настроить кэширование

```js
module.exports = {
  async headers() {
    return [
      {
        source: "/:all*(svg|jpg|png|webp|avif)",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=31536000, immutable",
          },
        ],
      },
    ];
  },
};
```

---

## Мониторинг

### 1. Vercel Analytics

```bash
npm install @vercel/analytics
```

В `app/layout.tsx`:

```tsx
import { Analytics } from "@vercel/analytics/react";

export default function RootLayout({ children }) {
  return (
    <html>
      <body>
        {children}
        <Analytics />
      </body>
    </html>
  );
}
```

### 2. Google Analytics

```bash
npm install @next/third-parties
```

В `app/layout.tsx`:

```tsx
import { GoogleAnalytics } from "@next/third-parties/google";

export default function RootLayout({ children }) {
  return (
    <html>
      <body>
        {children}
        <GoogleAnalytics gaId="G-XXXXXXXXXX" />
      </body>
    </html>
  );
}
```

### 3. Sentry (Error tracking)

```bash
npm install @sentry/nextjs
```

Запустите:

```bash
npx @sentry/wizard@latest -i nextjs
```

---

## CI/CD

### GitHub Actions

Создайте `.github/workflows/deploy.yml`:

```yaml
name: Deploy

on:
  push:
    branches: [main]

jobs:
  deploy:
    runs-on: ubuntu-latest

    steps:
      - uses: actions/checkout@v3

      - name: Setup Node.js
        uses: actions/setup-node@v3
        with:
          node-version: "18"

      - name: Install dependencies
        run: npm ci

      - name: Build
        run: npm run build

      - name: Deploy to Vercel
        uses: amondnet/vercel-action@v20
        with:
          vercel-token: ${{ secrets.VERCEL_TOKEN }}
          vercel-org-id: ${{ secrets.ORG_ID }}
          vercel-project-id: ${{ secrets.PROJECT_ID }}
          vercel-args: "--prod"
```

---

## Проверка перед деплоем

### 1. Checklist

- [ ] Все зависимости установлены
- [ ] Проект собирается без ошибок (`npm run build`)
- [ ] Нет TypeScript ошибок
- [ ] Нет ESLint ошибок
- [ ] Все изображения оптимизированы
- [ ] Переменные окружения настроены
- [ ] Мета-теги настроены (SEO)
- [ ] Favicon добавлен
- [ ] robots.txt создан
- [ ] sitemap.xml создан

### 2. Команды проверки

```bash
# Проверить сборку
npm run build

# Проверить TypeScript
npx tsc --noEmit

# Проверить ESLint
npm run lint

# Запустить production локально
npm run build && npm start
```

---

## Домен

### 1. Настроить в Vercel

1. Зайдите в Settings → Domains
2. Добавьте ваш домен
3. Настройте DNS записи у регистратора:

```
Type: A
Name: @
Value: 76.76.21.21

Type: CNAME
Name: www
Value: cname.vercel-dns.com
```

### 2. Настроить в Netlify

1. Зайдите в Domain settings
2. Добавьте ваш домен
3. Настройте DNS записи:

```
Type: A
Name: @
Value: 75.2.60.5

Type: CNAME
Name: www
Value: your-site.netlify.app
```

---

## Резервное копирование

### 1. База данных (если используется)

```bash
# MongoDB
mongodump --uri="mongodb://..." --out=/backup

# PostgreSQL
pg_dump dbname > backup.sql
```

### 2. Файлы

```bash
# Создать backup
tar -czf backup-$(date +%Y%m%d).tar.gz /path/to/project

# Загрузить на S3
aws s3 cp backup.tar.gz s3://bucket-name/
```

---

## Troubleshooting

### Ошибка: "Module not found"

```bash
# Очистить кэш и переустановить
rm -rf node_modules package-lock.json
npm install
```

### Ошибка: "Build failed"

```bash
# Проверить логи
npm run build

# Проверить версию Node.js
node --version  # Должна быть >= 18
```

### Ошибка: "Port already in use"

```bash
# Найти процесс
lsof -i :3000

# Убить процесс
kill -9 <PID>
```

---

## Полезные ссылки

- [Vercel Docs](https://vercel.com/docs)
- [Netlify Docs](https://docs.netlify.com)
- [Railway Docs](https://docs.railway.app)
- [Next.js Deployment](https://nextjs.org/docs/deployment)
- [Docker Docs](https://docs.docker.com)
