# 🎨 Hero Components Documentation

## Обзор

Созданы 3 премиум версии Hero секций для мобильного сайта автозапчастей, каждая с уникальным дизайном и эффектами.

---

## 🚀 HeroModern

**Файл:** `components/HeroModern.tsx`

### Особенности:

- ✅ Full-screen mobile layout
- ✅ Floating cards с иконками
- ✅ Animated gradient orbs
- ✅ Grid pattern background
- ✅ Automotive icons floating
- ✅ Glassmorphism search bar
- ✅ Quick categories (3 кнопки)
- ✅ Dual CTA buttons
- ✅ Stats section (3 показателя)
- ✅ Smooth animations

### Компоненты:

**Floating Cards:**

```tsx
- Быстрая доставка (Zap icon)
- Гарантия качества (Shield icon)
- Лучшие цены (TrendingUp icon)
```

**Quick Categories:**

```tsx
- Двигатель (2.5k товаров)
- Кузов (1.8k товаров)
- Новинки (320 товаров)
```

**CTA Buttons:**

```tsx
- Primary: "Каталог запчастей" (gradient)
- Secondary: "Подбор по авто" (glass)
```

### Анимации:

- Gradient orbs: scale + opacity (8-10s loop)
- Floating icons: y-axis + rotate (6-7s loop)
- Floating cards: y-axis movement (3-5s loop)
- Stagger animations для элементов

### Использование:

```tsx
import HeroModern from "@/components/HeroModern";

<HeroModern />;
```

---

## 💎 HeroPremium

**Файл:** `components/HeroPremium.tsx`

### Особенности:

- ✅ Parallax scroll effects
- ✅ Animated mesh gradient
- ✅ Particle system (20 частиц)
- ✅ Advanced search bar с анимацией
- ✅ Feature cards (3 карточки)
- ✅ Premium badge с вращением
- ✅ Stats grid (4 показателя)
- ✅ Gradient text animation
- ✅ Box shadow animations
- ✅ Scroll-based opacity/scale

### Компоненты:

**Feature Cards:**

```tsx
- Быстро: Доставка 24ч (yellow-orange gradient)
- Надежно: Гарантия 2 года (blue-cyan gradient)
- Качество: 100% оригинал (purple-pink gradient)
```

**Stats Grid:**

```tsx
- 50k+ товаров в наличии
- 24ч средняя доставка
- 4.9 рейтинг магазина
- 99% довольных клиентов
```

**CTA Buttons:**

```tsx
- Primary: "Открыть каталог" (animated gradient)
- Secondary: "Подбор по VIN" + "По марке авто"
```

### Анимации:

- Mesh gradient: background position (20s loop)
- Particles: random x/y movement + opacity
- Scroll parallax: opacity, scale, y-transform
- Search focus: box-shadow + ring animation
- Shimmer effect на primary button

### Использование:

```tsx
import HeroPremium from "@/components/HeroPremium";

<HeroPremium />;
```

---

## 👑 HeroLuxury

**Файл:** `components/HeroLuxury.tsx`

### Особенности:

- ✅ 3D perspective effect
- ✅ Mouse tracking (rotateX/Y)
- ✅ SVG animated lines
- ✅ Glow orbs с blur
- ✅ Stagger text animation
- ✅ Premium search с glow
- ✅ Feature pills
- ✅ Shimmer effect
- ✅ Video CTA button
- ✅ Ultra premium atmosphere

### Компоненты:

**Luxury Badge:**

```tsx
- Rotating gradient background
- "Luxury Auto Parts" text
- Sparkles icons
```

**Hero Title:**

```tsx
Stagger animation по словам:
- "Премиум" (gradient)
- "запчасти"
- "для вашего"
- "автомобиля"
```

**Feature Pills:**

```tsx
- Доставка 24ч (yellow-orange)
- Гарантия 2 года (blue-cyan)
- 100% оригинал (purple-pink)
```

**CTA Buttons:**

```tsx
- Primary: "Открыть каталог" (shimmer effect)
- Secondary: "Видео-обзор" + "Подбор по VIN"
```

### Анимации:

- 3D perspective: mouse tracking
- SVG lines: pathLength animation
- Glow orbs: scale + opacity (8-10s)
- Badge rotation: 360° (20s loop)
- Search glow: pulsing effect
- Shimmer: x-axis movement (3s loop)
- Stagger text: opacity + y-axis

### Использование:

```tsx
import HeroLuxury from "@/components/HeroLuxury";

<HeroLuxury />;
```

---

## 🎭 Hero Showcase

**Файл:** `app/hero-showcase/page.tsx`

Демо-страница со всеми тремя версиями Hero.

### Особенности:

- Переключатель версий (top fixed)
- Info badge (bottom fixed)
- Smooth transitions между версиями
- Touch-friendly селектор

### Доступ:

```
http://localhost:3000/hero-showcase
```

---

## 🎨 Сравнение версий

