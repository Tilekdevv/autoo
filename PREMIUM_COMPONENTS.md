# Premium Mobile Components

Коллекция современных premium компонентов для мобильного сайта автозапчастей.

## 🎨 Новые компоненты

### 1. Premium Mobile Header

Современный mobile header с glassmorphism эффектами и анимированным automotive логотипом.

**Файл:** `components/Header.tsx`

**Особенности:**

- ✨ Glassmorphism с динамическим blur
- 🎯 Sticky позиционирование
- 🎨 Анимированный premium логотип
- 📱 Touch-friendly кнопки (44x44px)
- 🌊 Плавные анимации
- 📋 Выдвижное боковое меню
- 🔍 Кнопки поиска и фильтров

**Использование:**

```tsx
import Header from "@/components/Header";

<Header />;
```

**Демо:** Доступен на всех страницах (sticky header)

**Документация:** [HEADER.md](./HEADER.md)

---

### 2. Premium Promo Banners

Три типа баннеров для акций и специальных предложений.

**Файл:** `components/PromoBanners.tsx`

#### 2.1 HeroPromoBanner

Большой hero баннер для главной акции.

**Особенности:**

- 📐 Высота 280px
- 🎨 Анимированные градиенты
- 💎 Круглый badge со скидкой
- ✨ Декоративные blur элементы
- 🎯 Premium CTA кнопка

**Использование:**

```tsx
import { HeroPromoBanner } from "@/components/PromoBanners";

<HeroPromoBanner />;
```

#### 2.2 CompactPromoBanners

Компактные баннеры в сетке 3x1.

**Особенности:**

- 📱 Квадратный формат
- 🎨 Разные градиенты
- 🎯 Минималистичный дизайн
- ⚡ Быстрый доступ к акциям

**Использование:**

```tsx
import { CompactPromoBanners } from "@/components/PromoBanners";

<CompactPromoBanners />;
```

#### 2.3 PromoBanners

Полноразмерные баннеры с детальной информацией.

**Особенности:**

- 📋 Детальное описание
- 🏷️ Badge с типом акции
- 🎨 Иконки для идентификации
- 🔥 Hover эффекты
- 📱 Full width дизайн

**Использование:**

```tsx
import PromoBanners from "@/components/PromoBanners";

<PromoBanners />;
```

**Демо:** `/banners-demo`

**Документация:** [BANNERS.md](./BANNERS.md)

---

## 🚀 Быстрый старт

### 1. Установка зависимостей

```bash
cd autoparts-mobile
npm install
```

### 2. Запуск dev сервера

```bash
npm run dev
```

### 3. Открыть в браузере

```
http://localhost:3000
```

### 4. Просмотр демо

- **Главная страница:** `http://localhost:3000`
- **Демо баннеров:** `http://localhost:3000/banners-demo`
- **Демо header:** Доступен на всех страницах

---

## 📁 Структура файлов

```
autoparts-mobile/
├── components/
│   ├── Header.tsx              # Premium mobile header
│   ├── PromoBanners.tsx        # Все типы баннеров
│   ├── Logo.tsx                # Компонент логотипа
│   └── ...
├── app/
│   ├── page.tsx                # Главная страница
│   ├── banners-demo/
│   │   └── page.tsx            # Демо баннеров
│   └── ...
├── HEADER.md                   # Документация header
├── BANNERS.md                  # Документация баннеров
└── PREMIUM_COMPONENTS.md       # Этот файл
```

---

## 🎨 Дизайн система

### Цветовая палитра

**Primary Colors:**

```css
--primary: #f5c211; /* Золотой */
--primary-foreground: #0a0a0a; /* Черный */
--yellow: #ffd700; /* Яркий золотой */
```

**Gradients:**

```css
/* Purple to Pink */
linear-gradient(135deg, #667eea 0%, #764ba2 100%)

/* Pink to Red */
linear-gradient(135deg, #f093fb 0%, #f5576c 100%)

/* Blue to Cyan */
linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)

/* Orange to Yellow */
linear-gradient(135deg, #fa709a 0%, #fee140 100%)
```

**Background:**

