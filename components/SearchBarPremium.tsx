"use client";

import { motion, AnimatePresence } from "framer-motion";
import {
  Search,
  Mic,
  X,
  TrendingUp,
  Clock,
  Car,
  Sparkles,
  ArrowRight,
  Filter,
} from "lucide-react";
import { useState, useRef, useEffect } from "react";
import { cn } from "@/lib/utils";

interface SearchResult {
  id: string;
  title: string;
  category: string;
  price: number;
  image: string;
  inStock: boolean;
}

const mockResults: SearchResult[] = [
  {
    id: "1",
    title: "Тормозные колодки Brembo Premium",
    category: "Тормозная система",
    price: 4500,
    image: "🛞",
    inStock: true,
  },
  {
    id: "2",
    title: "Масляный фильтр Bosch Original",
    category: "Фильтры",
    price: 890,
    image: "🔧",
    inStock: true,
  },
  {
    id: "3",
    title: "Свечи зажигания NGK Platinum",
    category: "Система зажигания",
    price: 1200,
    image: "⚡",
    inStock: true,
  },
];

const recentSearches = [
  { text: "Тормозные колодки", time: "2 часа назад" },
  { text: "BMW 5 Series", time: "Вчера" },
  { text: "Масляный фильтр", time: "3 дня назад" },
];

const trendingSearches = [
  { text: "Свечи зажигания NGK", count: "2.5k" },
  { text: "Амортизаторы Monroe", count: "1.8k" },
  { text: "Аккумулятор Bosch", count: "1.2k" },
];