| Особенность      | Modern     | Premium  | Luxury    |
| ---------------- | ---------- | -------- | --------- |
| Floating cards   | ✅         | ❌       | ❌        |
| Parallax scroll  | ❌         | ✅       | ❌        |
| 3D perspective   | ❌         | ❌       | ✅        |
| Particle system  | ❌         | ✅       | ❌        |
| Mouse tracking   | ❌         | ❌       | ✅        |
| SVG animations   | ❌         | ❌       | ✅        |
| Quick categories | ✅         | ❌       | ❌        |
| Feature cards    | ❌         | ✅       | ❌        |
| Feature pills    | ❌         | ❌       | ✅        |
| Stats count      | 3          | 4        | 3         |
| CTA buttons      | 2          | 3        | 3         |
| Complexity       | Medium     | High     | Very High |
| Performance      | ⭐⭐⭐⭐⭐ | ⭐⭐⭐⭐ | ⭐⭐⭐⭐  |

---

## 🎯 Когда использовать

### HeroModern

**Используйте когда:**

- Нужен баланс между дизайном и производительностью
- Важна простота и читаемость
- Целевая аудитория - массовый рынок
- Нужны floating cards для акцентов

**Лучше для:**

- Стартапы
- MVP проекты
- Быстрая загрузка критична

### HeroPremium

**Используйте когда:**

- Нужны продвинутые эффекты
- Важен wow-эффект
- Есть ресурсы на оптимизацию
- Нужен parallax scroll

**Лучше для:**

- Established бренды
- Premium сегмент
- Showcase проекты

### HeroLuxury

**Используйте когда:**

- Нужен максимальный wow-эффект
- Целевая аудитория - luxury сегмент
- Производительность не критична
- Нужна уникальность

**Лучше для:**

- Luxury бренды
- Exclusive продукты
- Portfolio проекты

---

## 🛠 Кастомизация

### Изменить цвета

Все компоненты используют CSS переменные:

```css
:root {
  --primary: 47 96% 53%; /* Золотой */
}
```

### Изменить floating cards (Modern)

```tsx
const floatingCards = [
  {
    icon: YourIcon,
    label: "Ваш текст",
    color: "from-color-500 to-color-600",
    position: "top-20 right-4",
  },
];
```

### Изменить feature cards (Premium)

```tsx
const features = [
  {
    icon: YourIcon,
    title: "Заголовок",
    description: "Описание",
    gradient: "from-color-500 to-color-600",
  },
];
```

### Изменить stats

```tsx
const stats = [{ value: "100+", label: "Ваш показатель" }];
```

---

## ⚡ Оптимизация

### Производительность

**Modern:**

- Легкие анимации
- Минимум DOM элементов
- Оптимальный для мобильных

**Premium:**

- Используйте `will-change` для анимаций
- Ограничьте количество частиц
- Debounce scroll events

**Luxury:**

- Throttle mouse tracking
- Используйте `transform` вместо `top/left`
- Lazy load для тяжелых эффектов

### Рекомендации:

```tsx
// Оптимизация mouse tracking
const throttledMouseMove = useCallback(
  throttle((e) => handleMouseMove(e), 16),
  [],
);

// Reduce motion для accessibility
const prefersReducedMotion = window.matchMedia(
  "(prefers-reduced-motion: reduce)",
).matches;
```

---

## 📱 Адаптивность

Все Hero компоненты оптимизированы для:

- iPhone SE (375px)
- iPhone 12/13/14 (390px)
- iPhone 14 Pro Max (428px)
- Android (360px+)

### Breakpoints:

```tsx
// Tailwind breakpoints
sm: 640px  // Tablet
md: 768px  // Desktop (не используется в mobile-first)
```

---

## 🎬 Анимации

### Framer Motion настройки:

```tsx
// Fade in
initial={{ opacity: 0, y: 20 }}
animate={{ opacity: 1, y: 0 }}
transition={{ delay: 0.3 }}

// Scale in
initial={{ opacity: 0, scale: 0.8 }}
animate={{ opacity: 1, scale: 1 }}

// Stagger
transition={{ delay: index * 0.1 }}

// Loop
animate={{ rotate: 360 }}
transition={{ duration: 3, repeat: Infinity }}
```

---

## 🐛 Troubleshooting

### Анимации не работают

```bash
# Проверьте установку framer-motion
npm list framer-motion

# Переустановите если нужно
npm install framer-motion
```

### Blur эффекты не видны

```css
/* Добавьте в globals.css */
.glass-strong {
  backdrop-filter: blur(20px);
  -webkit-backdrop-filter: blur(20px);
}
```

### 3D эффекты не работают (Luxury)

```tsx
// Убедитесь что есть perspective
style={{ transformPerspective: 1000 }}
```

---

## 📚 Дополнительные ресурсы

- [Framer Motion Docs](https://www.framer.com/motion/)
- [Tailwind CSS Docs](https://tailwindcss.com/docs)
- [Lucide Icons](https://lucide.dev/)
- [CSS Glassmorphism](https://css.glass/)

---

## 🎉 Готово!

Выберите подходящую версию Hero для вашего проекта и наслаждайтесь премиум дизайном!

**Демо страницы:**

- `/hero-demo` - HeroModern
- `/hero-showcase` - Все версии с переключателем
