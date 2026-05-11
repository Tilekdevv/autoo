# 🚗 AutoParts Mobile - Премиум магазин автозапчастей

Современный мобильный одностраничный сайт для продажи автозапчастей с premium дизайном.

## ✨ Особенности

- 📱 **Mobile-First Design** - оптимизирован исключительно для мобильных устройств
- 🎨 **Premium UI/UX** - современный glassmorphism дизайн
- 🌙 **Темная тема** - элегантная темная цветовая схема
- ⚡ **Плавные анимации** - Framer Motion для smooth transitions
- 🎯 **Touch-Friendly** - большие элементы для удобного взаимодействия
- 💎 **Luxury Ecommerce** - дорогой внешний вид премиум-продукта

## 🛠 Технологии

- **React 18** - современная библиотека для UI
- **Next.js 15** - React фреймворк с App Router
- **TypeScript** - типизация для надежности кода
- **Tailwind CSS** - utility-first CSS фреймворк
- **Framer Motion** - библиотека для анимаций
- **Lucide React** - современные иконки

## 📦 Установка

```bash
# Установка зависимостей
npm install

# Запуск dev сервера
npm run dev

# Сборка для production
npm run build

# Запуск production сервера
npm start
```

## 🎯 Основные секции

1. **Hero Banner** - главный баннер с поиском
2. **Categories** - категории автозапчастей
3. **Car Search** - поиск по марке автомобиля
4. **Brands** - популярные бренды
5. **Filter Bar** - фильтрация товаров
6. **Product Grid** - сетка товаров с карточками
7. **Bottom Navigation** - нижняя навигация
8. **Footer** - подвал с контактами

## 🎨 Компоненты

### 🆕 Premium Banner Slider

Современный carousel slider с реалистичными automotive изображениями:

- 🖼️ Высококачественные realistic фотографии
- 🎬 Cinematic atmosphere
- 👆 Swipe support для мобильных
- ⚡ Auto-play (3 сек)
- 🔄 Infinite loop
- 📍 Pagination dots
- 🌊 Smooth spring animations
- 💎 Glassmorphism overlay

**Демо:** `/slider-demo`  
**Документация:** [SLIDER.md](./SLIDER.md)

### 🆕 Premium Mobile Header

Современный sticky header с glassmorphism эффектами:

- ✨ Анимированный automotive логотип
- 🔍 Кнопка поиска
- 🎛️ Кнопка фильтров
- 📋 Выдвижное боковое меню
- 🌊 Плавные анимации
- 📱 Touch-friendly кнопки (44x44px)

**Документация:** [HEADER.md](./HEADER.md)

### 🆕 Premium Promo Banners

Три типа баннеров для акций:

1. **HeroPromoBanner** - большой hero баннер (280px)
2. **CompactPromoBanners** - компактные баннеры в сетке 3x1
3. **PromoBanners** - полноразмерные баннеры с деталями

**Особенности:**

- 🎨 Premium градиенты
- ✨ Glassmorphism эффекты
- 🔥 Hover анимации
- 💎 Luxury дизайн

**Демо:** `/banners-demo`  
**Документация:** [BANNERS.md](./BANNERS.md)

### Hero

Главный баннер с градиентным заголовком, поиском и быстрыми категориями.

### ProductCard

Карточка товара с:

- Изображением товара
- Рейтингом и отзывами
- Ценой (старая/новая)
- Статусом наличия
- Кнопками избранного и корзины
- Бейджами (ХИТ, -20%, ТОП)

### Categories

Сетка категорий 4x2 с иконками и счетчиками товаров.

### CarSearch

Список популярных марок автомобилей для быстрого поиска.

### FilterBar

Sticky фильтр-бар с категориями фильтрации.

### BottomNav

Фиксированная нижняя навигация с 5 разделами и бейджами.

### Дополнительные компоненты

- **SkeletonLoader** - скелетоны для загрузки
- **Toast** - уведомления
- **EmptyState** - пустые состояния

## 🎨 Дизайн система

### Цвета

- **Background**: `#0a0a0a` (темный)
- **Primary**: `#f5c211` (золотой)
- **Secondary**: `#1a1a1a` (темно-серый)
- **Accent**: `#2a2a2a` (серый)

### Glassmorphism

```css
.glass {
  background: rgba(255, 255, 255, 0.05);
  backdrop-filter: blur(10px);
  border: 1px solid rgba(255, 255, 255, 0.1);
}
```

### Touch Targets

Минимальный размер: 44x44px для удобного нажатия.

## 📱 Оптимизация для мобильных

- Viewport настроен на mobile-first
- Отключен zoom (user-scalable=no)
- Smooth scrolling
- Touch-friendly элементы (min 44px)
- Swipe-friendly горизонтальные списки
- Sticky навигация
- Safe area для iPhone

## 🚀 Функционал

- ✅ Поиск запчастей
- ✅ Поиск по марке автомобиля
- ✅ Фильтрация товаров
- ✅ Избранное с счетчиком
- ✅ Корзина с счетчиком
- ✅ Карточки товаров
- ✅ Категории
- ✅ Бренды
- ✅ Рейтинги и отзывы
- ✅ Статусы наличия
- ✅ Анимации и transitions

## 📝 Структура проекта

```
autoparts-mobile/
├── app/
│   ├── layout.tsx          # Root layout
│   ├── page.tsx            # Главная страница
│   ├── banners-demo/       # 🆕 Демо баннеров
│   │   └── page.tsx
│   └── globals.css         # Глобальные стили
├── components/
│   ├── Header.tsx          # 🆕 Premium mobile header
│   ├── PromoBanners.tsx    # 🆕 Premium баннеры
│   ├── Hero.tsx            # Hero секция
│   ├── Categories.tsx      # Категории
│   ├── CarSearch.tsx       # Поиск по марке
│   ├── Brands.tsx          # Бренды
│   ├── FilterBar.tsx       # Фильтры
│   ├── ProductCard.tsx     # Карточка товара
│   ├── ProductGrid.tsx     # Сетка товаров
│   ├── BottomNav.tsx       # Нижняя навигация
│   ├── Footer.tsx          # Подвал
│   ├── SkeletonLoader.tsx  # Скелетоны
│   ├── Toast.tsx           # Уведомления
│   └── EmptyState.tsx      # Пустые состояния
├── lib/
│   └── utils.ts            # Утилиты
├── HEADER.md               # 🆕 Документация header
├── BANNERS.md              # 🆕 Документация баннеров
├── PREMIUM_COMPONENTS.md   # 🆕 Обзор premium компонентов
└── tailwind.config.ts      # Tailwind конфиг
```

## 🎯 Следующие шаги

Для расширения функционала можно добавить:

1. **Детальная страница товара** - полная информация о товаре
2. **Корзина** - управление товарами в корзине
3. **Избранное** - список избранных товаров
4. **Профиль** - личный кабинет пользователя
5. **Фильтры** - расширенная фильтрация
6. **Сортировка** - различные варианты сортировки
7. **API интеграция** - подключение к backend
8. **Авторизация** - вход и регистрация
9. **Оформление заказа** - checkout flow
10. **История заказов** - список заказов пользователя

## 📄 Лицензия

MIT

## 👨‍💻 Автор

Создано с ❤️ для современного мобильного e-commerce
