# Premium Mobile Header

Современный mobile header для сайта автозапчастей с glassmorphism эффектами, sticky позиционированием и premium дизайном.

## 🎨 Особенности

### Дизайн

- ✨ **Glassmorphism** - полупрозрачный фон с blur эффектом
- 🎯 **Sticky Header** - фиксированная позиция при скролле
- 🌊 **Smooth Animations** - плавные анимации всех элементов
- 📱 **Mobile-First** - оптимизирован для мобильных устройств
- 🎨 **Premium Gradients** - золотые градиенты для luxury вида
- 🔥 **Touch-Friendly** - кнопки минимум 44x44px
- 🌙 **Dark Theme** - темная тема с контрастными элементами

### Функциональность

- 🔍 **Search** - кнопка поиска
- 🎛️ **Filter** - кнопка фильтров
- 📋 **Menu** - выдвижное боковое меню
- 🎨 **Animated Logo** - анимированный automotive логотип

## 🏗️ Структура

### Header

```tsx
<header>
  <Logo />
  <Actions>
    <SearchButton />
    <FilterButton />
    <MenuButton />
  </Actions>
</header>
```

### Mobile Menu

```tsx
<MobileMenu>
  <Navigation />
  <AuthButtons />
</MobileMenu>
```

## 🎨 Логотип

### Дизайн логотипа

Современный automotive логотип с premium эффектами:

**Элементы:**

- Shield (щит) - символ защиты и надежности
- Circle (круг) - символ колеса/шестерни
- Speed lines - символ скорости и динамики
- Gradient border - premium золотой градиент

**Анимации:**

1. **Path animation** - рисование контура щита (1.5s)
2. **Circle scale** - появление центрального круга (0.5s delay)
3. **Speed lines** - появление линий скорости (0.8s delay)
4. **Glow pulse** - пульсирующее свечение (3s loop)

### Код логотипа

```tsx
<svg viewBox="0 0 24 24" fill="none">
  {/* Shield shape */}
  <motion.path
    initial={{ pathLength: 0, opacity: 0 }}
    animate={{ pathLength: 1, opacity: 1 }}
    transition={{ duration: 1.5, ease: "easeInOut" }}
    d="M12 2L3 7V13C3 17.5 6.5 21.5 12 23C17.5 21.5 21 17.5 21 13V7L12 2Z"
    stroke="url(#logoGradient)"
    strokeWidth="1.5"
    fill="none"
  />

  {/* Center gear/wheel element */}
  <motion.circle
    initial={{ scale: 0, opacity: 0 }}
    animate={{ scale: 1, opacity: 1 }}
    transition={{ delay: 0.5, duration: 0.5 }}
    cx="12"
    cy="12"
    r="3"
    fill="url(#logoGradient)"
  />

  {/* Speed lines */}
  <motion.path
    initial={{ pathLength: 0, opacity: 0 }}
    animate={{ pathLength: 1, opacity: 1 }}
    transition={{ delay: 0.8, duration: 0.5 }}
    d="M8 12H6M18 12H16"
    stroke="url(#logoGradient)"
    strokeWidth="1.5"
    strokeLinecap="round"
  />

  <defs>
    <linearGradient id="logoGradient">
      <stop offset="0%" stopColor="#f5c211" />
      <stop offset="50%" stopColor="#ffd700" />
      <stop offset="100%" stopColor="#f5c211" />
    </linearGradient>
  </defs>
</svg>
```

## 🎯 Кнопки действий

### Search Button

```tsx
<motion.button
  whileHover={{ scale: 1.05 }}
  whileTap={{ scale: 0.95 }}
  className="w-11 h-11 rounded-2xl glass"
>
  <Search className="w-5 h-5" />
</motion.button>
```

### Filter Button

```tsx
<motion.button
  whileHover={{ scale: 1.05 }}
  whileTap={{ scale: 0.95 }}
  className="w-11 h-11 rounded-2xl glass"
>
  <SlidersHorizontal className="w-5 h-5" />
</motion.button>
```

### Menu Button

```tsx
<motion.button
  whileHover={{ scale: 1.05 }}
  whileTap={{ scale: 0.95 }}
  onClick={() => setIsMenuOpen(!isMenuOpen)}
  className="w-11 h-11 rounded-2xl glass"
>
  <motion.div
    animate={{ rotate: isMenuOpen ? 180 : 0 }}
    transition={{ duration: 0.4 }}
  >
    {isMenuOpen ? <X /> : <Menu />}
  </motion.div>
</motion.button>
```

## 📱 Mobile Menu

### Структура меню

```tsx
<MobileMenu>
  {/* Navigation */}
  <nav>
    <MenuItem icon="🏠" label="Главная" href="/" />
    <MenuItem icon="📦" label="Каталог" href="/catalog" />
    <MenuItem icon="⭐" label="Бренды" href="/brands" />
    <MenuItem icon="🔥" label="Акции" href="/deals" />
    <MenuItem icon="ℹ️" label="О нас" href="/about" />
    <MenuItem icon="📞" label="Контакты" href="/contacts" />
  </nav>

  {/* Auth Buttons */}
  <div>
    <Button variant="primary">Войти</Button>
    <Button variant="glass">Регистрация</Button>
  </div>
</MobileMenu>
```

### Анимации меню

