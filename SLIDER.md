# Premium Banner Slider

Современный premium banner slider для мобильного сайта автозапчастей с реалистичными automotive изображениями и cinematic эффектами.

## 🎨 Особенности

### Дизайн

- 🖼️ **Realistic Images** - высококачественные automotive фотографии
- 🎬 **Cinematic Feel** - кинематографическая атмосфера
- 💎 **Glassmorphism** - полупрозрачные overlay эффекты
- 🌊 **Smooth Animations** - плавные spring transitions
- 📱 **Mobile-First** - оптимизирован для мобильных устройств
- 🎨 **Premium Gradients** - роскошные градиенты
- ✨ **Shine Effects** - эффекты блеска
- 🔥 **Dark Overlays** - темные overlay для контраста

### Функциональность

- 👆 **Swipe Support** - свайп влево/вправо
- ⚡ **Auto-Play** - автоматическое переключение (3 сек)
- 🔄 **Infinite Loop** - бесконечная прокрутка
- 📍 **Pagination Dots** - индикаторы слайдов
- 🎯 **Direct Navigation** - переход по клику на dot
- 🎭 **Parallax Effect** - параллакс при переходе
- 💫 **Spring Physics** - физика пружины для анимаций

## 🏗️ Структура

### Компоненты

**PremiumBannerSlider** - полноразмерный слайдер (420px высота)

```tsx
import PremiumBannerSlider from "@/components/PremiumBannerSlider";

<PremiumBannerSlider />;
```

**CompactBannerSlider** - компактная версия (280px высота)

```tsx
import { CompactBannerSlider } from "@/components/PremiumBannerSlider";

<CompactBannerSlider />;
```

### Слайды

Каждый слайд содержит:

```typescript
interface BannerSlide {
  id: number;
  title: string; // Заголовок
  subtitle: string; // Подзаголовок
  cta: string; // Текст кнопки
  image: string; // URL изображения
  icon: any; // Lucide иконка
  gradient: string; // Tailwind градиент
}
```

## 🎨 Слайды

### 1. Тормозные системы

```typescript
{
  title: "Премиум тормозные системы",
  subtitle: "Безопасность на высшем уровне",
  cta: "Смотреть каталог",
  image: "brake-system.jpg",
  icon: Shield,
  gradient: "from-blue-600/80 via-cyan-600/60 to-blue-800/80",
}
```

**Изображение:** Крупный план тормозного диска и суппорта  
**Атмосфера:** Безопасность, надежность, технологии  
**Цвета:** Синий, голубой (доверие, безопасность)

### 2. Двигатели и запчасти

```typescript
{
  title: "Двигатели и запчасти",
  subtitle: "Оригинальное качество",
  cta: "Подобрать деталь",
  image: "engine.jpg",
  icon: Zap,
  gradient: "from-orange-600/80 via-red-600/60 to-orange-800/80",
}
```

**Изображение:** Детали двигателя, моторный отсек  
**Атмосфера:** Мощность, производительность, качество  
**Цвета:** Оранжевый, красный (энергия, мощность)

### 3. Колесные диски

```typescript
{
  title: "Luxury колесные диски",
  subtitle: "Стиль и производительность",
  cta: "Выбрать диски",
  image: "wheels.jpg",
  icon: TrendingUp,
  gradient: "from-purple-600/80 via-pink-600/60 to-purple-800/80",
}
```

**Изображение:** Роскошные колесные диски, спортивный автомобиль  
**Атмосфера:** Стиль, роскошь, премиум  
**Цвета:** Фиолетовый, розовый (роскошь, стиль)

## 🌊 Анимации

### Slide Transitions

**Enter Animation:**

```tsx
enter: (direction: number) => ({
  x: direction > 0 ? "100%" : "-100%",
  opacity: 0,
  scale: 0.95,
});
```

**Center Animation:**

```tsx
center: {
  x: 0,
  opacity: 1,
  scale: 1,
}
```

**Exit Animation:**

```tsx
exit: (direction: number) => ({
  x: direction > 0 ? "-100%" : "100%",
  opacity: 0,
  scale: 0.95,
});
```

**Transition Config:**

```tsx
transition={{
  x: { type: "spring", stiffness: 300, damping: 30 },
  opacity: { duration: 0.3 },
  scale: { duration: 0.3 },
}}
```

### Parallax Effect

```tsx
<motion.div
  initial={{ scale: 1.1 }}
  animate={{ scale: 1 }}
  transition={{ duration: 0.6 }}
>
  {/* Image */}
</motion.div>
```

### Icon Badge Animation

```tsx
<motion.div
  initial={{ scale: 0, rotate: -180 }}
  animate={{ scale: 1, rotate: 0 }}
  transition={{ delay: 0.2, type: "spring", duration: 0.8 }}
>
  {/* Icon */}
</motion.div>
```

### Shine Effect

```tsx
<motion.div
  initial={{ x: "-100%" }}
  animate={{ x: "200%" }}
  transition={{
    duration: 2,
    repeat: Infinity,
    repeatDelay: 3,
    ease: "easeInOut",
  }}
  className="bg-gradient-to-r from-transparent via-white/10 to-transparent"
/>
```

