# 📚 Документация компонентов

## Hero

Главный баннер с поиском и быстрыми категориями.

```tsx
import Hero from "@/components/Hero";

<Hero />;
```

**Особенности:**

- Градиентный заголовок
- Поисковая строка с glassmorphism
- 3 быстрые категории
- Фоновый градиент
- Fade-in анимации

---

## ProductCard

Карточка товара с полным функционалом.

```tsx
import ProductCard from "@/components/ProductCard";

<ProductCard
  name="Тормозные колодки Brembo Premium"
  price={4500}
  oldPrice={5200}
  rating={4.8}
  reviews={124}
  image="🛞"
  inStock={true}
  badge="ХИТ"
/>;
```

**Props:**

- `name` (string) - название товара
- `price` (number) - текущая цена
- `oldPrice?` (number) - старая цена (опционально)
- `rating` (number) - рейтинг (0-5)
- `reviews` (number) - количество отзывов
- `image` (string) - изображение/эмодзи
- `inStock` (boolean) - наличие на складе
- `badge?` (string) - бейдж (ХИТ, -20%, ТОП)

**Функции:**

- Добавление в избранное (toggle)
- Добавление в корзину
- Отображение скидки
- Статус наличия

---

## Categories

Сетка категорий с иконками.

```tsx
import Categories from "@/components/Categories";

<Categories />;
```

**Особенности:**

- 8 категорий в сетке 4x2
- Иконки Lucide React
- Счетчики товаров
- Stagger анимации
- Touch-friendly размеры

---

## CarSearch

Поиск по марке автомобиля.

```tsx
import CarSearch from "@/components/CarSearch";

<CarSearch />;
```

**Особенности:**

- Список популярных марок
- Количество моделей
- Иконки автомобилей
- Кнопка "Все марки"
- Slide-in анимации

---

## Brands

Горизонтальный список брендов.

```tsx
import Brands from "@/components/Brands";

<Brands />;
```

**Особенности:**

- Горизонтальный скролл
- Скрытый scrollbar
- 6 популярных брендов
- Эмодзи логотипы
- Кнопка "Все"

---

## FilterBar

Sticky фильтр-бар.

```tsx
import FilterBar from "@/components/FilterBar";

<FilterBar />;
```

**Особенности:**

- Sticky позиционирование
- 4 типа фильтров
- Активное состояние
- Иконки для каждого фильтра
- Backdrop blur эффект

---

## ProductGrid

Сетка товаров с кнопкой "Показать ещё".

```tsx
import ProductGrid from "@/components/ProductGrid";

<ProductGrid />;
```

**Особенности:**

- Сетка 2 колонки
- 6 товаров по умолчанию
- Счетчик товаров
- Кнопка загрузки
- Stagger анимации

---

## BottomNav

Фиксированная нижняя навигация.

```tsx
import BottomNav from "@/components/BottomNav";

<BottomNav />;
```

**Особенности:**

- 5 разделов навигации
- Бейджи с счетчиками
- Активное состояние
- Иконки + текст
- Glassmorphism фон

**Разделы:**

- Главная
- Поиск
- Корзина (бейдж: 3)
- Избранное (бейдж: 7)
- Профиль

---

## Footer

Подвал с контактной информацией.

```tsx
import Footer from "@/components/Footer";

<Footer />;
```

**Особенности:**

- Контактная информация
- Иконки для каждого блока
- Градиентный логотип
- Copyright
- Отступ для BottomNav

---

## SkeletonLoader

Скелетоны для состояния загрузки.

```tsx
import SkeletonLoader, {
  ProductCardSkeleton,
  CategorySkeleton,
  BrandSkeleton
} from "@/components/SkeletonLoader";

// Полный loader
<SkeletonLoader />

// Отдельные скелетоны
<ProductCardSkeleton />
<CategorySkeleton />
<BrandSkeleton />
```

**Использование:**

- Показывать во время загрузки данных
- Улучшает perceived performance
- Соответствует реальным компонентам

---

## Toast

Уведомления для пользователя.

```tsx
import Toast from "@/components/Toast";

<Toast
  type="success"
  message="Товар добавлен в корзину"
  duration={3000}
  onClose={() => console.log("closed")}
/>;
```

**Props:**

- `type` - "success" | "error" | "info" | "warning"
- `message` (string) - текст уведомления
- `duration?` (number) - длительность в мс (по умолчанию 3000)
- `onClose?` (function) - callback при закрытии

**Типы:**

