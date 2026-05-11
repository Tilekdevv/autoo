# Mobile Filters

Современная система фильтров для мобильного сайта автозапчастей с bottom sheet panel и luxury automotive дизайном.

## 🎨 Особенности

### Дизайн

- 📱 **Bottom Sheet** - выдвижная панель снизу
- 🌊 **Slide-up Animation** - плавная анимация появления
- 💎 **Glassmorphism** - полупрозрачный фон с blur
- 🎯 **Sticky Apply Button** - фиксированная кнопка применения
- ✨ **Premium UI** - роскошный automotive дизайн
- 🔘 **Modern Checkboxes** - современные чекбоксы
- 📊 **Range Sliders** - слайдеры диапазона цен
- 🎭 **Smooth Animations** - плавные анимации

### Функциональность

- 👆 **Drag to Close** - закрытие свайпом вниз
- 🔄 **Expandable Sections** - раскрывающиеся секции
- 🔢 **Counter Badge** - счетчик выбранных фильтров
- 🗑️ **Reset Button** - сброс всех фильтров
- 💾 **State Management** - управление состоянием
- 🎯 **Touch-Friendly** - удобные touch targets

## 🏗️ Структура

### Компонент

```tsx
import MobileFilters from "@/components/MobileFilters";

<MobileFilters />;
```

### Фильтры

1. **Категория** - тип автозапчастей
2. **Цена** - диапазон цен (range slider)
3. **Марка автомобиля** - бренд автомобиля
4. **Производитель** - бренд запчастей
5. **Наличие** - статус наличия товара
6. **Состояние** - новые/б/у/восстановленные

## 📋 Типы фильтров

### 1. Категория

```typescript
const categories: FilterOption[] = [
  { id: "engine", label: "Двигатель", count: 2543 },
  { id: "brakes", label: "Тормозная система", count: 1876 },
  { id: "suspension", label: "Подвеска", count: 1432 },
  { id: "transmission", label: "Трансмиссия", count: 987 },
  { id: "electrical", label: "Электрика", count: 2156 },
  { id: "body", label: "Кузов", count: 1654 },
];
```

**Layout:** Grid 2 колонки  
**UI:** Checkbox с иконкой Check  
**Count:** Количество товаров в категории

### 2. Цена

```typescript
interface PriceRange {
  min: number;
  max: number;
}

const [priceRange, setPriceRange] = useState<PriceRange>({
  min: 0,
  max: 50000,
});
```

**UI:** Два range slider (min/max)  
**Display:** Форматированная цена в рублях  
**Step:** 500₽  
**Range:** 0₽ - 50,000₽

### 3. Марка автомобиля

```typescript
const carBrands: FilterOption[] = [
  { id: "bmw", label: "BMW", count: 3421 },
  { id: "mercedes", label: "Mercedes-Benz", count: 3156 },
  { id: "audi", label: "Audi", count: 2987 },
  // ...
];
```

**Layout:** Vertical list  
**UI:** Checkbox с count  
**Brands:** 8 популярных брендов

### 4. Производитель

```typescript
const manufacturers: FilterOption[] = [
  { id: "bosch", label: "Bosch", count: 4532 },
  { id: "brembo", label: "Brembo", count: 2341 },
  { id: "mann", label: "Mann Filter", count: 3214 },
  // ...
];
```

**Layout:** Vertical list  
**UI:** Checkbox с count  
**Manufacturers:** 6 ведущих производителей

### 5. Наличие

```typescript
const availability: FilterOption[] = [
  { id: "in-stock", label: "В наличии", count: 8765 },
  { id: "on-order", label: "Под заказ", count: 2341 },
  { id: "pre-order", label: "Предзаказ", count: 543 },
];
```

**Options:** 3 статуса наличия  
**UI:** Checkbox с count

### 6. Состояние

```typescript
const condition: FilterOption[] = [
  { id: "new", label: "Новые", count: 9876 },
  { id: "used", label: "Б/У", count: 1234 },
  { id: "refurbished", label: "Восстановленные", count: 567 },
];
```

**Options:** 3 состояния товара  
**UI:** Checkbox с count

## 🎨 UI Компоненты

### Filter Button

Плавающая кнопка для открытия фильтров:

```tsx
<motion.button
  whileTap={{ scale: 0.95 }}
  onClick={() => setIsOpen(true)}
  className="fixed bottom-24 right-4 z-40 w-14 h-14 rounded-2xl bg-gradient-to-br from-primary via-yellow-400 to-primary"
>
  <SlidersHorizontal className="w-6 h-6" />
  {getTotalFilters() > 0 && (
    <span className="absolute -top-1 -right-1 w-6 h-6 bg-red-500 rounded-full">
      {getTotalFilters()}
    </span>
  )}
</motion.button>
```

