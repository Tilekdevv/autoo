"use client";

import { motion, AnimatePresence, PanInfo } from "framer-motion";
import { useState, useEffect } from "react";
import {
  X,
  Check,
  ChevronDown,
  ChevronUp,
  SlidersHorizontal,
} from "lucide-react";
import { cn } from "@/lib/utils";

interface FilterOption {
  id: string;
  label: string;
  count?: number;
}

interface PriceRange {
  min: number;
  max: number;
}

const categories: FilterOption[] = [
  { id: "engine", label: "Двигатель", count: 2543 },
  { id: "brakes", label: "Тормозная система", count: 1876 },
  { id: "suspension", label: "Подвеска", count: 1432 },
  { id: "transmission", label: "Трансмиссия", count: 987 },
  { id: "electrical", label: "Электрика", count: 2156 },
  { id: "body", label: "Кузов", count: 1654 },
];

const carBrands: FilterOption[] = [
  { id: "bmw", label: "BMW", count: 3421 },
  { id: "mercedes", label: "Mercedes-Benz", count: 3156 },
  { id: "audi", label: "Audi", count: 2987 },
  { id: "volkswagen", label: "Volkswagen", count: 2654 },
  { id: "toyota", label: "Toyota", count: 2432 },
  { id: "honda", label: "Honda", count: 2198 },
  { id: "ford", label: "Ford", count: 1987 },
  { id: "chevrolet", label: "Chevrolet", count: 1765 },
];

const manufacturers: FilterOption[] = [
  { id: "bosch", label: "Bosch", count: 4532 },
  { id: "brembo", label: "Brembo", count: 2341 },
  { id: "mann", label: "Mann Filter", count: 3214 },
  { id: "sachs", label: "Sachs", count: 2876 },
  { id: "bilstein", label: "Bilstein", count: 1987 },
  { id: "denso", label: "Denso", count: 3456 },
];

const availability: FilterOption[] = [
  { id: "in-stock", label: "В наличии", count: 8765 },
  { id: "on-order", label: "Под заказ", count: 2341 },
  { id: "pre-order", label: "Предзаказ", count: 543 },
];

const condition: FilterOption[] = [
  { id: "new", label: "Новые", count: 9876 },
  { id: "used", label: "Б/У", count: 1234 },
  { id: "refurbished", label: "Восстановленные", count: 567 },
];

