# Premium Mobile Banners

Современные premium баннеры для мобильного сайта автозапчастей с glassmorphism эффектами и luxury дизайном.

## 🎨 Компоненты

### 1. HeroPromoBanner

Большой hero баннер с premium эффектами для главной страницы.

**Особенности:**

- Высота 280px для максимального визуального эффекта
- Анимированные градиенты
- Круглый badge со скидкой
- Декоративные blur элементы
- Glassmorphism слои
- CTA кнопка с hover эффектами

**Использование:**

```tsx
import { HeroPromoBanner } from "@/components/PromoBanners";

<HeroPromoBanner />;
```

### 2. CompactPromoBanners

Компактные баннеры в сетке 3x1 для быстрого доступа к акциям.

**Особенности:**

- Квадратный формат (aspect-square)
- Минималистичный дизайн
- Иконки для быстрой идентификации
- Разные градиенты для каждого баннера
- Hover эффекты

**Использование:**

```tsx
import { CompactPromoBanners } from "@/components/PromoBanners";

<CompactPromoBanners />;
```

### 3. PromoBanners

Полноразмерные баннеры с детальной информацией об акциях.

**Особенности:**

- Полная ширина экрана
- Детальное описание акции
- Badge с типом акции
- Иконки для визуальной идентификации
- CTA кнопки
- Анимированные hover эффекты

**Использование:**

```tsx
import PromoBanners from "@/components/PromoBanners";

<PromoBanners />;
```

## 🎯 Типы баннеров

### Акции (Tag)

- Скидки и распродажи
- Специальные предложения
- Сезонные акции

### Новинки (Sparkles)

- Новые товары
- Премиум запчасти
- Эксклюзивные предложения

### Хиты продаж (TrendingUp)

- Популярные товары
- Бестселлеры
- Рекомендации

### Быстрая доставка (Zap)

- Срочная доставка
- Бесплатная доставка
- Экспресс заказы

## 🎨 Дизайн система

### Градиенты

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

### Эффекты

**Glassmorphism:**

- `backdrop-blur-xl`
- `bg-white/10`
- `border border-white/20`

**Dark Overlay:**

- `bg-black/60` для основного слоя
- `bg-gradient-to-br from-black/60 via-black/40 to-black/60`

**Hover Effects:**

- Scale: `whileTap={{ scale: 0.98 }}`
- Gradient animation
- Opacity transitions

### Анимации

**Появление:**

```tsx
initial={{ opacity: 0, y: 30 }}
whileInView={{ opacity: 1, y: 0 }}
viewport={{ once: true }}
transition={{ delay: index * 0.1 }}
```

**Hover:**

```tsx
whileHover={{ scale: 1.05 }}
whileTap={{ scale: 0.95 }}
```

**Фоновая анимация:**

```tsx
animate={{
  backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"],
}}
transition={{
  duration: 5,
  repeat: Infinity,
  ease: "linear",
}}
```

## 📱 Адаптивность

### Mobile First

- Все баннеры оптимизированы для мобильных устройств
- Touch-friendly кнопки (минимум 44x44px)
- Оптимальные размеры текста
- Правильные отступы для удобства

### Размеры

**HeroPromoBanner:**

- Высота: 280px
- Padding: 32px
- Border radius: 24px

**CompactPromoBanners:**

- Aspect ratio: 1:1 (квадрат)
- Gap: 12px
- Border radius: 16px

**PromoBanners:**

- Padding: 24px
- Gap между баннерами: 16px
- Border radius: 24px

## 🚀 Производительность

### Оптимизации

- Использование CSS градиентов вместо изображений
- Lazy loading с `whileInView`
- Оптимизированные анимации с `framer-motion`
- Минимальное количество DOM элементов

### Best Practices

- Используйте `viewport={{ once: true }}` для анимаций
- Применяйте `will-change` для анимируемых элементов
- Оптимизируйте blur эффекты

## 🎭 Кастомизация

### Изменение градиентов

```tsx
const banners = [
  {
    image: "linear-gradient(135deg, #YOUR_COLOR_1 0%, #YOUR_COLOR_2 100%)",
    // ...
  },
];
```

### Добавление новых баннеров

```tsx
{
  id: 5,
  title: "Ваш заголовок",
  subtitle: "Подзаголовок",
  description: "Описание акции",
  image: "linear-gradient(...)",
  icon: YourIcon,
  badge: "BADGE",
  cta: "Текст кнопки",
}
```

### Изменение иконок

```tsx
import { YourIcon } from "lucide-react";

icon: YourIcon,
```

## 📊 Примеры использования

### На главной странице

```tsx
export default function Home() {
  return (
    <main>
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

### На странице акций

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

## 🎨 Цветовая палитра

### Primary Colors

- Primary: `#f5c211` (золотой)
- Yellow: `#ffd700` (яркий золотой)

### Gradient Colors

- Purple: `#667eea`, `#764ba2`
- Pink: `#f093fb`, `#f5576c`
- Blue: `#4facfe`, `#00f2fe`
- Orange: `#fa709a`, `#fee140`

### Background

- Dark: `#0a0a0a`
- Glass: `rgba(255, 255, 255, 0.1)`

## 🔧 Технологии

- **React** - UI библиотека
- **TypeScript** - Типизация
- **Framer Motion** - Анимации
- **Tailwind CSS** - Стилизация
- **Lucide React** - Иконки

## 📝 Демо

Посмотреть все баннеры в действии:

```
/banners-demo
```

## 🎯 Рекомендации

1. **Используйте HeroPromoBanner** для главной акции на главной странице
2. **CompactPromoBanners** отлично подходят для быстрого доступа к категориям акций
3. **PromoBanners** используйте для детального списка всех акций
4. Комбинируйте разные типы баннеров для лучшего UX
5. Обновляйте контент баннеров регулярно
6. Используйте релевантные иконки для каждого типа акции
7. Тестируйте на реальных устройствах

## 🌟 Особенности

- ✨ Glassmorphism эффекты
- 🎨 Premium градиенты
- 🌊 Плавные анимации
- 📱 Mobile-first дизайн
- 🎯 Touch-friendly интерфейс
- 🔥 Современный automotive стиль
- 💎 Luxury атмосфера
- ⚡ Оптимизированная производительность
