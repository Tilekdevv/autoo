"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import SearchBar from "@/components/SearchBar";
import SearchBarPremium from "@/components/SearchBarPremium";
import { Zap, Crown } from "lucide-react";

export default function SearchDemoPage() {
  const [activeSearch, setActiveSearch] = useState<"basic" | "premium">(
    "basic",
  );

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#0a0a0a] via-[#0f0f0f] to-[#141414] p-6">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-8 pt-6"
      >
        <h1 className="text-3xl font-bold mb-2">Search Components</h1>
        <p className="text-muted-foreground">
          Современные поисковики для мобильного сайта
        </p>
      </motion.div>

      {/* Search Type Selector */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="mb-8"
      >
        <div className="glass-strong rounded-2xl p-2 backdrop-blur-xl border border-white/10">
          <div className="grid grid-cols-2 gap-2">
            <motion.button
              whileTap={{ scale: 0.98 }}
              onClick={() => setActiveSearch("basic")}
              className={`px-4 py-3 rounded-xl font-semibold text-sm transition-all touch-target ${
                activeSearch === "basic"
                  ? "bg-primary text-primary-foreground shadow-lg"
                  : "hover:bg-white/5"
              }`}
            >
              <div className="flex items-center justify-center gap-2">
                <Zap className="w-4 h-4" />
                <span>Basic Search</span>
              </div>
            </motion.button>
            <motion.button
              whileTap={{ scale: 0.98 }}
              onClick={() => setActiveSearch("premium")}
              className={`px-4 py-3 rounded-xl font-semibold text-sm transition-all touch-target ${
                activeSearch === "premium"
                  ? "bg-primary text-primary-foreground shadow-lg"
                  : "hover:bg-white/5"
              }`}
            >
              <div className="flex items-center justify-center gap-2">
                <Crown className="w-4 h-4" />
                <span>Premium Search</span>
              </div>
            </motion.button>
          </div>
        </div>
      </motion.div>

      {/* Active Search Component */}
      <motion.div
        key={activeSearch}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="mb-12"
      >
        {activeSearch === "basic" ? <SearchBar /> : <SearchBarPremium />}
      </motion.div>

      {/* Features */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="mb-8"
      >
        <h2 className="text-xl font-bold mb-4">Особенности</h2>
        <div className="grid gap-3">
          {[
            {
              title: "Search Suggestions",
              description: "Автоматические подсказки при вводе",
              available: { basic: true, premium: true },
            },
            {
              title: "Voice Search",
              description: "Голосовой поиск запчастей",
              available: { basic: true, premium: true },
            },
            {
              title: "Recent Searches",
              description: "История недавних поисков",
              available: { basic: false, premium: true },
            },
            {
              title: "Trending Searches",
              description: "Популярные запросы",
              available: { basic: false, premium: true },
            },
            {
              title: "Search Results Preview",
              description: "Предпросмотр результатов",
              available: { basic: false, premium: true },
            },
            {
              title: "Quick Actions",
              description: "Быстрые действия (VIN, марка)",
              available: { basic: false, premium: true },
            },
            {
              title: "Glassmorphism",
              description: "Blur эффекты и прозрачность",
              available: { basic: true, premium: true },
            },
            {
              title: "Smooth Animations",
              description: "Плавные анимации переходов",
              available: { basic: true, premium: true },
            },
          ].map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.4 + index * 0.05 }}
              className="glass rounded-xl p-4"
            >
              <div className="flex items-start justify-between gap-4">
                <div className="flex-1">
                  <h3 className="font-bold mb-1">{feature.title}</h3>
                  <p className="text-sm text-muted-foreground">
                    {feature.description}
                  </p>
                </div>
                <div className="flex gap-2">
                  <span
                    className={`text-xs px-2 py-1 rounded ${
                      feature.available.basic
                        ? "bg-green-500/20 text-green-500"
                        : "bg-red-500/20 text-red-500"
                    }`}
                  >
                    Basic
                  </span>
                  <span
                    className={`text-xs px-2 py-1 rounded ${
                      feature.available.premium
                        ? "bg-green-500/20 text-green-500"
                        : "bg-red-500/20 text-red-500"
                    }`}
                  >
                    Premium
                  </span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Usage Examples */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
      >
        <h2 className="text-xl font-bold mb-4">Использование</h2>

        <div className="space-y-4">
          {/* Basic Search */}
          <div className="glass rounded-2xl p-6">
            <h3 className="font-bold mb-3 flex items-center gap-2">
              <Zap className="w-5 h-5 text-primary" />
              Basic Search
            </h3>
            <div className="bg-black/50 rounded-xl p-4 font-mono text-xs overflow-x-auto">
              <pre className="text-green-400">{`import SearchBar from "@/components/SearchBar";

<SearchBar />`}</pre>
            </div>
          </div>

          {/* Premium Search */}
          <div className="glass rounded-2xl p-6">
            <h3 className="font-bold mb-3 flex items-center gap-2">
              <Crown className="w-5 h-5 text-primary" />
              Premium Search
            </h3>
            <div className="bg-black/50 rounded-xl p-4 font-mono text-xs overflow-x-auto">
              <pre className="text-green-400">{`import SearchBarPremium from "@/components/SearchBarPremium";

<SearchBarPremium />`}</pre>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Tips */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6 }}
        className="mt-8 glass-strong rounded-2xl p-6 border border-primary/20"
      >
        <h3 className="font-bold mb-3 text-primary">💡 Советы</h3>
        <ul className="space-y-2 text-sm text-muted-foreground">
          <li>• Кликните на поле поиска чтобы открыть overlay</li>
          <li>• Начните вводить текст для поиска</li>
          <li>• Используйте голосовой поиск (иконка микрофона)</li>
          <li>• Premium версия показывает результаты в реальном времени</li>
          <li>• Кликните вне overlay чтобы закрыть</li>
        </ul>
      </motion.div>
    </div>
  );
}
