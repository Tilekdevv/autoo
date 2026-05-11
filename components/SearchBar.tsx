"use client";

import { motion, AnimatePresence } from "framer-motion";
import { Search, Mic, X, TrendingUp, Clock, Car } from "lucide-react";
import { useState, useRef, useEffect } from "react";
import { cn } from "@/lib/utils";

interface SearchSuggestion {
  id: string;
  text: string;
  type: "recent" | "trending" | "car";
  icon?: React.ReactNode;
}

const mockSuggestions: SearchSuggestion[] = [
  {
    id: "1",
    text: "Тормозные колодки Brembo",
    type: "trending",
    icon: <TrendingUp className="w-4 h-4" />,
  },
  {
    id: "2",
    text: "Масляный фильтр",
    type: "recent",
    icon: <Clock className="w-4 h-4" />,
  },
  {
    id: "3",
    text: "BMW 5 Series",
    type: "car",
    icon: <Car className="w-4 h-4" />,
  },
  {
    id: "4",
    text: "Свечи зажигания NGK",
    type: "trending",
    icon: <TrendingUp className="w-4 h-4" />,
  },
  {
    id: "5",
    text: "Амортизаторы",
    type: "recent",
    icon: <Clock className="w-4 h-4" />,
  },
  {
    id: "6",
    text: "Mercedes-Benz E-Class",
    type: "car",
    icon: <Car className="w-4 h-4" />,
  },
];

const popularSearches = [
  "Тормозные колодки",
  "Масляный фильтр",
  "Свечи зажигания",
  "Амортизаторы",
  "Аккумулятор",
];

export default function SearchBar() {
  const [isOpen, setIsOpen] = useState(false);
  const [searchValue, setSearchValue] = useState("");
  const [suggestions, setSuggestions] = useState<SearchSuggestion[]>([]);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (searchValue.length > 0) {
      // Фильтруем suggestions по введенному тексту
      const filtered = mockSuggestions.filter((s) =>
        s.text.toLowerCase().includes(searchValue.toLowerCase()),
      );
      setSuggestions(filtered);
    } else {
      setSuggestions(mockSuggestions);
    }
  }, [searchValue]);

  const handleClear = () => {
    setSearchValue("");
    inputRef.current?.focus();
  };

  const handleSuggestionClick = (text: string) => {
    setSearchValue(text);
    setIsOpen(false);
  };

  return (
    <>
      {/* Search Bar */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative"
      >
        <div
          className={cn(
            "glass-strong rounded-2xl p-2 backdrop-blur-xl transition-all duration-300",
            isOpen && "ring-2 ring-primary/50 shadow-2xl shadow-primary/20",
          )}
        >
          <div className="flex items-center gap-3 px-4 py-3">
            {/* Search Icon */}
            <motion.div
              animate={{
                scale: isOpen ? 1.1 : 1,
                rotate: isOpen ? 90 : 0,
              }}
              transition={{ duration: 0.3 }}
            >
              <Search
                className={cn(
                  "w-5 h-5 flex-shrink-0 transition-colors",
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
              placeholder="Поиск запчастей, марки авто..."
              className="bg-transparent border-none outline-none w-full text-sm placeholder:text-muted-foreground font-medium"
            />

            {/* Clear Button */}
            <AnimatePresence>
              {searchValue && (
                <motion.button
                  initial={{ scale: 0, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  exit={{ scale: 0, opacity: 0 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={handleClear}
                  className="w-6 h-6 rounded-full bg-muted/50 flex items-center justify-center hover:bg-muted transition-colors"
                >
                  <X className="w-3 h-3" />
                </motion.button>
              )}
            </AnimatePresence>

            {/* Voice Search */}
            <motion.button
              whileTap={{ scale: 0.9 }}
              className="w-9 h-9 rounded-xl bg-primary/10 flex items-center justify-center hover:bg-primary/20 transition-colors touch-target"
            >
              <Mic className="w-4 h-4 text-primary" />
            </motion.button>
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
              className="fixed inset-0 bg-black/80 backdrop-blur-sm z-40"
            />

            {/* Suggestions Panel */}
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ type: "spring", damping: 25, stiffness: 300 }}
              className="absolute top-full left-0 right-0 mt-2 glass-strong rounded-2xl backdrop-blur-xl border border-white/10 overflow-hidden z-50 shadow-2xl"
            >
              {/* Suggestions List */}
              {suggestions.length > 0 ? (
                <div className="max-h-[400px] overflow-y-auto">
                  {suggestions.map((suggestion, index) => (
                    <motion.button
                      key={suggestion.id}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.03 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={() => handleSuggestionClick(suggestion.text)}
                      className="w-full flex items-center gap-3 px-4 py-3 hover:bg-white/5 transition-colors text-left touch-target"
                    >
                      <div
                        className={cn(
                          "w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0",
                          suggestion.type === "trending" &&
                            "bg-primary/10 text-primary",
                          suggestion.type === "recent" &&
                            "bg-blue-500/10 text-blue-500",
                          suggestion.type === "car" &&
                            "bg-purple-500/10 text-purple-500",
                        )}
                      >
                        {suggestion.icon}
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium truncate">
                          {suggestion.text}
                        </p>
                        <p className="text-xs text-muted-foreground">
                          {suggestion.type === "trending" &&
                            "Популярный запрос"}
                          {suggestion.type === "recent" && "Недавний поиск"}
                          {suggestion.type === "car" && "Марка автомобиля"}
                        </p>
                      </div>
                    </motion.button>
                  ))}
                </div>
              ) : (
                <div className="px-4 py-8 text-center">
                  <p className="text-sm text-muted-foreground">
                    Ничего не найдено
                  </p>
                </div>
              )}

              {/* Popular Searches */}
              {searchValue.length === 0 && (
                <div className="border-t border-white/10 p-4">
                  <p className="text-xs text-muted-foreground mb-3">
                    Популярные запросы
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {popularSearches.map((search, index) => (
                      <motion.button
                        key={search}
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: 0.1 + index * 0.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => handleSuggestionClick(search)}
                        className="glass rounded-full px-3 py-1.5 text-xs font-medium hover:glass-strong transition-all"
                      >
                        {search}
                      </motion.button>
                    ))}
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