### Glow Pulse

```tsx
<motion.div
  animate={{
    scale: [1, 1.2, 1],
    opacity: [0.3, 0.5, 0.3],
  }}
  transition={{
    duration: 4,
    repeat: Infinity,
    ease: "easeInOut",
  }}
  className="bg-primary/20 blur-3xl"
/>
```

## 👆 Gesture Support

### Drag Configuration

```tsx
drag="x"
dragConstraints={{ left: 0, right: 0 }}
dragElastic={0.2}
onDragEnd={handleDragEnd}
```

### Drag Handler

```tsx
const handleDragEnd = (_: any, info: PanInfo) => {
  const threshold = 50;
  if (info.offset.x > threshold) {
    handlePrev();
  } else if (info.offset.x < -threshold) {
    handleNext();
  }
};
```

**Threshold:** 50px - минимальное расстояние для переключения  
**Elastic:** 0.2 - эластичность при перетаскивании

## ⚡ Auto-Play

```tsx
useEffect(() => {
  const timer = setInterval(() => {
    handleNext();
  }, 3000); // 3 seconds

  return () => clearInterval(timer);
}, [currentIndex]);
```

**Интервал:** 3000ms (3 секунды)  
**Поведение:** Автоматически переключается на следующий слайд  
**Cleanup:** Таймер очищается при размонтировании

## 📍 Pagination Dots

```tsx
<div className="absolute bottom-6 left-0 right-0 flex justify-center gap-2">
  {slides.map((_, index) => (
    <motion.button
      key={index}
      onClick={() => {
        setDirection(index > currentIndex ? 1 : -1);
        setCurrentIndex(index);
      }}
      whileTap={{ scale: 0.9 }}
    >
      <div
        className={`h-1.5 rounded-full transition-all ${
          index === currentIndex ? "w-8 bg-primary" : "w-1.5 bg-white/40"
        }`}
      />
    </motion.button>
  ))}
</div>
```

**Active Dot:** 32px ширина, primary цвет  
**Inactive Dot:** 6px ширина, white/40 цвет  
**Animation:** Layout animation с layoutId

## 🎨 Overlay Layers

### 1. Background Image

```tsx
<div
  className="bg-cover bg-center"
  style={{ backgroundImage: `url(${slide.image})` }}
/>
```

### 2. Gradient Overlay

```tsx
<div className={`bg-gradient-to-br ${slide.gradient}`} />
```

### 3. Dark Overlay

```tsx
<div className="bg-gradient-to-t from-black via-black/50 to-transparent" />
<div className="bg-black/30" />
```

### 4. Glassmorphism

```tsx
<div className="backdrop-blur-[2px]" />
```

### 5. Noise Texture

```tsx
<div
  className="opacity-[0.03]"
  style={{
    backgroundImage: `url("data:image/svg+xml,...")`,
  }}
/>
```

## 📐 Размеры

### Full Slider

- **Height:** 420px
- **Border Radius:** 24px (rounded-3xl)
- **Padding:** 16px (px-4)
- **Content Padding:** 32px (p-8)

### Compact Slider

- **Height:** 280px
- **Border Radius:** 16px (rounded-2xl)
- **Padding:** 16px (px-4)
- **Content Padding:** 24px (p-6)

### Elements

- **Icon Badge:** 56x56px (w-14 h-14)
- **Icon:** 28x28px (w-7 h-7)
- **Pagination Dot (active):** 32x6px
- **Pagination Dot (inactive):** 6x6px

## 🎨 Изображения

### Источники

**Unsplash** - высококачественные automotive фотографии:

- Тормозные системы: brake discs, calipers
- Двигатели: engine bay, motor parts
- Колеса: luxury wheels, sports cars

### Параметры

- **Width:** 800px
- **Quality:** 90%
- **Format:** WebP (с fallback на JPEG)
- **Optimization:** Lazy loading

### Требования

- ✅ Реалистичные фотографии
- ✅ Высокое разрешение
- ✅ Профессиональная композиция
- ✅ Cinematic lighting
- ✅ Automotive тематика
- ❌ Не использовать простые цветные фоны
- ❌ Не использовать низкокачественные изображения

## 🚀 Производительность

### Оптимизации

1. **GPU Acceleration**

```tsx
transform: translateX(); // Вместо left/right
opacity: 0 - 1; // Вместо visibility
scale: 0.95 - 1; // Вместо width/height
```

2. **Lazy Loading**

```tsx
<img loading="lazy" />
```

3. **Optimized Re-renders**

```tsx
useCallback для handlers
useMemo для вычислений
```

4. **AnimatePresence**

```tsx
<AnimatePresence mode="wait">{/* Только один слайд в DOM */}</AnimatePresence>
```

### Метрики

- **FPS:** 60
- **Transition Duration:** 300-600ms
- **Auto-play Interval:** 3000ms
- **Drag Threshold:** 50px