export default function MobileFilters() {
  const [isOpen, setIsOpen] = useState(false);
  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);
  const [selectedBrands, setSelectedBrands] = useState<string[]>([]);
  const [selectedManufacturers, setSelectedManufacturers] = useState<string[]>(
    [],
  );
  const [selectedAvailability, setSelectedAvailability] = useState<string[]>(
    [],
  );
  const [selectedCondition, setSelectedCondition] = useState<string[]>([]);
  const [priceRange, setPriceRange] = useState<PriceRange>({
    min: 0,
    max: 50000,
  });
  const [expandedSections, setExpandedSections] = useState<string[]>([
    "category",
    "price",
  ]);

  // Lock body scroll when filter is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isOpen]);

  const toggleSection = (section: string) => {
    setExpandedSections((prev) =>
      prev.includes(section)
        ? prev.filter((s) => s !== section)
        : [...prev, section],
    );
  };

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

  const handleReset = () => {
    setSelectedCategories([]);
    setSelectedBrands([]);
    setSelectedManufacturers([]);
    setSelectedAvailability([]);
    setSelectedCondition([]);
    setPriceRange({ min: 0, max: 50000 });
  };

  const handleApply = () => {
    // Apply filters logic here
    setIsOpen(false);
  };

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

  const handleDragEnd = (_: any, info: PanInfo) => {
    if (info.offset.y > 100) {
      setIsOpen(false);
    }
  };

  return (
    <>
      {/* Filter Button */}
      <motion.button
        whileTap={{ scale: 0.95 }}
        onClick={() => setIsOpen(true)}
        className="fixed bottom-24 right-4 z-40 w-14 h-14 rounded-2xl bg-gradient-to-br from-primary via-yellow-400 to-primary flex items-center justify-center shadow-2xl shadow-primary/30"
      >
        <SlidersHorizontal className="w-6 h-6 text-primary-foreground" />
        {getTotalFilters() > 0 && (
          <motion.span
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            className="absolute -top-1 -right-1 w-6 h-6 bg-red-500 text-white text-xs font-bold rounded-full flex items-center justify-center"
          >
            {getTotalFilters()}
          </motion.span>
        )}
      </motion.button>

      {/* Bottom Sheet */}
      <AnimatePresence>
        {isOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsOpen(false)}
              className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50"
            />

            {/* Filter Panel */}
            <motion.div
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              exit={{ y: "100%" }}
              transition={{ type: "spring", damping: 30, stiffness: 300 }}
              drag="y"
              dragConstraints={{ top: 0, bottom: 0 }}
              dragElastic={0.2}
              onDragEnd={handleDragEnd}
              className="fixed inset-x-0 bottom-0 z-50 max-h-[90vh] rounded-t-3xl glass-strong backdrop-blur-2xl border-t border-white/10 flex flex-col"
            >
              {/* Drag Handle */}
              <div className="flex justify-center pt-3 pb-2">
                <div className="w-12 h-1.5 rounded-full bg-white/20" />
              </div>

              {/* Header */}
              <div className="flex items-center justify-between px-6 py-4 border-b border-white/5">
                <div>
                  <h2 className="text-xl font-black">Фильтры</h2>
                  {getTotalFilters() > 0 && (
                    <p className="text-xs text-white/60 mt-0.5">
                      Выбрано: {getTotalFilters()}
                    </p>
                  )}
                </div>
                <div className="flex items-center gap-2">
                  <motion.button
                    whileTap={{ scale: 0.95 }}
                    onClick={handleReset}
                    className="text-sm font-semibold text-primary"
                  >
                    Сбросить
                  </motion.button>
                  <motion.button
                    whileTap={{ scale: 0.95 }}
                    onClick={() => setIsOpen(false)}
                    className="w-10 h-10 rounded-xl glass flex items-center justify-center"
                  >
                    <X className="w-5 h-5" />
                  </motion.button>
                </div>
              </div>

              {/* Filters Content */}
              <div className="flex-1 overflow-y-auto px-6 py-4 space-y-4">
                {/* Category Filter */}
                <FilterSection
                  title="Категория"
                  isExpanded={expandedSections.includes("category")}
                  onToggle={() => toggleSection("category")}
                  count={selectedCategories.length}
                >
                  <div className="grid grid-cols-2 gap-2">
                    {categories.map((category) => (
                      <CheckboxOption
                        key={category.id}
                        label={category.label}
                        count={category.count}
                        checked={selectedCategories.includes(category.id)}
                        onChange={() =>
                          toggleSelection(
                            category.id,
                            selectedCategories,
                            setSelectedCategories,
                          )
                        }
                      />
                    ))}
                  </div>
                </FilterSection>

                {/* Price Range Filter */}
                <FilterSection
                  title="Цена"
                  isExpanded={expandedSections.includes("price")}
                  onToggle={() => toggleSection("price")}
                  count={priceRange.min > 0 || priceRange.max < 50000 ? 1 : 0}
                >
                  <PriceRangeSlider
                    min={0}
                    max={50000}
                    value={priceRange}
                    onChange={setPriceRange}
                  />
                </FilterSection>

                {/* Car Brand Filter */}
                <FilterSection
                  title="Марка автомобиля"
                  isExpanded={expandedSections.includes("brand")}
                  onToggle={() => toggleSection("brand")}
                  count={selectedBrands.length}
                >
                  <div className="space-y-2">
                    {carBrands.map((brand) => (
                      <CheckboxOption
                        key={brand.id}
                        label={brand.label}
                        count={brand.count}
                        checked={selectedBrands.includes(brand.id)}
                        onChange={() =>
                          toggleSelection(
                            brand.id,
                            selectedBrands,
                            setSelectedBrands,
                          )
                        }
                      />
                    ))}
                  </div>
                </FilterSection>

                {/* Manufacturer Filter */}
                <FilterSection
                  title="Производитель"
                  isExpanded={expandedSections.includes("manufacturer")}
                  onToggle={() => toggleSection("manufacturer")}
                  count={selectedManufacturers.length}
                >
                  <div className="space-y-2">
                    {manufacturers.map((manufacturer) => (
                      <CheckboxOption
                        key={manufacturer.id}
                        label={manufacturer.label}
                        count={manufacturer.count}
                        checked={selectedManufacturers.includes(
                          manufacturer.id,
                        )}
                        onChange={() =>
                          toggleSelection(
                            manufacturer.id,
                            selectedManufacturers,
                            setSelectedManufacturers,
                          )
                        }
                      />
                    ))}
                  </div>
                </FilterSection>

                {/* Availability Filter */}
                <FilterSection
                  title="Наличие"
                  isExpanded={expandedSections.includes("availability")}
                  onToggle={() => toggleSection("availability")}
                  count={selectedAvailability.length}
                >
                  <div className="space-y-2">
                    {availability.map((item) => (
                      <CheckboxOption
                        key={item.id}
                        label={item.label}
                        count={item.count}
                        checked={selectedAvailability.includes(item.id)}
                        onChange={() =>
                          toggleSelection(
                            item.id,
                            selectedAvailability,
                            setSelectedAvailability,
                          )
                        }
                      />
                    ))}
                  </div>
                </FilterSection>

                {/* Condition Filter */}
                <FilterSection
                  title="Состояние"
                  isExpanded={expandedSections.includes("condition")}
                  onToggle={() => toggleSection("condition")}
                  count={selectedCondition.length}
                >
                  <div className="space-y-2">
                    {condition.map((item) => (
                      <CheckboxOption
                        key={item.id}
                        label={item.label}
                        count={item.count}
                        checked={selectedCondition.includes(item.id)}
                        onChange={() =>
                          toggleSelection(
                            item.id,
                            selectedCondition,
                            setSelectedCondition,
                          )
                        }
                      />
                    ))}
                  </div>
                </FilterSection>

                {/* Bottom Spacing */}
                <div className="h-24" />
              </div>

              {/* Sticky Apply Button */}
              <div className="sticky bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-[#0a0a0a] via-[#0a0a0a] to-transparent border-t border-white/5">
                <motion.button
                  whileTap={{ scale: 0.98 }}
                  onClick={handleApply}
                  className="w-full bg-gradient-to-r from-primary via-yellow-400 to-primary text-primary-foreground font-bold py-4 px-6 rounded-2xl shadow-lg shadow-primary/30 hover:shadow-primary/50 transition-all"
                >
                  Применить фильтры
                  {getTotalFilters() > 0 && ` (${getTotalFilters()})`}
                </motion.button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}