```css
--background: #0a0a0a;
--glass: rgba(255, 255, 255, 0.05);
--glass-strong: rgba(255, 255, 255, 0.1);
```

### Glassmorphism

**Basic Glass:**

```css
.glass {
  background: rgba(255, 255, 255, 0.05);
  backdrop-filter: blur(12px);
  border: 1px solid rgba(255, 255, 255, 0.1);
}
```

**Strong Glass:**

```css
.glass-strong {
  background: rgba(255, 255, 255, 0.1);
  backdrop-filter: blur(24px);
  border: 1px solid rgba(255, 255, 255, 0.15);
}
```

### Border Radius

```css
--radius-sm: 12px; /* rounded-xl */
--radius-md: 16px; /* rounded-2xl */
--radius-lg: 24px; /* rounded-3xl */
```

### Spacing

```css
--spacing-xs: 8px; /* gap-2 */
--spacing-sm: 12px; /* gap-3 */
--spacing-md: 16px; /* gap-4 */
--spacing-lg: 24px; /* gap-6 */
--spacing-xl: 32px; /* gap-8 */
```

---

## 🌊 Анимации

### Framer Motion

**Появление:**

```tsx
initial={{ opacity: 0, y: 20 }}
whileInView={{ opacity: 1, y: 0 }}
viewport={{ once: true }}
transition={{ duration: 0.6 }}
```

**Hover:**

```tsx
whileHover={{ scale: 1.05 }}
whileTap={{ scale: 0.95 }}
```

**Последовательное появление:**

```tsx
transition={{ delay: index * 0.1 }}
```

**Spring анимация:**

```tsx
transition={{ type: "spring", damping: 30, stiffness: 300 }}
```

---

## 📱 Mobile-First подход

### Touch Targets

Все интерактивные элементы имеют минимальный размер **44x44px** для удобства использования на мобильных устройствах.

### Viewport Optimization

```tsx
viewport={{ once: true }}
```

Анимации запускаются только один раз для оптимизации производительности.

### Responsive Design

Все компоненты оптимизированы для мобильных устройств с учетом:

- Размеров экрана
- Touch взаимодействия
- Производительности
- Читаемости текста

---

## 🎯 Типы акций

### 🏷️ Tag - Скидки

- Распродажи
- Специальные предложения
- Сезонные акции

### ✨ Sparkles - Новинки

- Новые товары
- Премиум запчасти
- Эксклюзивные предложения

### 📈 TrendingUp - Хиты

- Популярные товары
- Бестселлеры
- Рекомендации

### ⚡ Zap - Доставка

- Срочная доставка
- Бесплатная доставка
- Экспресс заказы

---

## 🔧 Кастомизация

### Изменение цветов

**Header Logo:**

```tsx
// В components/Header.tsx
<linearGradient id="logoGradient">
  <stop offset="0%" stopColor="#YOUR_COLOR" />
  <stop offset="50%" stopColor="#YOUR_COLOR" />
  <stop offset="100%" stopColor="#YOUR_COLOR" />
</linearGradient>
```

**Banner Gradients:**

```tsx
// В components/PromoBanners.tsx
{
  image: "linear-gradient(135deg, #COLOR1 0%, #COLOR2 100%)",
}
```

### Добавление баннеров

```tsx
const banners = [
  {
    id: 5,
    title: "Ваш заголовок",
    subtitle: "Подзаголовок",
    description: "Описание",
    image: "linear-gradient(...)",
    icon: YourIcon,
    badge: "BADGE",
    cta: "Кнопка",
  },
];
```

### Изменение меню

```tsx
// В components/Header.tsx
const menuItems = [
  { label: "Новый пункт", href: "/new", icon: "🆕" },
  // ...
];
```

---

## 🚀 Производительность

### Оптимизации

1. **CSS Gradients** вместо изображений
2. **Lazy Loading** с `whileInView`
3. **Viewport Once** для анимаций
4. **Transform** вместо position для анимаций
5. **Will-change** для анимируемых элементов

### Best Practices

```tsx
// ✅ Хорошо
<motion.div
  whileInView={{ opacity: 1 }}
  viewport={{ once: true }}
/>

// ❌ Плохо
<motion.div
  animate={{ opacity: 1 }}
  // Анимация на каждом рендере
/>
```

