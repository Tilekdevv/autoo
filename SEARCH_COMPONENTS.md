# 🔍 Search Components Documentation

## Обзор

Созданы 2 версии поисковых компонентов для мобильного сайта автозапчастей с premium дизайном.

---

## 🔎 SearchBar (Basic)

**Файл:** `components/SearchBar.tsx`

### Особенности:

- ✅ Search suggestions
- ✅ Voice search button
- ✅ Clear button
- ✅ Popular searches
- ✅ Glassmorphism design
- ✅ Smooth animations
- ✅ Touch-friendly interface
- ✅ Auto-complete
- ✅ Category icons (trending, recent, car)

### Компоненты:

**Search Input:**

```tsx
- Search icon (animated)
- Text input
- Clear button (X)
- Voice search button (Mic)
```

**Suggestions:**

```tsx
- Trending searches (TrendingUp icon)
- Recent searches (Clock icon)
- Car brands (Car icon)
```

**Popular Searches:**

```tsx
- Тормозные колодки
- Масляный фильтр
- Свечи зажигания
- Амортизаторы
- Аккумулятор
```

### Анимации:

- Search icon: scale + rotate on focus
- Suggestions: stagger animation (x-axis)
- Popular searches: stagger scale animation
- Clear button: scale in/out
- Overlay: fade in/out

### Использование:

```tsx
import SearchBar from "@/components/SearchBar";

<SearchBar />;
```

---

## 👑 SearchBarPremium

**Файл:** `components/SearchBarPremium.tsx`

### Особенности:

- ✅ All Basic features
- ✅ Search results preview
- ✅ Recent searches with timestamps
- ✅ Trending searches with counts
- ✅ Quick actions (VIN, марка)
- ✅ Filter button
- ✅ Product cards in results
- ✅ Glow effect on focus
- ✅ Advanced animations
- ✅ "Show all results" button

### Компоненты:

**Search Input:**

```tsx
- Animated search icon (scale + rotate 360°)
- Text input (larger)
- Clear button
- Filter button
- Voice search button (with pulse animation)
- Glow effect border
```

**Search Results:**

```tsx
- Product cards with:
  - Image/emoji
  - Title
  - Category
  - Price
  - Stock status
- "Show all results" button
```

**Recent Searches:**

```tsx
- Search text
- Timestamp
- Clear all button
```

**Trending Searches:**

```tsx
- Search text
- Search count
- Sparkles icon
```

**Quick Actions:**

```tsx
- Search by car brand
- Search by VIN
```

### Анимации:

- Glow effect: pulsing gradient border
- Search icon: scale + 360° rotation
- Voice button: scale pulse when active
- Results: stagger animation
- Quick actions: scale on tap

### Использование:

```tsx
import SearchBarPremium from "@/components/SearchBarPremium";

<SearchBarPremium />;
```

---

## 🎨 Сравнение версий

| Особенность            | Basic | Premium |
| ---------------------- | ----- | ------- |
| Search suggestions     | ✅    | ✅      |
| Voice search           | ✅    | ✅      |
| Clear button           | ✅    | ✅      |
| Popular searches       | ✅    | ❌      |
| Recent searches        | ❌    | ✅      |
| Trending searches      | ❌    | ✅      |
| Search results preview | ❌    | ✅      |
| Product cards          | ❌    | ✅      |
| Filter button          | ❌    | ✅      |
| Quick actions          | ❌    | ✅      |
| Glow effect            | ❌    | ✅      |
| Timestamps             | ❌    | ✅      |
| Search counts          | ❌    | ✅      |

---

## 🎯 Когда использовать

### SearchBar (Basic)

**Используйте когда:**

- Нужен простой и быстрый поиск
- Важна производительность
- Минималистичный дизайн
- Ограниченный функционал достаточен

**Лучше для:**

- MVP проекты
- Простые каталоги
- Быстрая интеграция

### SearchBarPremium

**Используйте когда:**

- Нужен расширенный функционал
- Важен wow-эффект
- Большой каталог товаров
- Нужна история поисков

**Лучше для:**

- E-commerce проекты
- Большие каталоги
- Premium сегмент

---

## 🛠 Кастомизация

### Изменить suggestions

**Basic:**

```tsx
const mockSuggestions: SearchSuggestion[] = [
  {
    id: "1",
    text: "Ваш текст",
    type: "trending", // или "recent", "car"
    icon: <YourIcon className="w-4 h-4" />,
  },
];
```

**Premium:**

```tsx
const mockResults: SearchResult[] = [
  {
    id: "1",
    title: "Название товара",
    category: "Категория",
    price: 1000,
    image: "🔧",
    inStock: true,
  },
];
```

### Изменить popular searches

```tsx
const popularSearches = ["Ваш запрос 1", "Ваш запрос 2", "Ваш запрос 3"];
```

### Изменить recent searches (Premium)

```tsx
const recentSearches = [{ text: "Запрос", time: "2 часа назад" }];
```

### Изменить trending searches (Premium)

