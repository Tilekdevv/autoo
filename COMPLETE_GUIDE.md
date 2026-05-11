# 🚀 AutoParts Mobile - Полное руководство

## 📱 О проекте

Современное мобильное приложение для продажи автозапчастей с премиум дизайном, полным функционалом корзины, избранного, поиска и детальными страницами товаров.

## ✅ Реализованный функционал

### 🏠 Главная страница

- ✅ Premium Banner Slider
- ✅ Search Bar (переход на экран поиска)
- ✅ Categories (категории товаров)
- ✅ Car Search (поиск по авто)
- ✅ Brands (бренды)
- ✅ Filter Bar (фильтры)
- ✅ Product Grid (сетка товаров)
- ✅ Footer

### 🔍 Экран поиска

- ✅ Полноэкранный поиск
- ✅ История поиска (localStorage)
- ✅ Популярные запросы
- ✅ Реальная фильтрация товаров
- ✅ Instant UI update (300ms debounce)
- ✅ Empty state
- ✅ Кнопка "Назад"

### ❤️ Избранное

- ✅ Список избранных товаров
- ✅ Удаление из избранного
- ✅ Кнопка "Все в корзину"
- ✅ Empty state
- ✅ Сохранение в localStorage

### 🛒 Корзина

- ✅ Список товаров
- ✅ Изменение количества (+/-)
- ✅ Удаление товара
- ✅ Подсчёт общей суммы
- ✅ Бесплатная доставка
- ✅ Кнопка "Оформить заказ"
- ✅ Empty state
- ✅ Sticky bottom summary
- ✅ Сохранение в localStorage

### 👤 Профиль

- ✅ Информация пользователя
- ✅ Переключение темы (Dark/Light)
- ✅ Меню настроек
- ✅ Кнопка "Выйти"

### 📄 Детальная страница товара

- ✅ Галерея изображений (swipe)
- ✅ Zoom изображений
- ✅ Подробное описание
- ✅ Технические характеристики
- ✅ Список особенностей
- ✅ Совместимость с авто
- ✅ Похожие товары
- ✅ Селектор количества
- ✅ Кнопки "В корзину" и "Купить"
- ✅ Sticky bottom actions

### 🎨 Нижняя навигация

- ✅ 5 вкладок (Home, Search, Cart, Favorites, Profile)
- ✅ Динамические бейджи
- ✅ Плавные анимации
- ✅ SPA поведение

### 🌗 Система тем

- ✅ Dark mode
- ✅ Light mode
- ✅ Плавная анимация смены
- ✅ Сохранение в localStorage
- ✅ CSS переменные

## 🎯 Навигация

### Структура экранов

```
/ (главная)
  ├── Home Screen (по умолчанию)
  ├── Search Screen (клик на Search)
  ├── Favorites Screen (клик на Favorites)
  ├── Cart Screen (клик на Cart)
  └── Profile Screen (клик на Profile)

/product/[id] (детальная страница)
  └── Product Detail Page (клик на карточку товара)
```

### Как переключаться

1. **Между экранами** - клик на иконки в нижней навигации
2. **На детальную страницу** - клик на карточку товара
3. **Назад** - кнопка "Назад" в header или browser back

## 🛒 Логика корзины

### Добавление товара

```typescript
addToCart(product); // Добавляет 1 шт или увеличивает количество
```

### Изменение количества

```typescript
updateQuantity(productId, newQuantity); // Обновляет количество
```

### Удаление товара

```typescript
removeFromCart(productId); // Удаляет товар из корзины
```

### Подсчёт

- `cartTotal` - общая сумма
- `cartCount` - количество товаров

## ❤️ Логика избранного

### Toggle избранного

```typescript
toggleFavorite(productId); // Добавляет/удаляет из избранного
```

### Проверка

```typescript
isFavorite(productId); // true/false
```

## 🔍 Логика поиска

### Поиск товаров

- Фильтрация по названию
- Фильтрация по бренду
- Фильтрация по артикулу
- Debounce 300ms

### История поиска

- Сохраняется в localStorage
- Максимум 10 запросов
- Кнопка "Очистить"

## 📊 State Management

### AppContext

```typescript
{
  // Navigation
  activeScreen: string;
  setActiveScreen: (screen: string) => void;

  // Cart
  cart: CartItem[];
  addToCart: (product: Product) => void;
  removeFromCart: (productId: string) => void;
  updateQuantity: (productId: string, quantity: number) => void;
  cartTotal: number;
  cartCount: number;

  // Favorites
  favorites: string[];
  toggleFavorite: (productId: string) => void;
  isFavorite: (productId: string) => boolean;

  // Search
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  searchHistory: string[];
  addToSearchHistory: (query: string) => void;
  clearSearchHistory: () => void;
}
```