---

## 📊 Примеры использования

### Главная страница

```tsx
import Header from "@/components/Header";
import {
  HeroPromoBanner,
  CompactPromoBanners,
} from "@/components/PromoBanners";
import PromoBanners from "@/components/PromoBanners";

export default function Home() {
  return (
    <main>
      <Header />
      <HeroModern />
      <Categories />
      <HeroPromoBanner />
      <CarSearch />
      <CompactPromoBanners />
      <Brands />
      <PromoBanners />
      <ProductGrid />
    </main>
  );
}
```

### Страница акций

```tsx
export default function DealsPage() {
  return (
    <main>
      <Header />
      <HeroPromoBanner />
      <PromoBanners />
      <Footer />
    </main>
  );
}
```

---

## 🌟 Особенности

- ✨ **Glassmorphism** - современные полупрозрачные эффекты
- 🎨 **Premium Gradients** - роскошные градиенты
- 🌊 **Smooth Animations** - плавные анимации
- 📱 **Mobile-First** - оптимизация для мобильных
- 🎯 **Touch-Friendly** - удобные touch targets
- 🔥 **Modern Design** - современный automotive стиль
- 💎 **Luxury Feel** - премиум атмосфера
- ⚡ **Optimized** - высокая производительность

---

## 📚 Документация

- [HEADER.md](./HEADER.md) - Подробная документация по Header
- [BANNERS.md](./BANNERS.md) - Подробная документация по Banners
- [COMPONENTS.md](./COMPONENTS.md) - Общая документация по компонентам
- [GETTING_STARTED.md](./GETTING_STARTED.md) - Руководство по началу работы

---

## 🎓 Обучающие материалы

### Framer Motion

- [Официальная документация](https://www.framer.com/motion/)
- Анимации: `initial`, `animate`, `whileInView`
- Transitions: `duration`, `delay`, `ease`
- Gestures: `whileHover`, `whileTap`

### Tailwind CSS

- [Официальная документация](https://tailwindcss.com/)
- Glassmorphism: `backdrop-blur`, `bg-opacity`
- Gradients: `bg-gradient-to-r`, `from-`, `to-`
- Spacing: `p-`, `m-`, `gap-`

### TypeScript

- [Официальная документация](https://www.typescriptlang.org/)
- Props typing
- Component interfaces
- Type safety

---

## 🤝 Поддержка

Если у вас возникли вопросы или проблемы:

1. Проверьте документацию
2. Посмотрите примеры в `/banners-demo`
3. Изучите исходный код компонентов
4. Проверьте консоль браузера на ошибки

---

## 📝 Changelog

### v1.0.0 (2026-05-11)

- ✨ Добавлен Premium Mobile Header
- ✨ Добавлены Premium Promo Banners
- 🎨 Улучшен дизайн логотипа
- 🌊 Добавлены плавные анимации
- 📱 Оптимизация для мобильных устройств
- 📚 Создана документация

---

## 🎯 Roadmap

### Планируется

- [ ] Добавить поиск в header
- [ ] Реализовать фильтры
- [ ] Добавить корзину
- [ ] Создать страницу акций
- [ ] Добавить больше вариантов баннеров
- [ ] Интеграция с API
- [ ] A/B тестирование баннеров
- [ ] Аналитика кликов

---

## 💡 Tips & Tricks

### 1. Оптимизация blur эффектов

```tsx
// Используйте transform вместо filter для анимаций
style={{ backdropFilter: headerBlur }}
```

### 2. Touch-friendly размеры

```tsx
// Минимум 44x44px для кнопок
className = "w-11 h-11"; // 44px
```

### 3. Viewport optimization

```tsx
// Анимация только один раз
viewport={{ once: true }}
```

### 4. Градиенты для производительности

```tsx
// CSS градиенты вместо изображений
background: "linear-gradient(...)";
```

### 5. Lazy loading

```tsx
// Анимация при появлении в viewport
whileInView={{ opacity: 1 }}
```

---

Создано с ❤️ для AutoParts Premium