## 📱 Адаптивность

### Touch Gestures

- **Swipe Left:** Следующий слайд
- **Swipe Right:** Предыдущий слайд
- **Tap Dot:** Прямой переход
- **Drag:** Интерактивное перетаскивание

### Viewport

```tsx
viewport={{ once: true }}
```

Анимации запускаются только один раз для оптимизации.

### Safe Areas

Учитывает safe areas для iPhone и других устройств с вырезами.

## 🔧 Кастомизация

### Добавление слайда

```tsx
const slides: BannerSlide[] = [
  // ...existing slides
  {
    id: 4,
    title: "Ваш заголовок",
    subtitle: "Ваш подзаголовок",
    cta: "Текст кнопки",
    image: "https://your-image-url.jpg",
    icon: YourIcon,
    gradient: "from-color-600/80 via-color-600/60 to-color-800/80",
  },
];
```

### Изменение интервала

```tsx
useEffect(() => {
  const timer = setInterval(() => {
    handleNext();
  }, 5000); // 5 секунд вместо 3

  return () => clearInterval(timer);
}, [currentIndex]);
```

### Изменение высоты

```tsx
// Full slider
<div className="h-[500px]"> {/* Вместо 420px */}

// Compact slider
<div className="h-[320px]"> {/* Вместо 280px */}
```

### Изменение градиента

```tsx
gradient: "from-emerald-600/80 via-teal-600/60 to-emerald-800/80";
```

## 📊 Примеры использования

### Главная страница

```tsx
import Header from "@/components/Header";
import PremiumBannerSlider from "@/components/PremiumBannerSlider";
import { Search } from "lucide-react";

export default function Home() {
  return (
    <main>
      {/* 1. Header */}
      <Header />

      {/* 2. Banner Slider */}
      <div className="pt-20">
        <PremiumBannerSlider />
      </div>

      {/* 3. Search Input */}
      <section className="px-4 pb-6">
        <div className="glass-strong rounded-2xl p-1.5">
          <div className="flex items-center gap-3 px-4 py-4">
            <Search className="w-5 h-5" />
            <input
              type="text"
              placeholder="Найти запчасть..."
              className="bg-transparent w-full"
            />
          </div>
        </div>
      </section>

      {/* 4. Categories, Products, etc. */}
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
      <PremiumBannerSlider />
      <PromoBanners />
      <Footer />
    </main>
  );
}
```

### Компактная версия

```tsx
import { CompactBannerSlider } from "@/components/PremiumBannerSlider";

export default function CategoryPage() {
  return (
    <main>
      <Header />
      <CompactBannerSlider />
      <ProductGrid />
    </main>
  );
}
```

## 🎯 Best Practices

### 1. Изображения

- Используйте высококачественные фото (min 1200px ширина)
- Оптимизируйте размер файла (WebP, 80-90% quality)
- Используйте CDN для быстрой загрузки
- Добавьте alt текст для accessibility

### 2. Производительность

- Используйте lazy loading для изображений
- Оптимизируйте количество слайдов (3-5 оптимально)
- Используйте GPU-accelerated свойства
- Избегайте сложных вычислений в render

### 3. UX

- Интервал auto-play: 3-5 секунд
- Drag threshold: 50-100px
- Показывайте pagination dots
- Добавьте pause on hover (опционально)

### 4. Accessibility

- Добавьте aria-labels
- Поддержка keyboard navigation
- Alt текст для изображений
- Достаточный контраст текста

## 🌟 Особенности

- 🖼️ **Realistic Images** - реалистичные automotive фото
- 🎬 **Cinematic Feel** - кинематографическая атмосфера
- 🌊 **Smooth Animations** - плавные spring transitions
- 👆 **Swipe Support** - поддержка свайпов
- ⚡ **Auto-Play** - автоматическое переключение
- 🔄 **Infinite Loop** - бесконечная прокрутка
- 📍 **Pagination** - индикаторы слайдов
- 💎 **Glassmorphism** - полупрозрачные эффекты
- ✨ **Shine Effects** - эффекты блеска
- 🎭 **Parallax** - параллакс эффекты
- 📱 **Mobile-First** - оптимизация для мобильных
- 🎯 **Touch-Friendly** - удобные touch targets
- 🔥 **Premium Design** - роскошный дизайн
- 💫 **60 FPS** - плавные анимации
- ⚡ **Optimized** - высокая производительность

## 🔗 Связанные компоненты

- [Header.tsx](./HEADER.md) - Premium Mobile Header
- [PromoBanners.tsx](./BANNERS.md) - Premium Promo Banners
- [Categories.tsx](./COMPONENTS.md) - Categories Grid

## 📚 Ресурсы

- [Framer Motion](https://www.framer.com/motion/) - Библиотека анимаций
- [Unsplash](https://unsplash.com/) - Бесплатные фотографии
- [Lucide Icons](https://lucide.dev/) - Иконки
- [Tailwind CSS](https://tailwindcss.com/) - CSS фреймворк

---

Создано с ❤️ для AutoParts Premium