## 🎨 Дизайн система

### Цвета (CSS Variables)

```css
--background: светлый/тёмный фон --foreground: текст --primary: жёлтый акцент
  (#f5c211) --card: карточки --muted: приглушённый текст --border: границы;
```

### Компоненты

- `glass` - glassmorphism эффект
- `glass-strong` - более сильный glass
- `touch-target` - минимум 44px для touch

### Анимации

- Fade in/out
- Slide animations
- Scale animations
- Stagger animations

## 🚀 Технологии

- **Next.js 16** - React framework
- **TypeScript** - типизация
- **Tailwind CSS v3** - стили
- **Framer Motion** - анимации
- **next-themes** - управление темой
- **Context API** - state management
- **LocalStorage** - персистентность
- **Lucide React** - иконки

## 📱 Структура файлов

```
autoparts-mobile/
├── app/
│   ├── layout.tsx (root layout)
│   ├── page.tsx (главная страница)
│   └── product/
│       ├── layout.tsx (product layout)
│       └── [id]/
│           └── page.tsx (детальная страница)
├── components/
│   ├── screens/
│   │   ├── HomeScreen.tsx
│   │   ├── SearchScreen.tsx
│   │   ├── FavoritesScreen.tsx
│   │   ├── CartScreen.tsx
│   │   └── ProfileScreen.tsx
│   ├── BottomNav.tsx
│   ├── ProductCardLocal.tsx
│   ├── Header.tsx
│   ├── Footer.tsx
│   └── ... (другие компоненты)
├── contexts/
│   └── AppContext.tsx (глобальное состояние)
└── lib/
    └── utils.ts (утилиты)
```

## 🎯 Как использовать

### Запуск проекта

```bash
cd autoparts-mobile
npm install
npm run dev
```

### Открыть в браузере

```
http://localhost:3000
```

### Тестирование функций

1. **Навигация**
   - Кликай на иконки внизу
   - Переключайся между экранами

2. **Поиск**
   - Кликни на Search
   - Введи запрос
   - Смотри результаты

3. **Корзина**
   - Добавь товары
   - Измени количество
   - Удали товар
   - Перейди к оформлению

4. **Избранное**
   - Кликни на сердечко
   - Перейди в Favorites
   - Добавь всё в корзину

5. **Детальная страница**
   - Кликни на карточку товара
   - Смотри галерею
   - Zoom изображения
   - Читай описание
   - Добавь в корзину

6. **Тема**
   - Перейди в Profile
   - Переключи тему
   - Смотри плавную анимацию

## 🎨 Кастомизация

### Изменить цвета

Отредактируй `app/globals.css`:

```css
:root {
  --primary: 47 96% 53%; /* HSL цвет */
}
```

### Добавить товары

Отредактируй массивы в компонентах:

- `ProductGrid.tsx` - товары на главной
- `SearchScreen.tsx` - товары для поиска
- `app/product/[id]/page.tsx` - детальные данные

### Изменить навигацию

Отредактируй `BottomNav.tsx`:

```typescript
const navItems = [
  { id: "home", label: "Главная", icon: Home },
  // добавь свои вкладки
];
```

## 🐛 Известные ограничения

- Mock данные (можно подключить API)
- Checkout не реализован (только UI)
- Профиль использует mock данные
- История заказов не реализована

## 🔮 Возможные улучшения

- [ ] Подключение к API
- [ ] Реализация checkout
- [ ] Авторизация
- [ ] История заказов
- [ ] Уведомления
- [ ] Отзывы
- [ ] Сравнение товаров
- [ ] Фильтры на главной
- [ ] Сортировка товаров

## 📚 Документация

- `NAVIGATION_GUIDE.md` - навигация и экраны
- `PRODUCT_DETAIL_PAGE.md` - детальная страница
- `COMPLETE_GUIDE.md` - это руководство

## 🎉 Готово к использованию!

Приложение полностью функционально и готово к демонстрации. Все основные функции работают, дизайн современный и премиальный.

### Основные фичи:

✅ Полная навигация (5 экранов)
✅ Рабочая корзина
✅ Избранное
✅ Поиск с историей
✅ Детальные страницы товаров
✅ Dark/Light mode
✅ Плавные анимации
✅ Сохранение данных
✅ Mobile-first дизайн
✅ Premium UI/UX

## 🚀 Начни использовать прямо сейчас!

```bash
npm run dev
```

Открой http://localhost:3000 и наслаждайся! 🎊
