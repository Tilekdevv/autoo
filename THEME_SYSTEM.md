# 🎨 Theme System - Dark/Light Mode

Полная система тем для мобильного сайта автозапчастей с поддержкой Dark и Light режимов.

## ✨ Особенности

- 🌙 **Dark Mode** - Premium automotive стиль
- ☀️ **Light Mode** - Чистый современный дизайн
- 🔄 **Smooth Transitions** - Плавная анимация переключения
- 💾 **Local Storage** - Сохранение выбранной темы
- 🎭 **Animated Toggle** - Красивая кнопка переключения
- 🎨 **Adaptive Colors** - Все компоненты адаптируются
- ⚡ **No Flash** - Нет мигания при загрузке

## 🏗️ Архитектура

### Используемые технологии

- **next-themes** - Управление темами
- **Tailwind CSS** - Dark/Light классы
- **Framer Motion** - Анимации переключения
- **CSS Variables** - Динамические цвета

### Структура файлов

```
components/
├── ThemeProvider.tsx    # Провайдер тем
├── ThemeToggle.tsx      # Кнопка переключения
└── Header.tsx           # Header с toggle

app/
├── layout.tsx           # Root layout с провайдером
└── globals.css          # CSS переменные для тем
```

## 🎨 Цветовая система

### Dark Mode (по умолчанию)

```css
.dark {
  --background: 240 10% 3.9%; /* #0a0a0a - Черный */
  --foreground: 0 0% 98%; /* #fafafa - Белый */
  --card: 240 10% 8%; /* #141414 - Темно-серый */
  --primary: 47 96% 53%; /* #f5c211 - Золотой */
  --secondary: 240 4% 16%; /* #282828 - Серый */
  --muted: 240 4% 16%; /* #282828 - Приглушенный */
  --border: 240 3.7% 15.9%; /* #262626 - Граница */
}
```

**Характеристики:**

- 🌑 Глубокий черный фон
- ✨ Glassmorphism эффекты
- 💎 Premium shadows
- 🔥 Яркие акценты
- 🎭 Luxury атмосфера

### Light Mode

```css
:root {
  --background: 0 0% 100%; /* #ffffff - Белый */
  --foreground: 240 10% 3.9%; /* #0a0a0a - Черный */
  --card: 0 0% 98%; /* #fafafa - Светло-серый */
  --primary: 47 96% 53%; /* #f5c211 - Золотой */
  --secondary: 240 4.8% 95.9%; /* #f5f5f5 - Светлый */
  --muted: 240 4.8% 95.9%; /* #f5f5f5 - Приглушенный */
  --border: 240 5.9% 90%; /* #e5e5e5 - Граница */
}
```

**Характеристики:**

- ☀️ Чистый белый фон
- 📱 Минималистичный дизайн
- 🎯 Четкая типографика
- 💫 Мягкие тени
- 🏢 Современный ecommerce

## 🔧 Компоненты

### ThemeProvider

Провайдер тем для всего приложения.

```tsx
// app/layout.tsx
import { ThemeProvider } from "@/components/ThemeProvider";

export default function RootLayout({ children }) {
  return (
    <html lang="ru" suppressHydrationWarning>
      <body>
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem={false}
          disableTransitionOnChange={false}
        >
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
```

**Параметры:**

- `attribute="class"` - Использует класс `.dark`
- `defaultTheme="dark"` - Темная тема по умолчанию
- `enableSystem={false}` - Отключает системную тему
- `disableTransitionOnChange={false}` - Включает transitions

### ThemeToggle

Кнопка переключения темы с анимацией.

```tsx
import ThemeToggle from "@/components/ThemeToggle";

<ThemeToggle />;
```

**Особенности:**

- 🌙 Иконка луны (Dark mode)
- ☀️ Иконка солнца (Light mode)
- 🔄 Rotation animation (90°)
- ✨ Glow effect on hover
- 💫 Rotating ring effect
- 🎯 Touch-friendly (44x44px)

**Анимации:**

```tsx
// Icon rotation
initial={{ rotate: -90, opacity: 0, scale: 0 }}
animate={{ rotate: 0, opacity: 1, scale: 1 }}
exit={{ rotate: 90, opacity: 0, scale: 0 }}

// Ring rotation
animate={{ rotate: 360 }}
transition={{ duration: 20, repeat: Infinity }}
```

## 🎨 Glassmorphism

### Dark Mode Glass

```css
.dark .glass {
  background: rgba(255, 255, 255, 0.05);
  backdrop-filter: blur(10px);
  border: 1px solid rgba(255, 255, 255, 0.1);
}

.dark .glass-strong {
  background: rgba(255, 255, 255, 0.08);
  backdrop-filter: blur(20px);
  border: 1px solid rgba(255, 255, 255, 0.15);
}
```

### Light Mode Glass

```css
.light .glass {
  background: rgba(0, 0, 0, 0.03);
  backdrop-filter: blur(10px);
  border: 1px solid rgba(0, 0, 0, 0.08);
}

.light .glass-strong {
  background: rgba(0, 0, 0, 0.05);
  backdrop-filter: blur(20px);
  border: 1px solid rgba(0, 0, 0, 0.12);
}
```

## 🌊 Transitions

### Global Transitions

Все элементы имеют плавный переход цветов:

```css
* {
  @apply transition-colors duration-300;
}
```