**Position:** Fixed, bottom-right  
**Size:** 56x56px  
**Badge:** Красный счетчик активных фильтров  
**Gradient:** Primary золотой градиент

### Bottom Sheet Panel

```tsx
<motion.div
  initial={{ y: "100%" }}
  animate={{ y: 0 }}
  exit={{ y: "100%" }}
  transition={{ type: "spring", damping: 30, stiffness: 300 }}
  drag="y"
  dragConstraints={{ top: 0, bottom: 0 }}
  dragElastic={0.2}
  onDragEnd={handleDragEnd}
  className="fixed inset-x-0 bottom-0 z-50 max-h-[90vh] rounded-t-3xl glass-strong"
>
```

**Animation:** Spring transition  
**Drag:** Vertical drag to close  
**Height:** Max 90vh  
**Border Radius:** 24px (top only)

### Filter Section

Раскрывающаяся секция фильтра:

```tsx
<FilterSection
  title="Категория"
  isExpanded={expandedSections.includes("category")}
  onToggle={() => toggleSection("category")}
  count={selectedCategories.length}
>
  {/* Filter options */}
</FilterSection>
```

**Features:**

- Expandable/collapsible
- Count badge для активных фильтров
- Chevron icon с rotation animation
- Glass background

### Checkbox Option

```tsx
<CheckboxOption
  label="BMW"
  count={3421}
  checked={selectedBrands.includes("bmw")}
  onChange={() => toggleSelection("bmw", selectedBrands, setSelectedBrands)}
/>
```

**States:**

- Unchecked: Glass background
- Checked: Primary background + border
- Hover: Glass-strong background

**Elements:**

- Custom checkbox с Check icon
- Label text
- Count badge (опционально)

### Price Range Slider

```tsx
<PriceRangeSlider
  min={0}
  max={50000}
  value={priceRange}
  onChange={setPriceRange}
/>
```

**Features:**

- Два независимых slider (min/max)
- Форматированное отображение цены
- Custom styled thumb
- Gradient track
- Smooth transitions

## 🌊 Анимации

### Panel Slide-up

```tsx
initial={{ y: "100%" }}
animate={{ y: 0 }}
exit={{ y: "100%" }}
transition={{ type: "spring", damping: 30, stiffness: 300 }}
```

**Type:** Spring physics  
**Duration:** ~400ms  
**Easing:** Natural spring

### Section Expand/Collapse

```tsx
initial={{ height: 0, opacity: 0 }}
animate={{ height: "auto", opacity: 1 }}
exit={{ height: 0, opacity: 0 }}
transition={{ duration: 0.2 }}
```

**Duration:** 200ms  
**Properties:** Height + Opacity

### Chevron Rotation

```tsx
<motion.div
  animate={{ rotate: isExpanded ? 180 : 0 }}
  transition={{ duration: 0.2 }}
>
  <ChevronDown />
</motion.div>
```

**Rotation:** 0° → 180°  
**Duration:** 200ms

### Button Tap

```tsx
whileTap={{ scale: 0.95 }}
```

**Scale:** 0.95  
**Feedback:** Immediate

### Badge Appear

```tsx
<motion.span initial={{ scale: 0 }} animate={{ scale: 1 }}>
  {count}
</motion.span>
```

**Animation:** Scale from 0 to 1  
**Type:** Pop-in effect

## 👆 Gesture Support

### Drag to Close

```tsx
drag="y"
dragConstraints={{ top: 0, bottom: 0 }}
dragElastic={0.2}
onDragEnd={handleDragEnd}
```

**Handler:**

```tsx
const handleDragEnd = (_: any, info: PanInfo) => {
  if (info.offset.y > 100) {
    setIsOpen(false);
  }
};
```

**Threshold:** 100px вниз  
**Elastic:** 0.2 (20% resistance)

### Tap Outside to Close

```tsx
<motion.div
  onClick={() => setIsOpen(false)}
  className="fixed inset-0 bg-black/80 backdrop-blur-sm"
/>
```

**Backdrop:** Полупрозрачный overlay  
**Action:** Закрытие при клике

## 💾 State Management

### Filter States