```tsx
// Overlay
initial={{ opacity: 0 }}
animate={{ opacity: isMenuOpen ? 1 : 0 }}

// Menu panel
initial={{ x: "100%" }}
animate={{ x: isMenuOpen ? 0 : "100%" }}
transition={{ type: "spring", damping: 30, stiffness: 300 }}

// Menu items
initial={{ opacity: 0, x: 20 }}
animate={{ opacity: isMenuOpen ? 1 : 0, x: isMenuOpen ? 0 : 20 }}
transition={{ delay: index * 0.05 + 0.1 }}
```

## 🎨 Glassmorphism эффекты

### Header Background

```tsx
const headerBackground = useTransform(
  scrollY,
  [0, 100],
  ["rgba(10, 10, 10, 0.4)", "rgba(10, 10, 10, 0.95)"],
);

const headerBlur = useTransform(
  scrollY,
  [0, 100],
  ["blur(12px)", "blur(24px)"],
);
```

### Glass Classes

```css
/* Basic glass */
.glass {
  background: rgba(255, 255, 255, 0.05);
  backdrop-filter: blur(12px);
  border: 1px solid rgba(255, 255, 255, 0.1);
}

/* Strong glass */
.glass-strong {
  background: rgba(255, 255, 255, 0.1);
  backdrop-filter: blur(24px);
  border: 1px solid rgba(255, 255, 255, 0.15);
}
```

## 🌊 Анимации

### Logo Animation

```tsx
// Glow pulse
animate={{
  opacity: [0.3, 0.6, 0.3],
  scale: [1, 1.1, 1],
}}
transition={{
  duration: 3,
  repeat: Infinity,
  ease: "easeInOut",
}}
```

### Button Hover

```tsx
whileHover={{ scale: 1.05 }}
whileTap={{ scale: 0.95 }}
```

### Menu Toggle

```tsx
animate={{ rotate: isMenuOpen ? 180 : 0 }}
transition={{ duration: 0.4, ease: "easeInOut" }}
```

## 📐 Размеры

### Header

- Height: `auto` (padding: 16px)
- Padding: `16px` (px-4 py-4)
- Border radius: `0` (full width)

### Logo

- Container: `44x44px` (w-11 h-11)
- Icon: `24x24px` (w-6 h-6)
- Border radius: `16px` (rounded-2xl)

### Buttons

- Size: `44x44px` (w-11 h-11)
- Icon: `20x20px` (w-5 h-5)
- Border radius: `16px` (rounded-2xl)
- Gap: `8px` (gap-2)

### Menu

- Width: `85%` max `320px`
- Padding: `24px` (p-6)
- Top padding: `96px` (pt-24)

## 🎨 Цветовая схема

### Primary Colors

```css
--primary: #f5c211;
--primary-foreground: #0a0a0a;
--yellow: #ffd700;
```

### Background

```css
--background: #0a0a0a;
--glass: rgba(255, 255, 255, 0.05);
--glass-strong: rgba(255, 255, 255, 0.1);
```

### Borders

```css
--border: rgba(255, 255, 255, 0.05);
--border-strong: rgba(255, 255, 255, 0.1);
```

## 🚀 Использование

### Базовое использование

```tsx
import Header from "@/components/Header";

export default function Layout() {
  return (
    <>
      <Header />
      <main>{children}</main>
    </>
  );
}
```

### С кастомными пропсами

```tsx
// Будущее расширение
<Header showCart={true} cartCount={3} onSearch={() => {}} onFilter={() => {}} />
```

## 🔧 Кастомизация

### Изменение цветов логотипа

```tsx
<linearGradient id="logoGradient">
  <stop offset="0%" stopColor="#YOUR_COLOR_1" />
  <stop offset="50%" stopColor="#YOUR_COLOR_2" />
  <stop offset="100%" stopColor="#YOUR_COLOR_3" />
</linearGradient>
```

### Добавление пунктов меню

```tsx
const menuItems = [
  { label: "Новый пункт", href: "/new", icon: "🆕" },
  // ...
];
```

### Изменение анимаций

```tsx
// Faster animations
transition={{ duration: 0.2 }}

// Different easing
transition={{ ease: "easeOut" }}

// Spring animations
transition={{ type: "spring", stiffness: 300 }}
```

## 📱 Адаптивность

### Touch Targets

Все интерактивные элементы имеют минимальный размер 44x44px для удобства использования на мобильных устройствах.

### Viewport

```tsx
viewport={{ once: true }}
```

Анимации запускаются только один раз при появлении в viewport для оптимизации производительности.

### Scroll Lock

```tsx
useEffect(() => {
  if (isMenuOpen) {
    document.body.style.overflow = "hidden";
  } else {
    document.body.style.overflow = "unset";
  }
}, [isMenuOpen]);
```

## 🎯 Best Practices

1. **Используйте sticky header** для постоянного доступа к навигации
2. **Оптимизируйте blur эффекты** - используйте transform для анимаций
3. **Touch-friendly размеры** - минимум 44x44px для кнопок
4. **Плавные анимации** - используйте easing функции
5. **Accessibility** - добавьте aria-labels для кнопок
6. **Performance** - используйте `will-change` для анимируемых элементов

## 🌟 Особенности

- ✨ Glassmorphism эффекты
- 🎨 Premium automotive логотип
- 🌊 Smooth animations
- 📱 Mobile-first дизайн
- 🎯 Touch-friendly кнопки
- 🔥 Sticky позиционирование
- 💎 Luxury атмосфера
- ⚡ Оптимизированная производительность

## 🔗 Связанные компоненты

- `Logo.tsx` - Компонент логотипа
- `BottomNav.tsx` - Нижняя навигация
- `PromoBanners.tsx` - Баннеры акций
