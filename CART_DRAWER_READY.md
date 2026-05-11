# 🛒 Cart Drawer - Готово!

## ✨ Что создано

Modern mobile cart drawer с premium дизайном для сайта автозапчастей.

## 🎯 Основные возможности

### Открытие корзины

- ✅ Клик на floating cart button
- ✅ Smooth slide-up animation
- ✅ Backdrop с blur эффектом
- ✅ Spring animation (stiffness: 400)

### Внутри корзины

- ✅ **Список товаров** - все добавленные товары
- ✅ **Фото товара** - миниатюра 80x80px
- ✅ **Название** - с line-clamp
- ✅ **Бренд** - под названием
- ✅ **Цена** - за единицу
- ✅ **Количество** - с кнопками +/-
- ✅ **Удаление** - кнопка корзины
- ✅ **Итого за товар** - если количество > 1

### Итоговая информация

- ✅ **Количество товаров** - в header
- ✅ **Сумма товаров** - в footer
- ✅ **Доставка** - бесплатно (зеленым)
- ✅ **Общая сумма** - крупным градиентным текстом

### Кнопка "Оформить заказ"

- ✅ **Sticky** - всегда видна внизу
- ✅ **Большая** - touch-friendly
- ✅ **Градиентная** - premium стиль
- ✅ **Hover эффект** - glow

## 🎬 Поведение при заказе

### 1. Нажатие "Оформить заказ"

```
Пользователь нажимает кнопку
↓
Появляется Success Modal
```

### 2. Success Modal

```
✓ Заказ отправлен!
Мы свяжемся с вами в ближайшее время
```

- Зеленая галочка
- Анимация появления
- Glow эффект
- Показывается 2 секунды

### 3. Автоматические действия

```
После 2 секунд:
1. Корзина очищается
2. Success modal закрывается
3. Cart drawer закрывается
4. Пользователь на главном экране
```

## 🎨 Дизайн

### Общий стиль

- ✅ **Glassmorphism** - стеклянный эффект
- ✅ **Backdrop blur** - размытый фон
- ✅ **Rounded top** - скругленные верхние углы (rounded-t-3xl)
- ✅ **Premium feel** - высокое качество
- ✅ **Dark/Light mode** - поддержка обеих тем

### Header

- Handle bar (полоска для свайпа)
- Иконка корзины в круге
- Заголовок "Корзина"
- Количество товаров
- Кнопка закрытия (X)

### Карточка товара

```
┌─────────────────────────────────┐
│ [Фото] Название товара          │
│        Бренд                  [X]│
│        4,500 ₽    [-] 2 [+]     │
│        Итого: 9,000 ₽           │
└─────────────────────────────────┘
```

### Footer

```
┌─────────────────────────────────┐
│ Товары (3):        13,500 ₽    │
│ Доставка:          Бесплатно    │
│ ─────────────────────────────   │
│ Итого:             13,500 ₽    │
│                                 │
│ [  🛒 Оформить заказ  ]        │
└─────────────────────────────────┘
```

### Пустая корзина

```
┌─────────────────────────────────┐
│                                 │
│         🛒                      │
│    Корзина пуста                │
│    Добавьте товары              │
│                                 │
└─────────────────────────────────┘
```

## 🎭 Анимации

### Drawer открытие

```tsx
initial={{ y: "100%" }}
animate={{ y: 0 }}
transition={{ type: "spring", stiffness: 400, damping: 40 }}
```

### Backdrop

```tsx
initial={{ opacity: 0 }}
animate={{ opacity: 1 }}
transition={{ duration: 0.3 }}
```

### Товары

```tsx
initial={{ opacity: 0, x: -20 }}
animate={{ opacity: 1, x: 0 }}
transition={{ delay: index * 0.05 }}
```

### Success Modal

```tsx
initial={{ scale: 0, rotate: -180 }}
animate={{ scale: 1, rotate: 0 }}
transition={{ type: "spring", stiffness: 400, damping: 25 }}
```

## 🔧 Использование

### Импорт

```tsx
import CartDrawer from "@/components/CartDrawer";
```

### Добавление

```tsx
const [isDrawerOpen, setIsDrawerOpen] = useState(false);

<CartDrawer isOpen={isDrawerOpen} onClose={() => setIsDrawerOpen(false)} />;
```

### Открытие

```tsx
<button onClick={() => setIsDrawerOpen(true)}>Открыть корзину</button>
```

## 📱 Адаптивность

### Mobile (по умолчанию)

- Max height: 90vh
- Full width
- Rounded top corners
- Touch-friendly элементы

### Размеры элементов

