# 🚀 Hero Components - Quick Start

## Быстрый доступ к Hero секциям

### 📱 Просмотр в браузере

```bash
# Запустите dev сервер
npm run dev
```

Откройте в браузере:

1. **Главная страница** (HeroModern)

   ```
   http://localhost:3000
   ```

2. **Hero Demo** (HeroModern)

   ```
   http://localhost:3000/hero-demo
   ```

3. **Hero Showcase** (Все 3 версии)
   ```
   http://localhost:3000/hero-showcase
   ```

---

## 🎨 Три версии Hero

### 1️⃣ HeroModern

**Файл:** `components/HeroModern.tsx`

**Особенности:**

- Floating cards
- Animated gradient orbs
- Quick categories
- Stats section

**Используется на:**

- Главная страница (`/`)
- Hero demo (`/hero-demo`)

---

### 2️⃣ HeroPremium

**Файл:** `components/HeroPremium.tsx`

**Особенности:**

- Parallax scroll
- Particle system
- Advanced search
- 4 stats grid

**Используется на:**

- Hero showcase (`/hero-showcase`)

---

### 3️⃣ HeroLuxury

**Файл:** `components/HeroLuxury.tsx`

**Особенности:**

- 3D perspective
- Mouse tracking
- SVG animations
- Ultra premium

**Используется на:**

- Hero showcase (`/hero-showcase`)

---

## 🔄 Как переключить Hero на главной

### Вариант 1: HeroModern (текущий)

```tsx
// app/page.tsx
import HeroModern from "@/components/HeroModern";

<HeroModern />;
```

### Вариант 2: HeroPremium

```tsx
// app/page.tsx
import HeroPremium from "@/components/HeroPremium";

<HeroPremium />;
```

### Вариант 3: HeroLuxury

```tsx
// app/page.tsx
import HeroLuxury from "@/components/HeroLuxury";

<HeroLuxury />;
```

---

## 🎯 Рекомендации

### Для production:

✅ **HeroModern** - лучший баланс дизайна и производительности

### Для showcase:

✅ **HeroPremium** - wow-эффект с parallax

### Для luxury брендов:

✅ **HeroLuxury** - максимальный premium эффект

---

## 📱 Тестирование на мобильном

### Способ 1: Chrome DevTools

1. F12 → Toggle device toolbar
2. Выберите iPhone 14 Pro Max
3. Размер: 428x926

### Способ 2: Реальное устройство

1. Найдите Network URL в консоли
2. Откройте на телефоне
3. Должны быть в одной сети

---

## 🎨 Быстрая кастомизация

### Изменить цвет акцента

В `app/globals.css`:

```css
:root {
  --primary: 47 96% 53%; /* Золотой (текущий) */
  /* Или измените на: */
  --primary: 217 91% 60%; /* Синий */
  --primary: 142 76% 36%; /* Зеленый */
}
```

### Изменить текст заголовка

В соответствующем Hero компоненте:

```tsx
<h1>
  Ваш заголовок
  <span className="text-gradient">с градиентом</span>
</h1>
```

### Изменить CTA кнопки

```tsx
<button>Ваш текст кнопки</button>
```

---

## 📚 Полная документация

Подробная документация в файле:

```
HERO_COMPONENTS.md
```

---

## 🎬 Демо GIF

### HeroModern

- Floating cards анимация
- Gradient orbs движение
- Smooth transitions

### HeroPremium

- Parallax scroll эффект
- Particle system
- Advanced animations

### HeroLuxury

- 3D perspective
- Mouse tracking
- SVG line animations

---

## ⚡ Performance Tips

### HeroModern

✅ Оптимален для production
✅ Быстрая загрузка
✅ Smooth на всех устройствах

### HeroPremium

⚠️ Ограничьте количество частиц
⚠️ Debounce scroll events
✅ Хорошо для showcase

### HeroLuxury

⚠️ Throttle mouse tracking
⚠️ Тяжелые анимации
✅ Для premium проектов

---

## 🐛 Troubleshooting

### Анимации лагают

```tsx
// Добавьте will-change
className = "will-change-transform";
```

### Blur не работает

```css
/* Проверьте поддержку браузера */
backdrop-filter: blur(20px);
-webkit-backdrop-filter: blur(20px);
```

### 3D эффект не виден

```tsx
// Убедитесь в perspective
style={{ transformPerspective: 1000 }}
```

---

## 🎉 Готово!

Выберите Hero, запустите `npm run dev` и наслаждайтесь!

**Быстрые ссылки:**

- `/` - Главная с HeroModern
- `/hero-demo` - Demo HeroModern
- `/hero-showcase` - Все 3 версии

**Документация:**

- `HERO_COMPONENTS.md` - Полная документация
- `HERO_QUICK_START.md` - Этот файл