// Filter Section Component
function FilterSection({
  title,
  isExpanded,
  onToggle,
  count,
  children,
}: {
  title: string;
  isExpanded: boolean;
  onToggle: () => void;
  count?: number;
  children: React.ReactNode;
}) {
  return (
    <div className="glass rounded-2xl overflow-hidden">
      <motion.button
        whileTap={{ scale: 0.98 }}
        onClick={onToggle}
        className="w-full flex items-center justify-between p-4 hover:bg-white/5 transition-colors"
      >
        <div className="flex items-center gap-2">
          <h3 className="font-bold text-base">{title}</h3>
          {count !== undefined && count > 0 && (
            <span className="px-2 py-0.5 rounded-full bg-primary/20 text-primary text-xs font-bold">
              {count}
            </span>
          )}
        </div>
        <motion.div
          animate={{ rotate: isExpanded ? 180 : 0 }}
          transition={{ duration: 0.2 }}
        >
          <ChevronDown className="w-5 h-5 text-white/60" />
        </motion.div>
      </motion.button>

      <AnimatePresence>
        {isExpanded && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="overflow-hidden"
          >
            <div className="p-4 pt-0">{children}</div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

// Checkbox Option Component
function CheckboxOption({
  label,
  count,
  checked,
  onChange,
}: {
  label: string;
  count?: number;
  checked: boolean;
  onChange: () => void;
}) {
  return (
    <motion.button
      whileTap={{ scale: 0.98 }}
      onClick={onChange}
      className={cn(
        "w-full flex items-center justify-between p-3 rounded-xl transition-all touch-target",
        checked
          ? "bg-primary/20 border-2 border-primary"
          : "glass hover:glass-strong border-2 border-transparent",
      )}
    >
      <div className="flex items-center gap-3">
        <div
          className={cn(
            "w-5 h-5 rounded-lg flex items-center justify-center transition-all",
            checked ? "bg-primary" : "glass border border-white/20",
          )}
        >
          {checked && <Check className="w-3.5 h-3.5 text-primary-foreground" />}
        </div>
        <span className={cn("text-sm font-medium", checked && "text-primary")}>
          {label}
        </span>
      </div>
      {count !== undefined && (
        <span className="text-xs text-white/40 font-medium">{count}</span>
      )}
    </motion.button>
  );
}

// Price Range Slider Component
function PriceRangeSlider({
  min,
  max,
  value,
  onChange,
}: {
  min: number;
  max: number;
  value: PriceRange;
  onChange: (value: PriceRange) => void;
}) {
  const formatPrice = (price: number) => {
    return new Intl.NumberFormat("ru-RU").format(price) + " с";
  };

  return (
    <div className="space-y-4">
      {/* Price Display */}
      <div className="flex items-center justify-between">
        <div className="glass rounded-xl px-4 py-3 flex-1 mr-2">
          <p className="text-xs text-white/60 mb-1">От</p>
          <p className="font-bold text-primary">{formatPrice(value.min)}</p>
        </div>
        <div className="glass rounded-xl px-4 py-3 flex-1 ml-2">
          <p className="text-xs text-white/60 mb-1">До</p>
          <p className="font-bold text-primary">{formatPrice(value.max)}</p>
        </div>
      </div>

      {/* Range Sliders */}
      <div className="space-y-3">
        <div className="space-y-2">
          <label className="text-xs text-white/60">Минимальная цена</label>
          <input
            type="range"
            min={min}
            max={max}
            step={500}
            value={value.min}
            onChange={(e) =>
              onChange({ ...value, min: parseInt(e.target.value) })
            }
            className="w-full h-2 rounded-full appearance-none cursor-pointer"
            style={{
              background: `linear-gradient(to right, #f5c211 0%, #f5c211 ${(value.min / max) * 100}%, rgba(255,255,255,0.1) ${(value.min / max) * 100}%, rgba(255,255,255,0.1) 100%)`,
            }}
          />
        </div>

        <div className="space-y-2">
          <label className="text-xs text-white/60">Максимальная цена</label>
          <input
            type="range"
            min={min}
            max={max}
            step={500}
            value={value.max}
            onChange={(e) =>
              onChange({ ...value, max: parseInt(e.target.value) })
            }
            className="w-full h-2 rounded-full appearance-none cursor-pointer"
            style={{
              background: `linear-gradient(to right, #f5c211 0%, #f5c211 ${(value.max / max) * 100}%, rgba(255,255,255,0.1) ${(value.max / max) * 100}%, rgba(255,255,255,0.1) 100%)`,
            }}
          />
        </div>
      </div>
    </div>
  );
}