```tsx
const [selectedCategories, setSelectedCategories] = useState<string[]>([]);
const [selectedBrands, setSelectedBrands] = useState<string[]>([]);
const [selectedManufacturers, setSelectedManufacturers] = useState<string[]>(
  [],
);
const [selectedAvailability, setSelectedAvailability] = useState<string[]>([]);
const [selectedCondition, setSelectedCondition] = useState<string[]>([]);
const [priceRange, setPriceRange] = useState<PriceRange>({
  min: 0,
  max: 50000,
});
```

### Toggle Selection

```tsx
const toggleSelection = (
  value: string,
  selected: string[],
  setter: (value: string[]) => void,
) => {
  if (selected.includes(value)) {
    setter(selected.filter((v) => v !== value));
  } else {
    setter([...selected, value]);
  }
};
```

### Reset Filters

```tsx
const handleReset = () => {
  setSelectedCategories([]);
  setSelectedBrands([]);
  setSelectedManufacturers([]);
  setSelectedAvailability([]);
  setSelectedCondition([]);
  setPriceRange({ min: 0, max: 50000 });
};
```

### Apply Filters

```tsx
const handleApply = () => {
  // Apply filters logic here
  // e.g., update URL params, fetch filtered products
  setIsOpen(false);
};
```

### Count Total Filters

```tsx
const getTotalFilters = () => {
  return (
    selectedCategories.length +
    selectedBrands.length +
    selectedManufacturers.length +
    selectedAvailability.length +
    selectedCondition.length +
    (priceRange.min > 0 || priceRange.max < 50000 ? 1 : 0)
  );
};
```

## 🎨 Стили

### Range Slider

```css
input[type="range"]::-webkit-slider-thumb {
  width: 20px;
  height: 20px;
  border-radius: 50%;
  background: linear-gradient(135deg, #f5c211 0%, #ffd700 100%);
  box-shadow: 0 4px 12px rgba(245, 194, 17, 0.4);
  border: 2px solid rgba(255, 255, 255, 0.2);
}

input[type="range"]::-webkit-slider-thumb:hover {
  transform: scale(1.1);
  box-shadow: 0 6px 16px rgba(245, 194, 17, 0.6);
}
```

### Checkbox States

```tsx
// Unchecked
className = "glass border border-white/20";

// Checked
className = "bg-primary";

// Container (checked)
className = "bg-primary/20 border-2 border-primary";
```

## 📐 Размеры

### Filter Button

- **Size:** 56x56px (w-14 h-14)
- **Border Radius:** 16px (rounded-2xl)
- **Position:** Fixed, bottom-24 right-4
- **Badge:** 24x24px (w-6 h-6)

### Bottom Sheet

- **Max Height:** 90vh
- **Border Radius:** 24px (top only)
- **Padding:** 24px (p-6)

### Drag Handle

- **Width:** 48px (w-12)
- **Height:** 6px (h-1.5)
- **Border Radius:** 9999px (rounded-full)

### Filter Section

- **Padding:** 16px (p-4)
- **Border Radius:** 16px (rounded-2xl)
- **Gap:** 16px (space-y-4)

### Checkbox

- **Size:** 20x20px (w-5 h-5)
- **Border Radius:** 8px (rounded-lg)
- **Check Icon:** 14x14px (w-3.5 h-3.5)

### Range Slider

- **Track Height:** 8px (h-2)
- **Thumb Size:** 20x20px
- **Border Radius:** 4px (track), 50% (thumb)

### Apply Button

- **Height:** 56px (py-4)
- **Border Radius:** 16px (rounded-2xl)
- **Padding:** 16px 24px (py-4 px-6)

## 🚀 Производительность

### Оптимизации

1. **Lazy Rendering**

```tsx
<AnimatePresence>
  {isExpanded && <motion.div>{/* Content */}</motion.div>}
</AnimatePresence>
```

2. **Scroll Lock**

```tsx
useEffect(() => {
  if (isOpen) {
    document.body.style.overflow = "hidden";
  } else {
    document.body.style.overflow = "unset";
  }
}, [isOpen]);
```

3. **Optimized Re-renders**

- useState для каждого фильтра
- useCallback для handlers
- Мемоизация вычислений

4. **GPU Acceleration**

```tsx
transform: translateY(); // Вместо top/bottom
opacity: 0 - 1; // Вместо visibility
```

## 📱 Адаптивность

### Touch Targets

Все интерактивные элементы имеют минимальный размер **44x44px**:

- Checkbox options: `py-3` (48px height)
- Section headers: `p-4` (64px height)
- Apply button: `py-4` (56px height)

### Viewport

```tsx
max-h-[90vh] // Максимум 90% высоты экрана
```