- **success** - зеленая иконка ✓
- **error** - красная иконка ✗
- **info** - синяя иконка ℹ
- **warning** - желтая иконка ⚠

---

## EmptyState

Пустые состояния для разных разделов.

```tsx
import EmptyState from "@/components/EmptyState";

<EmptyState
  type="cart"
  title="Корзина пуста"
  description="Добавьте товары в корзину, чтобы оформить заказ"
  actionLabel="Перейти к покупкам"
  onAction={() => console.log("action")}
/>;
```

**Props:**

- `type` - "search" | "favorites" | "cart" | "products"
- `title` (string) - заголовок
- `description` (string) - описание
- `actionLabel?` (string) - текст кнопки
- `onAction?` (function) - callback кнопки

**Типы:**

- **search** - нет результатов поиска
- **favorites** - нет избранных товаров
- **cart** - пустая корзина
- **products** - нет товаров

---

## Утилиты

### cn() - объединение классов

```tsx
import { cn } from "@/lib/utils";

<div
  className={cn("base-class", isActive && "active-class", "another-class")}
/>;
```

Объединяет классы с помощью `clsx` и `tailwind-merge`.

---

## Стили

### Glassmorphism

```tsx
// Легкий glass
<div className="glass" />

// Сильный glass
<div className="glass-strong" />
```

### Градиентный текст

```tsx
<h1 className="text-gradient">Градиентный текст</h1>
```

### Touch Target

```tsx
<button className="touch-target">Кнопка</button>
```

Минимальный размер 44x44px для удобного нажатия.

### Скрытый scrollbar

```tsx
<div className="hide-scrollbar overflow-x-auto">Контент</div>
```

---

## Анимации

### Framer Motion примеры

```tsx
// Fade in
<motion.div
  initial={{ opacity: 0 }}
  animate={{ opacity: 1 }}
/>

// Slide up
<motion.div
  initial={{ opacity: 0, y: 20 }}
  animate={{ opacity: 1, y: 0 }}
/>

// Scale in
<motion.div
  initial={{ scale: 0.9, opacity: 0 }}
  animate={{ scale: 1, opacity: 1 }}
/>

// Tap animation
<motion.button
  whileTap={{ scale: 0.95 }}
/>

// Viewport animation (появляется при скролле)
<motion.div
  initial={{ opacity: 0, y: 20 }}
  whileInView={{ opacity: 1, y: 0 }}
  viewport={{ once: true }}
/>

// Stagger (последовательная анимация)
{items.map((item, index) => (
  <motion.div
    key={index}
    initial={{ opacity: 0, x: -20 }}
    animate={{ opacity: 1, x: 0 }}
    transition={{ delay: index * 0.05 }}
  />
))}
```

---

## Цветовая палитра

```css
/* Основные цвета */
--background: 240 10% 3.9%; /* #0a0a0a */
--foreground: 0 0% 98%; /* #fafafa */

/* Карточки */
--card: 240 10% 8%; /* #141414 */
--card-foreground: 0 0% 98%; /* #fafafa */

/* Primary (золотой) */
--primary: 47 96% 53%; /* #f5c211 */
--primary-foreground: 240 10% 3.9%; /* #0a0a0a */

/* Secondary */
--secondary: 240 4% 16%; /* #282828 */
--secondary-foreground: 0 0% 98%; /* #fafafa */

/* Accent */
--accent: 240 4% 20%; /* #333333 */
--accent-foreground: 0 0% 98%; /* #fafafa */

/* Muted */
--muted: 240 4% 16%; /* #282828 */
--muted-foreground: 240 5% 64.9%; /* #a3a3a3 */
```

---

## Responsive Design

Сайт оптимизирован **только для мобильных устройств**:

- Viewport: `width=device-width, initial-scale=1, maximum-scale=1`
- User scalable: `no`
- Минимальная ширина: 320px
- Оптимальная ширина: 375px - 428px
- Touch targets: минимум 44x44px

---

## Best Practices

1. **Всегда используйте touch-target** для интерактивных элементов
2. **Используйте whileTap** для визуального feedback
3. **Добавляйте viewport={{ once: true }}** для оптимизации
4. **Используйте glass/glass-strong** для glassmorphism
5. **Добавляйте transition-all** для smooth переходов
6. **Используйте hide-scrollbar** для горизонтальных списков
7. **Добавляйте loading states** с SkeletonLoader
8. **Показывайте empty states** когда нет данных
9. **Используйте Toast** для feedback пользователю
10. **Тестируйте на реальных устройствах**
