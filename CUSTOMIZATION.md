# 🎨 Руководство по кастомизации

## Изменение цветовой схемы

### 1. Изменить primary цвет (золотой)

В `app/globals.css`:

```css
:root {
  --primary: 47 96% 53%; /* Золотой */
  /* Замените на: */
  --primary: 217 91% 60%; /* Синий */
  --primary: 142 76% 36%; /* Зеленый */
  --primary: 0 84% 60%; /* Красный */
}
```

### 2. Изменить фоновый цвет

```css
:root {
  --background: 240 10% 3.9%; /* Очень темный */
  /* Замените на: */
  --background: 240 10% 10%; /* Темный */
  --background: 0 0% 100%; /* Светлый */
}
```

### 3. Создать светлую тему

```css
:root {
  --background: 0 0% 100%;
  --foreground: 240 10% 3.9%;
  --card: 0 0% 98%;
  --card-foreground: 240 10% 3.9%;
  --primary: 47 96% 53%;
  --primary-foreground: 0 0% 100%;
  --secondary: 240 4.8% 95.9%;
  --secondary-foreground: 240 5.9% 10%;
  --accent: 240 4.8% 95.9%;
  --accent-foreground: 240 5.9% 10%;
  --muted: 240 4.8% 95.9%;
  --muted-foreground: 240 3.8% 46.1%;
}
```

---

## Изменение шрифтов

### 1. Использовать другой Google Font

В `app/layout.tsx`:

```tsx
import { Montserrat } from "next/font/google";

const montserrat = Montserrat({
  subsets: ["latin", "cyrillic"],
  variable: "--font-montserrat",
});

// В body:
<body className={`${montserrat.variable} font-sans`}>
```

### 2. Добавить несколько шрифтов

```tsx
import { Inter, Roboto } from "next/font/google";

const inter = Inter({
  subsets: ["latin", "cyrillic"],
  variable: "--font-inter",
});

const roboto = Roboto({
  weight: ["400", "700"],
  subsets: ["latin", "cyrillic"],
  variable: "--font-roboto",
});

<body className={`${inter.variable} ${roboto.variable} font-sans`}>
```

В `tailwind.config.ts`:

```ts
theme: {
  extend: {
    fontFamily: {
      sans: ["var(--font-inter)"],
      heading: ["var(--font-roboto)"],
    },
  },
}
```

---

## Изменение анимаций

### 1. Ускорить/замедлить анимации

В `tailwind.config.ts`:

```ts
animation: {
  "fade-in": "fadeIn 0.3s ease-in-out", // Быстрее
  "slide-up": "slideUp 0.8s ease-out",  // Медленнее
}
```

### 2. Добавить новые анимации

```ts
animation: {
  "bounce-in": "bounceIn 0.5s ease-out",
  "rotate": "rotate 1s linear infinite",
}
keyframes: {
  bounceIn: {
    "0%": { transform: "scale(0.3)", opacity: "0" },
    "50%": { transform: "scale(1.05)" },
    "100%": { transform: "scale(1)", opacity: "1" },
  },
  rotate: {
    "0%": { transform: "rotate(0deg)" },
    "100%": { transform: "rotate(360deg)" },
  },
}
```

### 3. Отключить анимации

В компонентах замените:

```tsx
// Было:
<motion.div
  initial={{ opacity: 0, y: 20 }}
  animate={{ opacity: 1, y: 0 }}
>

// Стало:
<div>
```

---

## Изменение glassmorphism

### 1. Сделать более прозрачным

В `app/globals.css`:

```css
.glass {
  background: rgba(255, 255, 255, 0.03); /* Меньше */
  backdrop-filter: blur(5px); /* Меньше blur */
  border: 1px solid rgba(255, 255, 255, 0.05);
}
```

### 2. Сделать более непрозрачным

```css
.glass {
  background: rgba(255, 255, 255, 0.1); /* Больше */
  backdrop-filter: blur(20px); /* Больше blur */
  border: 1px solid rgba(255, 255, 255, 0.2);
}
```

### 3. Добавить цветной glass

```css
.glass-primary {
  background: rgba(245, 194, 17, 0.1);
  backdrop-filter: blur(10px);
  border: 1px solid rgba(245, 194, 17, 0.2);
}
```

---

## Изменение размеров