**Длительность:** 300ms  
**Свойства:** colors (background, text, border)

### Component Transitions

```tsx
// Tailwind classes
className = "bg-background text-foreground transition-colors duration-300";
```

## 📱 Использование в компонентах

### Адаптивные цвета

```tsx
// Background
className = "bg-background";

// Text
className = "text-foreground";

// Card
className = "bg-card text-card-foreground";

// Border
className = "border border-border";

// Glass
className = "glass"; // Автоматически адаптируется

// Primary
className = "bg-primary text-primary-foreground";
```

### Условные стили

```tsx
// Dark mode only
className = "dark:bg-black";

// Light mode only
className = "light:bg-white";

// Both
className = "bg-background dark:bg-background light:bg-background";
```

## 🎯 Best Practices

### 1. Используйте CSS Variables

```tsx
// ✅ Хорошо
className = "bg-background text-foreground";

// ❌ Плохо
className = "bg-black text-white dark:bg-white dark:text-black";
```

### 2. Glass эффекты

```tsx
// ✅ Хорошо
className = "glass";

// ❌ Плохо
className = "bg-white/5 dark:bg-white/5 light:bg-black/5";
```

### 3. Transitions

```tsx
// ✅ Хорошо - автоматический transition
className = "bg-background";

// ❌ Плохо - без transition
className = "bg-background transition-none";
```

### 4. Borders

```tsx
// ✅ Хорошо
className = "border border-border";

// ❌ Плохо
className = "border border-white/10 dark:border-white/10";
```

## 🔄 Программное переключение

### Использование хука

```tsx
import { useTheme } from "next-themes";

function MyComponent() {
  const { theme, setTheme } = useTheme();

  return (
    <button onClick={() => setTheme(theme === "dark" ? "light" : "dark")}>
      Toggle Theme
    </button>
  );
}
```

### Проверка текущей темы

```tsx
const { theme } = useTheme();

if (theme === "dark") {
  // Dark mode logic
} else {
  // Light mode logic
}
```

## 💾 Local Storage

Тема автоматически сохраняется в `localStorage`:

```javascript
// Key
"theme";

// Values
"dark" | "light";
```

**Поведение:**

- При первом посещении: `dark` (default)
- При повторном посещении: сохраненная тема
- При переключении: автоматическое сохранение

## 🎨 Кастомизация

### Изменение цветов

В `globals.css`:

```css
:root {
  --primary: 220 90% 56%; /* Синий вместо золотого */
}

.dark {
  --background: 0 0% 0%; /* Чисто черный */
}
```

### Добавление новых цветов

```css
:root {
  --accent: 280 100% 70%; /* Фиолетовый */
}

.dark {
  --accent: 280 100% 70%;
}
```

Использование:

```tsx
className = "bg-accent text-accent-foreground";
```

### Изменение default темы

В `layout.tsx`:

```tsx
<ThemeProvider
  defaultTheme="light" // Light по умолчанию
>
```

## 🐛 Troubleshooting

### Мигание при загрузке

**Проблема:** Видно переключение темы при загрузке

**Решение:**

```tsx
<html suppressHydrationWarning>
```

### Transitions не работают

**Проблема:** Нет плавного перехода

**Решение:**

```tsx
<ThemeProvider
  disableTransitionOnChange={false} // Включить transitions
>
```

### Glass эффекты не видны

**Проблема:** Glassmorphism не работает

**Решение:**
Проверьте, что используете класс `glass`:

```tsx
className = "glass"; // Не "bg-white/5"
```

## 📊 Примеры

### Карточка товара

```tsx
<div className="glass rounded-3xl p-4 border border-border">
  <h3 className="text-foreground font-bold">Товар</h3>
  <p className="text-muted-foreground">Описание</p>
  <button className="bg-primary text-primary-foreground">Купить</button>
</div>
```

### Header

```tsx
<header className="bg-background/80 backdrop-blur-xl border-b border-border">
  <div className="flex items-center justify-between">
    <Logo />
    <ThemeToggle />
  </div>
</header>
```

### Banner

```tsx
<div className="relative rounded-3xl overflow-hidden">
  <div className="absolute inset-0 bg-gradient-to-br from-primary/80 to-primary/40" />
  <div className="relative p-8">
    <h2 className="text-foreground">Акция</h2>
  </div>
</div>
```

## 🌟 Особенности

- 🌙 **Dark Mode** - Premium automotive стиль
- ☀️ **Light Mode** - Чистый современный дизайн
- 🔄 **Smooth Transitions** - 300ms плавные переходы
- 💾 **Auto Save** - Автоматическое сохранение
- 🎭 **Animated Toggle** - Красивая анимация
- 🎨 **CSS Variables** - Динамические цвета
- ✨ **Glassmorphism** - Адаптивные glass эффекты
- ⚡ **No Flash** - Нет мигания при загрузке
- 📱 **Mobile-First** - Оптимизация для мобильных
- 🎯 **Touch-Friendly** - Удобная кнопка (44x44px)

## 🔗 Связанные файлы

- [ThemeProvider.tsx](./components/ThemeProvider.tsx)
- [ThemeToggle.tsx](./components/ThemeToggle.tsx)
- [Header.tsx](./components/Header.tsx)
- [globals.css](./app/globals.css)
- [layout.tsx](./app/layout.tsx)

---

Создано с ❤️ для AutoParts Premium