### Safe Areas

Учитывает safe areas для iPhone и других устройств.

## 🔧 Кастомизация

### Добавление фильтра

```tsx
// 1. Добавить опции
const newFilter: FilterOption[] = [
  { id: "option1", label: "Option 1", count: 100 },
  { id: "option2", label: "Option 2", count: 200 },
];

// 2. Добавить state
const [selectedNewFilter, setSelectedNewFilter] = useState<string[]>([]);

// 3. Добавить секцию
<FilterSection
  title="New Filter"
  isExpanded={expandedSections.includes("newfilter")}
  onToggle={() => toggleSection("newfilter")}
  count={selectedNewFilter.length}
>
  <div className="space-y-2">
    {newFilter.map((item) => (
      <CheckboxOption
        key={item.id}
        label={item.label}
        count={item.count}
        checked={selectedNewFilter.includes(item.id)}
        onChange={() =>
          toggleSelection(item.id, selectedNewFilter, setSelectedNewFilter)
        }
      />
    ))}
  </div>
</FilterSection>;

// 4. Обновить getTotalFilters
const getTotalFilters = () => {
  return (
    // ...existing
    selectedNewFilter.length
  );
};
```

### Изменение диапазона цен

```tsx
// Изменить min/max
const [priceRange, setPriceRange] = useState<PriceRange>({
  min: 0,
  max: 100000, // Новый максимум
});

// Изменить step
<input
  type="range"
  step={1000} // Новый шаг
/>;
```

### Изменение позиции кнопки

```tsx
// Левая сторона
className = "fixed bottom-24 left-4";

// Центр
className = "fixed bottom-24 left-1/2 -translate-x-1/2";
```

## 📊 Примеры использования

### Базовое использование

```tsx
import MobileFilters from "@/components/MobileFilters";

export default function ProductsPage() {
  return (
    <main>
      <Header />
      <ProductGrid />
      <MobileFilters />
    </main>
  );
}
```

### С обработкой фильтров

```tsx
const [filters, setFilters] = useState({
  categories: [],
  brands: [],
  priceRange: { min: 0, max: 50000 },
});

const handleApplyFilters = (newFilters) => {
  setFilters(newFilters);
  // Fetch filtered products
  fetchProducts(newFilters);
};

<MobileFilters onApply={handleApplyFilters} />;
```

### С URL параметрами

```tsx
const router = useRouter();
const searchParams = useSearchParams();

const handleApply = () => {
  const params = new URLSearchParams();

  if (selectedCategories.length > 0) {
    params.set("categories", selectedCategories.join(","));
  }

  if (selectedBrands.length > 0) {
    params.set("brands", selectedBrands.join(","));
  }

  params.set("minPrice", priceRange.min.toString());
  params.set("maxPrice", priceRange.max.toString());

  router.push(`/products?${params.toString()}`);
  setIsOpen(false);
};
```

## 🎯 Best Practices

### 1. State Management

- Используйте отдельный state для каждого фильтра
- Сохраняйте фильтры в URL для deep linking
- Используйте localStorage для сохранения предпочтений

### 2. Performance

- Lazy render секций (только expanded)
- Debounce для range slider
- Мемоизация вычислений

### 3. UX

- Показывайте count для каждой опции
- Добавьте кнопку "Сбросить"
- Sticky apply button
- Drag to close gesture

### 4. Accessibility

- Добавьте aria-labels
- Keyboard navigation
- Focus management
- Screen reader support

## 🌟 Особенности

- 📱 **Bottom Sheet** - выдвижная панель
- 🌊 **Smooth Animations** - плавные анимации
- 👆 **Drag to Close** - закрытие свайпом
- 💎 **Glassmorphism** - полупрозрачный дизайн
- 🔘 **Modern Checkboxes** - стильные чекбоксы
- 📊 **Range Sliders** - слайдеры цен
- 🔢 **Counter Badge** - счетчик фильтров
- 🎯 **Touch-Friendly** - удобные touch targets
- ✨ **Premium Design** - роскошный дизайн
- 🔄 **Expandable Sections** - раскрывающиеся секции
- 💾 **State Management** - управление состоянием
- 🚀 **Optimized** - высокая производительность

## 🔗 Связанные компоненты

- [FilterBar.tsx](./COMPONENTS.md) - Quick filter bar
- [ProductGrid.tsx](./COMPONENTS.md) - Product grid
- [Header.tsx](./HEADER.md) - Mobile header

---

Создано с ❤️ для AutoParts Premium