- **Handle bar:** 48x6px
- **Header height:** ~72px
- **Product card:** auto height
- **Product image:** 80x80px
- **Buttons:** 32x32px (touch-friendly)
- **Checkout button:** full width, 60px height

## 🎯 Функционал

### Управление количеством

```tsx
// Увеличить
updateQuantity(item.id, item.quantity + 1);

// Уменьшить
updateQuantity(item.id, item.quantity - 1);
// Если quantity = 0, товар удаляется
```

### Удаление товара

```tsx
removeFromCart(item.id);
```

### Оформление заказа

```tsx
handleCheckout() {
  // 1. Показать success modal
  setShowSuccess(true)

  // 2. Через 2 сек очистить и закрыть
  setTimeout(() => {
    cart.forEach(item => removeFromCart(item.id))
    setShowSuccess(false)
    onClose()
  }, 2000)
}
```

## 🎨 Цвета

### Light Mode

- Background: `rgba(0, 0, 0, 0.08)` + blur
- Cards: `rgba(0, 0, 0, 0.05)`
- Text: Dark
- Primary: Gold gradient

### Dark Mode

- Background: `rgba(255, 255, 255, 0.08)` + blur
- Cards: `rgba(255, 255, 255, 0.05)`
- Text: Light
- Primary: Gold gradient

### Акценты

- **Primary:** Золотой градиент
- **Success:** Зеленый (#22c55e)
- **Danger:** Красный (для удаления)
- **Muted:** Серый (для вторичного текста)

## 💫 Эффекты

### 1. Backdrop Blur

- Размытие фона
- Затемнение (black/60)
- Клик закрывает drawer

### 2. Glassmorphism

- Полупрозрачный фон
- Backdrop blur
- Тонкая рамка

### 3. Hover Effects

- Scale на кнопках
- Glow на checkout button
- Color change на delete

### 4. Success Modal

- Rotating animation
- Scale spring
- Glow effect
- Auto-dismiss

## 📊 Состояния

### Пустая корзина

- Показывается empty state
- Иконка корзины
- Текст "Корзина пуста"
- Нет footer с кнопкой

### С товарами

- Список товаров
- Скролл если много
- Footer с итогами
- Кнопка "Оформить заказ"

### Во время заказа

- Success modal поверх
- Анимация галочки
- Текст подтверждения
- Auto-close через 2 сек

## ✅ Проверка работы

### Шаг 1: Добавьте товары

1. Откройте http://localhost:3000
2. Кликните на карточку товара
3. Нажмите "Добавить в корзину"
4. Добавьте несколько товаров

### Шаг 2: Откройте корзину

1. Кликните на floating cart button (справа внизу)
2. Drawer выедет снизу
3. Увидите список товаров

### Шаг 3: Управление товарами

1. Измените количество кнопками +/-
2. Удалите товар кнопкой корзины
3. Проверьте обновление суммы

### Шаг 4: Оформите заказ

1. Нажмите "Оформить заказ"
2. Появится success modal
3. Через 2 секунды:
   - Корзина очистится
   - Drawer закроется
   - Вы на главной странице

## 🎉 Готово!

Cart Drawer полностью готов и работает!

### Основные преимущества:

✅ Modern mobile дизайн
✅ Smooth animations
✅ Glassmorphism стиль
✅ Touch-friendly
✅ Auto-clear после заказа
✅ Success feedback
✅ Premium качество
✅ Dark/Light mode

**Откройте http://localhost:3000 и попробуйте!** 🚀

## 🔄 Workflow

```
Главная страница
    ↓
Добавить товар в корзину
    ↓
Клик на floating button
    ↓
Drawer открывается
    ↓
Управление товарами (+/- / удалить)
    ↓
Нажать "Оформить заказ"
    ↓
Success modal (2 сек)
    ↓
Корзина очищается
    ↓
Drawer закрывается
    ↓
Возврат на главную
```

## 📝 Технические детали

### Компоненты

- `CartDrawer.tsx` - основной drawer
- `FloatingCartButton.tsx` - кнопка открытия
- `AppContext.tsx` - управление состоянием

### Зависимости

- Framer Motion - анимации
- Lucide React - иконки
- Next.js Image - оптимизация фото
- AppContext - глобальное состояние

### Props

```tsx
interface CartDrawerProps {
  isOpen: boolean; // Открыт ли drawer
  onClose: () => void; // Callback закрытия
}
```

### Методы из AppContext

```tsx
const {
  cart, // Массив товаров
  updateQuantity, // Изменить количество
  removeFromCart, // Удалить товар
  cartTotal, // Общая сумма
  cartCount, // Количество товаров
} = useApp();
```