```tsx
const trendingSearches = [{ text: "Запрос", count: "2.5k" }];
```

---

## ⚡ Интеграция с API

### Basic Search

```tsx
const [suggestions, setSuggestions] = useState<SearchSuggestion[]>([]);

useEffect(() => {
  if (searchValue.length > 0) {
    // API call
    fetch(`/api/search/suggestions?q=${searchValue}`)
      .then((res) => res.json())
      .then((data) => setSuggestions(data));
  }
}, [searchValue]);
```

### Premium Search

```tsx
const [results, setResults] = useState<SearchResult[]>([]);

useEffect(() => {
  if (searchValue.length > 2) {
    // API call
    fetch(`/api/search/results?q=${searchValue}`)
      .then((res) => res.json())
      .then((data) => setResults(data));
  }
}, [searchValue]);
```

---

## 🎬 Анимации

### Framer Motion настройки:

```tsx
// Overlay fade
initial={{ opacity: 0 }}
animate={{ opacity: 1 }}
exit={{ opacity: 0 }}

// Suggestions slide
initial={{ opacity: 0, x: -20 }}
animate={{ opacity: 1, x: 0 }}
transition={{ delay: index * 0.03 }}

// Icon rotation
animate={{ rotate: isOpen ? 360 : 0 }}
transition={{ duration: 0.5 }}

// Glow pulse (Premium)
animate={{ opacity: [0.5, 1, 0.5] }}
transition={{ duration: 2, repeat: Infinity }}
```

---

## 📱 Touch-Friendly

Все интерактивные элементы:

- Минимальный размер: 44x44px
- `touch-target` класс
- `whileTap={{ scale: 0.9 }}` для feedback

---

## 🎨 Glassmorphism

```css
.glass-strong {
  background: rgba(255, 255, 255, 0.08);
  backdrop-filter: blur(20px);
  -webkit-backdrop-filter: blur(20px);
  border: 1px solid rgba(255, 255, 255, 0.15);
}
```

---

## 🔊 Voice Search

### Базовая реализация:

```tsx
const handleVoiceSearch = () => {
  if ("webkitSpeechRecognition" in window) {
    const recognition = new webkitSpeechRecognition();
    recognition.lang = "ru-RU";
    recognition.onresult = (event) => {
      const transcript = event.results[0][0].transcript;
      setSearchValue(transcript);
    };
    recognition.start();
  }
};
```

---

## 🐛 Troubleshooting

### Overlay не закрывается

```tsx
// Убедитесь что backdrop имеет onClick
<div onClick={() => setIsOpen(false)} />
```

### Suggestions не фильтруются

```tsx
// Проверьте useEffect
useEffect(() => {
  if (searchValue.length > 0) {
    const filtered = suggestions.filter((s) =>
      s.text.toLowerCase().includes(searchValue.toLowerCase()),
    );
    setSuggestions(filtered);
  }
}, [searchValue]);
```

### Voice search не работает

```tsx
// Проверьте поддержку браузера
if (!("webkitSpeechRecognition" in window)) {
  alert("Voice search not supported");
}
```

---

## 📊 Performance

### Оптимизация:

```tsx
// Debounce для API calls
import { useDebouncedValue } from "@/hooks/useDebounce";

const debouncedSearch = useDebouncedValue(searchValue, 300);

useEffect(() => {
  // API call с debounced значением
}, [debouncedSearch]);
```

### Lazy loading:

```tsx
// Загружать suggestions только когда нужно
{
  isOpen && <SuggestionsList />;
}
```

---

## 🎯 Best Practices

1. **Debounce API calls** - не делайте запрос на каждый символ
2. **Cache results** - сохраняйте результаты поиска
3. **Show loading state** - показывайте индикатор загрузки
4. **Handle errors** - обрабатывайте ошибки API
5. **Accessibility** - добавьте aria-labels
6. **Keyboard navigation** - поддержка стрелок и Enter
7. **Clear on escape** - закрывать по Escape
8. **Focus management** - правильный focus flow

---

## 🔐 Accessibility

```tsx
<input
  type="text"
  role="searchbox"
  aria-label="Поиск автозапчастей"
  aria-expanded={isOpen}
  aria-controls="search-suggestions"
/>

<div
  id="search-suggestions"
  role="listbox"
  aria-label="Подсказки поиска"
>
  {/* suggestions */}
</div>
```

---

## 📚 Дополнительные ресурсы

- [Framer Motion Docs](https://www.framer.com/motion/)
- [Web Speech API](https://developer.mozilla.org/en-US/docs/Web/API/Web_Speech_API)
- [ARIA Search](https://www.w3.org/WAI/ARIA/apg/patterns/combobox/)

---

## 🎉 Готово!

Выберите подходящую версию поиска для вашего проекта!

**Демо страница:**

```
http://localhost:3000/search-demo
```

**Быстрый старт:**

```tsx
// Basic
import SearchBar from "@/components/SearchBar";
<SearchBar />;

// Premium
import SearchBarPremium from "@/components/SearchBarPremium";
<SearchBarPremium />;
```
