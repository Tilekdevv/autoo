# 🚀 Быстрый старт

## Установка и запуск

### 1. Установите зависимости

```bash
npm install
```

### 2. Запустите dev сервер

```bash
npm run dev
```

Откройте [http://localhost:3000](http://localhost:3000) в браузере.

### 3. Соберите для production

```bash
npm run build
npm start
```

---

## 📱 Просмотр на мобильном устройстве

### Способ 1: Через локальную сеть

1. Запустите dev сервер: `npm run dev`
2. Найдите Network URL в консоли (например: `http://192.168.1.100:3000`)
3. Откройте этот URL на вашем телефоне (должны быть в одной сети)

### Способ 2: Через Chrome DevTools

1. Откройте Chrome DevTools (F12)
2. Нажмите на иконку устройства (Toggle device toolbar)
3. Выберите мобильное устройство (iPhone 12 Pro, iPhone 14 Pro Max, и т.д.)
4. Установите размер экрана 375x812 или 428x926

### Способ 3: Через Vercel Preview

1. Загрузите проект на GitHub
2. Подключите к Vercel
3. Получите preview URL
4. Откройте на любом устройстве

---

## 🎨 Первые шаги кастомизации

### Изменить цвета

Откройте `app/globals.css` и измените:

```css
:root {
  --primary: 47 96% 53%; /* Золотой цвет */
}
```

### Изменить товары

Откройте `components/ProductGrid.tsx` и измените массив `products`:

```tsx
const products = [
  {
    name: "Ваш товар",
    price: 1000,
    rating: 4.5,
    reviews: 50,
    image: "🔧",
    inStock: true,
  },
];
```

### Изменить категории

Откройте `components/Categories.tsx` и измените массив `categories`:

```tsx
const categories = [{ name: "Ваша категория", icon: Cog, count: "100" }];
```

---

## 📂 Структура проекта

```
autoparts-mobile/
├── app/                    # Next.js App Router
│   ├── layout.tsx         # Root layout
│   ├── page.tsx           # Главная страница
│   └── globals.css        # Глобальные стили
│
├── components/            # React компоненты
│   ├── Hero.tsx          # Hero секция
│   ├── Categories.tsx    # Категории
│   ├── CarSearch.tsx     # Поиск по марке
│   ├── Brands.tsx        # Бренды
│   ├── FilterBar.tsx     # Фильтры
│   ├── ProductCard.tsx   # Карточка товара
│   ├── ProductGrid.tsx   # Сетка товаров
│   ├── BottomNav.tsx     # Нижняя навигация
│   ├── Footer.tsx        # Подвал
│   └── ...               # Другие компоненты
│
├── lib/                   # Утилиты
│   └── utils.ts          # Вспомогательные функции
│
├── public/               # Статические файлы
│
└── Документация
    ├── README.md         # Основная документация
    ├── COMPONENTS.md     # Документация компонентов
    ├── CUSTOMIZATION.md  # Руководство по кастомизации
    ├── DEPLOYMENT.md     # Руководство по развертыванию
    └── GETTING_STARTED.md # Этот файл
```

---

## 🎯 Основные компоненты

### Hero

Главный баннер с поиском и быстрыми категориями.

### ProductCard

Карточка товара с ценой, рейтингом, избранным и корзиной.

### Categories

Сетка категорий с иконками.

### CarSearch

Поиск по марке автомобиля.

### FilterBar

Sticky фильтр-бар для сортировки товаров.

### BottomNav

Фиксированная нижняя навигация с 5 разделами.

---

## 🛠 Технологии

- **React 18** - UI библиотека
- **Next.js 15** - React фреймворк
- **TypeScript** - типизация
- **Tailwind CSS** - стили
- **Framer Motion** - анимации
- **Lucide React** - иконки

---

## 📖 Документация

### Основная документация

- [README.md](./README.md) - обзор проекта

### Компоненты

- [COMPONENTS.md](./COMPONENTS.md) - документация всех компонентов

### Кастомизация

- [CUSTOMIZATION.md](./CUSTOMIZATION.md) - как изменить дизайн, цвета, шрифты

### Развертывание

- [DEPLOYMENT.md](./DEPLOYMENT.md) - как развернуть на Vercel, Netlify, VPS

---

## 💡 Полезные команды

```bash
# Разработка
npm run dev              # Запустить dev сервер
npm run build            # Собрать для production
npm start                # Запустить production сервер
npm run lint             # Проверить код

# Очистка
rm -rf node_modules .next
npm install              # Переустановить зависимости

# Обновление зависимостей
npm update               # Обновить все пакеты
npm outdated             # Проверить устаревшие пакеты
```

---

## 🎨 Дизайн система

### Цвета

- **Primary**: Золотой (#f5c211)
- **Background**: Темный (#0a0a0a)
- **Card**: Темно-серый (#141414)

### Glassmorphism

Используйте классы `glass` или `glass-strong` для эффекта стекла.

### Touch Targets

Все интерактивные элементы имеют минимальный размер 44x44px.

### Анимации

Все анимации реализованы через Framer Motion для плавности.

---

## 🔧 Настройка IDE

### VS Code расширения

Рекомендуемые расширения:

```json
{
  "recommendations": [
    "dbaeumer.vscode-eslint",
    "esbenp.prettier-vscode",
    "bradlc.vscode-tailwindcss",
    "ms-vscode.vscode-typescript-next"
  ]
}
```

### Prettier конфигурация

Создайте `.prettierrc`:

```json
{
  "semi": true,
  "trailingComma": "es5",
  "singleQuote": false,
  "tabWidth": 2,
  "useTabs": false
}
```

---

## 🐛 Troubleshooting

### Порт занят

```bash
# Найти процесс на порту 3000
lsof -i :3000

# Убить процесс
kill -9 <PID>

# Или использовать другой порт
npm run dev -- -p 3001
```

### Ошибки TypeScript

```bash
# Проверить ошибки
npx tsc --noEmit

# Очистить кэш
rm -rf .next
npm run dev
```

### Ошибки зависимостей

```bash
# Переустановить зависимости
rm -rf node_modules package-lock.json
npm install
```

---

## 📱 Тестирование на устройствах

### iOS (Safari)

1. Откройте Safari на iPhone
2. Введите Network URL из консоли
3. Добавьте на главный экран для PWA опыта

### Android (Chrome)

1. Откройте Chrome на Android
2. Введите Network URL из консоли
3. Нажмите "Добавить на главный экран"

### Эмуляторы

```bash
# iOS Simulator (macOS)
open -a Simulator

# Android Emulator
emulator -avd <device_name>
```

---

## 🚀 Следующие шаги

1. **Изучите компоненты** - [COMPONENTS.md](./COMPONENTS.md)
2. **Кастомизируйте дизайн** - [CUSTOMIZATION.md](./CUSTOMIZATION.md)
3. **Добавьте API** - интегрируйте с backend
4. **Разверните проект** - [DEPLOYMENT.md](./DEPLOYMENT.md)
5. **Добавьте новые страницы** - корзина, профиль, детали товара

---

## 💬 Поддержка

Если у вас возникли вопросы:

1. Проверьте документацию в папке проекта
2. Посмотрите примеры в компонентах
3. Изучите [Next.js документацию](https://nextjs.org/docs)
4. Изучите [Tailwind CSS документацию](https://tailwindcss.com/docs)

---

## 📄 Лицензия

MIT - используйте свободно для личных и коммерческих проектов.

---

**Приятной разработки! 🚗💨**