export default function SearchBarPremium() {
  const [isOpen, setIsOpen] = useState(false);
  const [searchValue, setSearchValue] = useState("");
  const [isVoiceActive, setIsVoiceActive] = useState(false);
  const [showResults, setShowResults] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (searchValue.length > 2) {
      setShowResults(true);
    } else {
      setShowResults(false);
    }
  }, [searchValue]);

  const handleVoiceSearch = () => {
    setIsVoiceActive(!isVoiceActive);
    // Здесь будет логика голосового поиска
  };

  return (
    <>
      {/* Premium Search Bar */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative"
      >
        {/* Glow effect */}
        <motion.div
          animate={{
            opacity: isOpen ? [0.5, 1, 0.5] : 0,
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
          }}
          className="absolute -inset-1 bg-gradient-to-r from-primary via-yellow-300 to-primary rounded-3xl blur-xl"
        />

        <div
          className={cn(
            "relative glass-strong rounded-3xl p-2 backdrop-blur-xl transition-all duration-300 border",
            isOpen ? "border-primary/30" : "border-white/10",
          )}
        >
          <div className="flex items-center gap-3 px-5 py-4">
            {/* Search Icon */}
            <motion.div
              animate={{
                scale: isOpen ? 1.2 : 1,
                rotate: isOpen ? 360 : 0,
              }}
              transition={{ duration: 0.5 }}
            >
              <Search
                className={cn(
                  "w-6 h-6 flex-shrink-0 transition-colors",
                  isOpen ? "text-primary" : "text-muted-foreground",
                )}
              />
            </motion.div>

            {/* Input */}
            <input
              ref={inputRef}
              type="text"
              value={searchValue}
              onChange={(e) => setSearchValue(e.target.value)}
              onFocus={() => setIsOpen(true)}
              placeholder="Найти запчасть по артикулу или названию..."
              className="bg-transparent border-none outline-none w-full text-base placeholder:text-muted-foreground font-medium"
            />

            {/* Actions */}
            <div className="flex items-center gap-2">
              {/* Clear Button */}
              <AnimatePresence>
                {searchValue && (
                  <motion.button
                    initial={{ scale: 0, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    exit={{ scale: 0, opacity: 0 }}
                    whileTap={{ scale: 0.9 }}
                    onClick={() => setSearchValue("")}
                    className="w-8 h-8 rounded-full glass flex items-center justify-center hover:bg-white/10 transition-colors"
                  >
                    <X className="w-4 h-4" />
                  </motion.button>
                )}
              </AnimatePresence>

              {/* Filter Button */}
              <motion.button
                whileTap={{ scale: 0.9 }}
                className="w-10 h-10 rounded-xl glass flex items-center justify-center hover:bg-white/10 transition-colors touch-target"
              >
                <Filter className="w-5 h-5" />
              </motion.button>

              {/* Voice Search */}
              <motion.button
                whileTap={{ scale: 0.9 }}
                onClick={handleVoiceSearch}
                className={cn(
                  "w-10 h-10 rounded-xl flex items-center justify-center transition-all touch-target",
                  isVoiceActive
                    ? "bg-gradient-to-r from-primary to-yellow-400 text-primary-foreground shadow-lg shadow-primary/50"
                    : "glass hover:bg-white/10",
                )}
              >
                <motion.div
                  animate={isVoiceActive ? { scale: [1, 1.2, 1] } : {}}
                  transition={{ duration: 1, repeat: Infinity }}
                >
                  <Mic className="w-5 h-5" />
                </motion.div>
              </motion.button>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Search Overlay */}
      <AnimatePresence>
        {isOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsOpen(false)}
              className="fixed inset-0 bg-black/90 backdrop-blur-xl z-40"
            />

            {/* Content Panel */}
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ type: "spring", damping: 25, stiffness: 300 }}
              className="absolute top-full left-0 right-0 mt-3 glass-strong rounded-3xl backdrop-blur-xl border border-white/10 overflow-hidden z-50 shadow-2xl"
            >
              {/* Search Results */}
              {showResults ? (
                <div className="p-4">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-sm font-bold">Результаты поиска</h3>
                    <span className="text-xs text-muted-foreground">
                      {mockResults.length} товаров
                    </span>
                  </div>

                  <div className="space-y-2">
                    {mockResults.map((result, index) => (
                      <motion.button
                        key={result.id}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: index * 0.05 }}
                        whileTap={{ scale: 0.98 }}
                        className="w-full glass rounded-2xl p-3 hover:glass-strong transition-all text-left touch-target"
                      >
                        <div className="flex items-center gap-3">
                          <div className="w-12 h-12 rounded-xl bg-secondary/50 flex items-center justify-center text-2xl flex-shrink-0">
                            {result.image}
                          </div>
                          <div className="flex-1 min-w-0">
                            <p className="text-sm font-semibold truncate">
                              {result.title}
                            </p>
                            <p className="text-xs text-muted-foreground">
                              {result.category}
                            </p>
                          </div>
                          <div className="text-right flex-shrink-0">
                            <p className="text-sm font-bold text-primary">
                              {result.price.toLocaleString()} с
                            </p>
                            <p
                              className={cn(
                                "text-xs",
                                result.inStock
                                  ? "text-green-500"
                                  : "text-red-500",
                              )}
                            >
                              {result.inStock ? "В наличии" : "Под заказ"}
                            </p>
                          </div>
                        </div>
                      </motion.button>
                    ))}
                  </div>

                  <motion.button
                    whileTap={{ scale: 0.98 }}
                    className="w-full mt-3 bg-primary text-primary-foreground font-bold py-3 px-4 rounded-xl flex items-center justify-center gap-2 shadow-lg shadow-primary/30"
                  >
                    <span>Показать все результаты</span>
                    <ArrowRight className="w-4 h-4" />
                  </motion.button>
                </div>
              ) : (
                <div className="p-4">
                  {/* Recent Searches */}
                  <div className="mb-6">
                    <div className="flex items-center justify-between mb-3">
                      <h3 className="text-sm font-bold flex items-center gap-2">
                        <Clock className="w-4 h-4 text-blue-500" />
                        Недавние поиски
                      </h3>
                      <button className="text-xs text-primary font-semibold">
                        Очистить
                      </button>
                    </div>
                    <div className="space-y-2">
                      {recentSearches.map((search, index) => (
                        <motion.button
                          key={index}
                          initial={{ opacity: 0, x: -20 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: index * 0.05 }}
                          whileTap={{ scale: 0.98 }}
                          onClick={() => setSearchValue(search.text)}
                          className="w-full flex items-center justify-between px-3 py-2 rounded-xl hover:glass transition-all text-left"
                        >
                          <span className="text-sm font-medium">
                            {search.text}
                          </span>
                          <span className="text-xs text-muted-foreground">
                            {search.time}
                          </span>
                        </motion.button>
                      ))}
                    </div>
                  </div>

                  {/* Trending Searches */}
                  <div>
                    <h3 className="text-sm font-bold flex items-center gap-2 mb-3">
                      <TrendingUp className="w-4 h-4 text-primary" />
                      Популярные запросы
                    </h3>
                    <div className="space-y-2">
                      {trendingSearches.map((search, index) => (
                        <motion.button
                          key={index}
                          initial={{ opacity: 0, x: -20 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: 0.15 + index * 0.05 }}
                          whileTap={{ scale: 0.98 }}
                          onClick={() => setSearchValue(search.text)}
                          className="w-full flex items-center justify-between px-3 py-2 rounded-xl hover:glass transition-all text-left"
                        >
                          <div className="flex items-center gap-2">
                            <Sparkles className="w-4 h-4 text-primary" />
                            <span className="text-sm font-medium">
                              {search.text}
                            </span>
                          </div>
                          <span className="text-xs text-muted-foreground">
                            {search.count} поисков
                          </span>
                        </motion.button>
                      ))}
                    </div>
                  </div>

                  {/* Quick Actions */}
                  <div className="mt-6 pt-6 border-t border-white/10">
                    <div className="grid grid-cols-2 gap-2">
                      <motion.button
                        whileTap={{ scale: 0.98 }}
                        className="glass rounded-xl p-3 hover:glass-strong transition-all text-left"
                      >
                        <Car className="w-5 h-5 text-primary mb-2" />
                        <p className="text-xs font-semibold">Поиск по марке</p>
                      </motion.button>
                      <motion.button
                        whileTap={{ scale: 0.98 }}
                        className="glass rounded-xl p-3 hover:glass-strong transition-all text-left"
                      >
                        <Sparkles className="w-5 h-5 text-primary mb-2" />
                        <p className="text-xs font-semibold">Поиск по VIN</p>
                      </motion.button>
                    </div>
                  </div>
                </div>
              )}
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
