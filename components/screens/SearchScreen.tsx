"use client";

import { motion, AnimatePresence } from "framer-motion";
import { Search, X, Clock, TrendingUp, ArrowLeft } from "lucide-react";
import { useState, useEffect } from "react";
import { useApp } from "@/contexts/AppContext";
import ProductCardLocal from "@/components/ProductCardLocal";

// Mock products data
const mockProducts = [
  {
    id: "1",
    name: "Тормозные колодки передние",
    price: 4500,
    image: "https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?w=400",
    brand: "Brembo",
    article: "P85020",
    rating: 4.8,
    reviews: 156,
    inStock: true,
  },
  {
    id: "2",
    name: "Масляный фильтр",
    price: 850,
    image: "https://images.unsplash.com/photo-1625047509168-a7026f36de04?w=400",
    brand: "Mann Filter",
    article: "W712/75",
    rating: 4.9,
    reviews: 203,
    inStock: true,
  },
  {
    id: "3",
    name: "Свечи зажигания (комплект)",
    price: 2200,
    image: "https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?w=400",
    brand: "NGK",
    article: "BKR6E-11",
    rating: 4.7,
    reviews: 89,
    inStock: true,
  },
];

const trendingSearches = [
  "Тормозные колодки",
  "Масляный фильтр",
  "Свечи зажигания",
  "Воздушный фильтр",
  "Амортизаторы",
];

export default function SearchScreen() {
  const {
    searchQuery,
    setSearchQuery,
    searchHistory,
    addToSearchHistory,
    clearSearchHistory,
    setActiveScreen,
  } = useApp();

  const [localQuery, setLocalQuery] = useState(searchQuery);
  const [results, setResults] = useState(mockProducts);
  const [isSearching, setIsSearching] = useState(false);

  useEffect(() => {
    if (localQuery.trim()) {
      setIsSearching(true);
      const timer = setTimeout(() => {
        const filtered = mockProducts.filter(
          (product) =>
            product.name.toLowerCase().includes(localQuery.toLowerCase()) ||
            product.brand.toLowerCase().includes(localQuery.toLowerCase()) ||
            product.article.toLowerCase().includes(localQuery.toLowerCase()),
        );
        setResults(filtered);
        setIsSearching(false);
      }, 300);
      return () => clearTimeout(timer);
    } else {
      setResults(mockProducts);
    }
  }, [localQuery]);

  const handleSearch = (query: string) => {
    setLocalQuery(query);
    setSearchQuery(query);
    if (query.trim()) {
      addToSearchHistory(query);
    }
  };

  const handleBack = () => {
    setActiveScreen("home");
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="min-h-screen bg-background"
    >
      {/* Header */}
      <div className="sticky top-0 z-50 glass-strong border-b border-white/10 px-4 py-3">
        <div className="flex items-center gap-3">
          <button
            onClick={handleBack}
            className="p-2 -ml-2 rounded-xl hover:bg-white/5 transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <div className="flex-1 relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
            <input
              type="text"
              value={localQuery}
              onChange={(e) => handleSearch(e.target.value)}
              placeholder="Поиск запчастей..."
              autoFocus
              className="w-full bg-white/5 border border-white/10 rounded-xl pl-12 pr-10 py-3 text-sm outline-none focus:ring-2 focus:ring-primary/50 transition-all"
            />
            {localQuery && (
              <button
                onClick={() => handleSearch("")}
                className="absolute right-3 top-1/2 -translate-y-1/2 p-1 rounded-full hover:bg-white/10 transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>
      </div>

      <div className="px-4 py-6 space-y-6">
        {/* Search History */}
        {!localQuery && searchHistory.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-2">
                <Clock className="w-4 h-4 text-muted-foreground" />
                <h3 className="text-sm font-semibold">История поиска</h3>
              </div>
              <button
                onClick={clearSearchHistory}
                className="text-xs text-primary hover:underline"
              >
                Очистить
              </button>
            </div>
            <div className="flex flex-wrap gap-2">
              {searchHistory.map((query, index) => (
                <motion.button
                  key={index}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: index * 0.05 }}
                  onClick={() => handleSearch(query)}
                  className="px-4 py-2 bg-white/5 hover:bg-white/10 rounded-full text-sm transition-colors"
                >
                  {query}
                </motion.button>
              ))}
            </div>
          </motion.div>
        )}

        {/* Trending Searches */}
        {!localQuery && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
          >
            <div className="flex items-center gap-2 mb-3">
              <TrendingUp className="w-4 h-4 text-primary" />
              <h3 className="text-sm font-semibold">Популярные запросы</h3>
            </div>
            <div className="flex flex-wrap gap-2">
              {trendingSearches.map((query, index) => (
                <motion.button
                  key={index}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.1 + index * 0.05 }}
                  onClick={() => handleSearch(query)}
                  className="px-4 py-2 bg-primary/10 hover:bg-primary/20 text-primary rounded-full text-sm transition-colors"
                >
                  {query}
                </motion.button>
              ))}
            </div>
          </motion.div>
        )}

        {/* Search Results */}
        {localQuery && (
          <div>
            <h3 className="text-sm font-semibold mb-4">
              {isSearching
                ? "Поиск..."
                : `Найдено: ${results.length} ${results.length === 1 ? "товар" : "товаров"}`}
            </h3>
            <AnimatePresence mode="wait">
              {isSearching ? (
                <div className="grid grid-cols-2 gap-4">
                  {[1, 2, 3, 4].map((i) => (
                    <div
                      key={i}
                      className="glass rounded-2xl p-4 animate-pulse"
                    >
                      <div className="aspect-square bg-white/5 rounded-xl mb-3" />
                      <div className="h-4 bg-white/5 rounded mb-2" />
                      <div className="h-3 bg-white/5 rounded w-2/3" />
                    </div>
                  ))}
                </div>
              ) : results.length > 0 ? (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="grid grid-cols-2 gap-4"
                >
                  {results.map((product, index) => (
                    <motion.div
                      key={product.id}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.05 }}
                    >
                      <ProductCardLocal product={product} />
                    </motion.div>
                  ))}
                </motion.div>
              ) : (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="text-center py-12"
                >
                  <div className="w-20 h-20 mx-auto mb-4 rounded-full bg-white/5 flex items-center justify-center">
                    <Search className="w-10 h-10 text-muted-foreground" />
                  </div>
                  <h3 className="text-lg font-semibold mb-2">
                    Ничего не найдено
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    Попробуйте изменить запрос
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        )}
      </div>
    </motion.div>
  );
}