### 1. Увеличить размер карточек товаров

В `components/ProductGrid.tsx`:

```tsx
// Было:
<div className="grid grid-cols-2 gap-3">

// Стало (1 колонка):
<div className="grid grid-cols-1 gap-4">
```

### 2. Изменить размер категорий

В `components/Categories.tsx`:

```tsx
// Было:
<div className="grid grid-cols-4 gap-3">

// Стало (3 колонки):
<div className="grid grid-cols-3 gap-4">
```

### 3. Изменить размер иконок

```tsx
// Было:
<Icon className="w-6 h-6" />

// Стало:
<Icon className="w-8 h-8" /> // Больше
<Icon className="w-4 h-4" /> // Меньше
```

---

## Добавление новых категорий

В `components/Categories.tsx`:

```tsx
const categories = [
  { name: "Двигатель", icon: Cog, count: "2.5k" },
  { name: "Тормоза", icon: Disc, count: "1.8k" },
  // Добавьте свои:
  { name: "Масла", icon: Droplet, count: "1.5k" },
  { name: "Фильтры", icon: Filter, count: "2.1k" },
  { name: "Аккумуляторы", icon: Battery, count: "890" },
];
```

Не забудьте импортировать иконки:

```tsx
import { Droplet, Filter, Battery } from "lucide-react";
```

---

## Добавление новых товаров

В `components/ProductGrid.tsx`:

```tsx
const products = [
  {
    name: "Название товара",
    price: 4500,
    oldPrice: 5200, // Опционально
    rating: 4.8,
    reviews: 124,
    image: "🛞", // Эмодзи или URL
    inStock: true,
    badge: "ХИТ", // Опционально
  },
  // Добавьте свои товары...
];
```

---

## Изменение брендов

В `components/Brands.tsx`:

```tsx
const brands = [
  { name: "Bosch", logo: "🔧" },
  { name: "Brembo", logo: "🛞" },
  // Добавьте свои:
  { name: "Shell", logo: "🛢️" },
  { name: "Mobil", logo: "⚙️" },
];
```

---

## Изменение марок автомобилей

В `components/CarSearch.tsx`:

```tsx
const carBrands = [
  { name: "BMW", models: "120+ моделей" },
  { name: "Mercedes", models: "150+ моделей" },
  // Добавьте свои:
  { name: "Lexus", models: "80+ моделей" },
  { name: "Porsche", models: "50+ моделей" },
];
```

---

## Изменение навигации

В `components/BottomNav.tsx`:

```tsx
const navItems = [
  { id: "home", label: "Главная", icon: Home },
  { id: "search", label: "Поиск", icon: Search },
  { id: "cart", label: "Корзина", icon: ShoppingCart, badge: 3 },
  // Добавьте/измените:
  { id: "orders", label: "Заказы", icon: Package, badge: 2 },
  { id: "settings", label: "Настройки", icon: Settings },
];
```

---

## Изменение радиусов скругления

В `tailwind.config.ts`:

```ts
:root {
  --radius: 1rem;  /* По умолчанию */
  /* Измените на: */
  --radius: 0.5rem; /* Меньше */
  --radius: 1.5rem; /* Больше */
  --radius: 0;      /* Без скругления */
}
```

---

## Добавление градиентов

### 1. Новый градиентный текст

В `app/globals.css`:

```css
.text-gradient-blue {
  @apply bg-gradient-to-r from-blue-400 via-blue-500 to-blue-600 bg-clip-text text-transparent;
}

.text-gradient-green {
  @apply bg-gradient-to-r from-green-400 via-green-500 to-green-600 bg-clip-text text-transparent;
}
```

### 2. Градиентный фон

```css
.bg-gradient-primary {
  @apply bg-gradient-to-br from-primary via-yellow-400 to-orange-500;
}
```

---

## Изменение spacing (отступов)

### 1. Глобальные отступы

В компонентах замените:

```tsx
// Было:
<section className="px-4 py-8">

// Стало:
<section className="px-6 py-12"> // Больше
<section className="px-2 py-4">  // Меньше
```

### 2. Gap между элементами

```tsx
// Было:
<div className="space-y-4">

// Стало:
<div className="space-y-6"> // Больше
<div className="space-y-2"> // Меньше
```

---

## Добавление фильтров

В `components/FilterBar.tsx`:

```tsx
const filters = [
  { id: "all", label: "Все", icon: SlidersHorizontal },
  { id: "popular", label: "Популярные", icon: TrendingUp },
  // Добавьте свои:
  { id: "new", label: "Новинки", icon: Sparkles },
  { id: "sale", label: "Скидки", icon: Tag },
  { id: "instock", label: "В наличии", icon: CheckCircle },
];
```

---

## Изменение Hero секции

### 1. Изменить заголовок

В `components/Hero.tsx`:

```tsx
<h1 className="text-4xl font-bold tracking-tight">
  Ваш заголовок
  <br />
  <span className="text-gradient">с градиентом</span>
</h1>
```

### 2. Изменить быстрые категории

```tsx
<motion.div className="grid grid-cols-3 gap-2">
  {["Категория 1", "Категория 2", "Категория 3"].map((item) => (
    <button key={item} className="glass rounded-xl px-3 py-2">
      {item}
    </button>
  ))}
</motion.div>
```

### 3. Убрать фоновый градиент

Удалите или закомментируйте:

```tsx
{
  /* <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[300px] h-[300px] bg-primary/20 rounded-full blur-[100px] -z-10" /> */
}
```

---

## Добавление новых страниц

### 1. Создать страницу товара

Создайте `app/product/[id]/page.tsx`:

```tsx
"use client";

import { useParams } from "next/navigation";

export default function ProductPage() {
  const params = useParams();

  return (
    <div className="min-h-screen p-4">
      <h1>Товар #{params.id}</h1>
      {/* Ваш контент */}
    </div>
  );
}
```

### 2. Создать страницу корзины

Создайте `app/cart/page.tsx`:

```tsx
"use client";

export default function CartPage() {
  return (
    <div className="min-h-screen p-4">
      <h1>Корзина</h1>
      {/* Ваш контент */}
    </div>
  );
}
```

---

## Интеграция с API

### 1. Создать API route

Создайте `app/api/products/route.ts`:

```tsx
import { NextResponse } from "next/server";

export async function GET() {
  const products = [
    // Ваши товары
  ];

  return NextResponse.json(products);
}
```

### 2. Использовать в компоненте

```tsx
"use client";

import { useEffect, useState } from "react";

export default function ProductGrid() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/products")
      .then((res) => res.json())
      .then((data) => {
        setProducts(data);
        setLoading(false);
      });
  }, []);

  if (loading) return <SkeletonLoader />;

  return (
    // Ваш компонент
  );
}
```

---

## Оптимизация производительности

### 1. Lazy loading компонентов

```tsx
import dynamic from "next/dynamic";

const ProductGrid = dynamic(() => import("@/components/ProductGrid"), {
  loading: () => <SkeletonLoader />,
});
```

### 2. Оптимизация изображений

```tsx
import Image from "next/image";

<Image
  src="/product.jpg"
  alt="Product"
  width={300}
  height={300}
  loading="lazy"
/>;
```

### 3. Мемоизация компонентов

```tsx
import { memo } from "react";

const ProductCard = memo(({ name, price, ...props }) => {
  // Компонент
});
```

---

## Добавление PWA

### 1. Установить next-pwa

```bash
npm install next-pwa
```

### 2. Настроить next.config.js

```js
const withPWA = require("next-pwa")({
  dest: "public",
  register: true,
  skipWaiting: true,
});

module.exports = withPWA({
  // Ваша конфигурация
});
```

### 3. Создать manifest.json

В `public/manifest.json`:

```json
{
  "name": "AutoParts",
  "short_name": "AutoParts",
  "description": "Автозапчасти премиум качества",
  "start_url": "/",
  "display": "standalone",
  "background_color": "#0a0a0a",
  "theme_color": "#f5c211",
  "icons": [
    {
      "src": "/icon-192.png",
      "sizes": "192x192",
      "type": "image/png"
    },
    {
      "src": "/icon-512.png",
      "sizes": "512x512",
      "type": "image/png"
    }
  ]
}
```

---

## Полезные ресурсы

- [Tailwind CSS Docs](https://tailwindcss.com/docs)
- [Framer Motion Docs](https://www.framer.com/motion/)
- [Lucide Icons](https://lucide.dev/)
- [Next.js Docs](https://nextjs.org/docs)
- [React Docs](https://react.dev/)
