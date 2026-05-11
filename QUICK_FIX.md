# Quick Fix - Настройка изображений

## Проблема решена! ✅

Добавлена конфигурация для работы с внешними изображениями из Unsplash.

## Что было сделано:

Обновлен файл `next.config.ts`:

```typescript
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
        port: "",
        pathname: "/**",
      },
    ],
  },
};

export default nextConfig;
```

## Как запустить:

1. **Остановите текущий dev сервер** (Ctrl+C в терминале)

2. **Перезапустите сервер:**

```bash
cd autoparts-mobile
npm run dev
```

3. **Откройте в браузере:**

```
http://localhost:3000
```

## Что изменилось:

- ✅ Next.js теперь может загружать изображения из Unsplash
- ✅ Все карточки товаров будут отображаться с реалистичными фото
- ✅ Banner slider будет работать с high-quality изображениями
- ✅ Оптимизация изображений через Next/Image

## Альтернатива (если не хотите использовать внешние изображения):

Можно заменить URL изображений на локальные файлы в папке `public/`:

1. Скачайте изображения
2. Поместите в `public/images/`
3. Обновите пути в компонентах:

```typescript
// Было:
image: "https://images.unsplash.com/photo-...";

// Станет:
image: "/images/product-1.jpg";
```

## Проверка:

После перезапуска вы должны увидеть:

- ✅ Реалистичные фото автозапчастей в карточках
- ✅ Automotive изображения в banner slider
- ✅ Никаких ошибок в консоли

---

**Важно:** После изменения `next.config.ts` всегда нужно перезапускать dev сервер!
