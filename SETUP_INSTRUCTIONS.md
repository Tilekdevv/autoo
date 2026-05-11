# 🚀 Setup Instructions

## ✅ Проблема с изображениями решена!

Конфигурация Next.js обновлена для работы с внешними изображениями.

---

## 📋 Быстрый старт

### Шаг 1: Остановите dev сервер

Если сервер запущен, остановите его:

- Нажмите `Ctrl+C` в терминале

### Шаг 2: Перезапустите сервер

```bash
cd autoparts-mobile
npm run dev
```

### Шаг 3: Откройте в браузере

```
http://localhost:3000
```

**Готово!** Все изображения должны загружаться корректно.

---

## 🎨 Что вы увидите:

### Главная страница (`/`)

- ✅ Premium Mobile Header с анимированным логотипом
- ✅ Banner Slider с реалистичными automotive фото
- ✅ Search Input с glassmorphism
- ✅ Categories Grid
- ✅ Car Search
- ✅ Compact Promo Banners
- ✅ Brands
- ✅ Full Promo Banners
- ✅ Product Grid с 8 товарами
- ✅ Mobile Filters (floating button)
- ✅ Bottom Navigation

### Демо страницы

- `/slider-demo` - Демонстрация banner slider
- `/banners-demo` - Демонстрация promo banners

---

## 🔧 Что было исправлено:

### `next.config.ts`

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

Эта конфигурация позволяет Next.js:

- ✅ Загружать изображения из Unsplash
- ✅ Оптимизировать изображения автоматически
- ✅ Использовать lazy loading
- ✅ Генерировать responsive изображения

---

## 🖼️ Используемые изображения:

### Product Cards

- Тормозные системы
- Масляные фильтры
- Свечи зажигания
- Амортизаторы
- Аккумуляторы
- Воздушные фильтры

### Banner Slider

- Brake systems (тормозные диски)
- Engine parts (детали двигателя)
- Luxury wheels (колесные диски)

Все изображения:

- 📸 High-quality (800px, 80-90% quality)
- 🎨 Realistic automotive photos
- ⚡ Optimized by Next/Image
- 🌐 From Unsplash (free to use)

---

## 🎯 Альтернативные варианты:

### Вариант 1: Локальные изображения

Если не хотите использовать внешние изображения:

1. Создайте папку `public/images/`
2. Скачайте изображения
3. Обновите пути в компонентах:

```typescript
// В ProductGrid.tsx
image: "/images/product-1.jpg";
```

### Вариант 2: Emoji версия (без изображений)

Используйте `ProductCardLocal.tsx` вместо `ProductCard.tsx`:

```typescript
import ProductCardLocal from "@/components/ProductCardLocal";

// В ProductGrid.tsx
<ProductCardLocal
  emoji="🛞"
  // ... остальные props
/>
```

---

## 📱 Тестирование на мобильных:

### Chrome DevTools

1. Откройте DevTools (F12)
2. Toggle Device Toolbar (Ctrl+Shift+M)
3. Выберите iPhone или другое устройство
4. Тестируйте swipe, tap, scroll

### Реальное устройство

1. Найдите IP адрес компьютера
2. Откройте `http://YOUR_IP:3000` на телефоне
3. Убедитесь, что устройства в одной сети

---

## 🐛 Troubleshooting

### Изображения не загружаются

**Проблема:** Ошибка "hostname is not configured"

**Решение:**

1. Проверьте `next.config.ts`
2. Перезапустите dev сервер
3. Очистите кэш браузера (Ctrl+Shift+R)

### Медленная загрузка

**Проблема:** Изображения загружаются долго

**Решение:**

1. Используйте локальные изображения
2. Уменьшите размер изображений
3. Проверьте интернет соединение

### Ошибки в консоли

**Проблема:** TypeScript или ESLint ошибки

**Решение:**

```bash
npm run build
```

Если есть ошибки, они будут показаны.

---

## 📚 Документация

Подробная документация по каждому компоненту:

- [HEADER.md](./HEADER.md) - Premium Mobile Header
- [SLIDER.md](./SLIDER.md) - Premium Banner Slider
- [BANNERS.md](./BANNERS.md) - Premium Promo Banners
- [FILTERS.md](./FILTERS.md) - Mobile Filters
- [PREMIUM_COMPONENTS.md](./PREMIUM_COMPONENTS.md) - Обзор компонентов

---

## 🎨 Кастомизация

### Изменить изображения

В `ProductGrid.tsx`:

```typescript
const products = [
  {
    id: "1",
    name: "Ваш товар",
    image: "https://your-image-url.jpg", // Измените URL
    // ...
  },
];
```

### Изменить цвета

В `tailwind.config.ts`:

```typescript
colors: {
  primary: "#YOUR_COLOR", // Измените primary цвет
}
```

### Добавить товары

В `ProductGrid.tsx` добавьте новые объекты в массив `products`.

---

## ✅ Checklist

Перед запуском убедитесь:

- [ ] Node.js установлен (v18+)
- [ ] Зависимости установлены (`npm install`)
- [ ] `next.config.ts` обновлен
- [ ] Dev сервер перезапущен
- [ ] Браузер открыт на `localhost:3000`

---

## 🎉 Готово!

Ваш premium mobile ecommerce сайт готов к использованию!

**Основные фичи:**

- ✨ Glassmorphism дизайн
- 🎬 Cinematic banner slider
- 🛍️ Premium product cards
- 🔍 Advanced mobile filters
- 📱 Touch-friendly UI
- ⚡ 60 FPS animations
- 🎨 Luxury automotive style

**Наслаждайтесь!** 🚀

---

Создано с ❤️ для AutoParts Premium
