"use client";

import { motion } from "framer-motion";
import {
  Search,
  Zap,
  Shield,
  TrendingUp,
  ChevronRight,
  Sparkles,
  Car,
  Settings,
} from "lucide-react";
import { useState } from "react";

const floatingCards = [
  {
    icon: Zap,
    label: "Быстрая доставка",
    color: "from-yellow-500 to-orange-500",
    position: "top-20 right-4",
  },
  {
    icon: Shield,
    label: "Гарантия качества",
    color: "from-blue-500 to-cyan-500",
    position: "top-40 left-4",
  },
  {
    icon: TrendingUp,
    label: "Лучшие цены",
    color: "from-green-500 to-emerald-500",
    position: "bottom-32 right-6",
  },
];

const quickCategories = [
  { icon: Settings, label: "Двигатель", count: "2.5k" },
  { icon: Car, label: "Кузов", count: "1.8k" },
  { icon: Sparkles, label: "Новинки", count: "320" },
];

export default function HeroModern() {
  const [searchFocused, setSearchFocused] = useState(false);

  return (
    <section className="relative min-h-screen flex flex-col overflow-hidden bg-gradient-to-b from-[#0a0a0a] via-[#0f0f0f] to-[#141414]">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        {/* Large gradient orbs */}
        <motion.div
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.3, 0.5, 0.3],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute -top-20 -right-20 w-80 h-80 bg-primary/30 rounded-full blur-[120px]"
        />
        <motion.div
          animate={{
            scale: [1.2, 1, 1.2],
            opacity: [0.2, 0.4, 0.2],
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute -bottom-20 -left-20 w-96 h-96 bg-blue-500/20 rounded-full blur-[120px]"
        />

        {/* Grid pattern */}
        <div
          className="absolute inset-0 opacity-[0.02]"
          style={{
            backgroundImage: `linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px),
                            linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)`,
            backgroundSize: "50px 50px",
          }}
        />

        {/* Automotive icons floating */}
        <motion.div
          animate={{
            y: [0, -20, 0],
            rotate: [0, 5, 0],
          }}
          transition={{
            duration: 6,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute top-32 left-8 opacity-10"
        >
          <Settings className="w-24 h-24 text-primary" />
        </motion.div>
        <motion.div
          animate={{
            y: [0, 20, 0],
            rotate: [0, -5, 0],
          }}
          transition={{
            duration: 7,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 1,
          }}
          className="absolute bottom-40 right-12 opacity-10"
        >
          <Car className="w-32 h-32 text-blue-500" />
        </motion.div>
      </div>

      {/* Floating Cards */}
      {floatingCards.map((card, index) => {
        const Icon = card.icon;
        return (
          <motion.div
            key={index}
            initial={{ opacity: 0, scale: 0.8, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{
              delay: 0.5 + index * 0.2,
              duration: 0.6,
            }}
            className={`absolute ${card.position} z-10`}
          >
            <motion.div
              animate={{
                y: [0, -10, 0],
              }}
              transition={{
                duration: 3 + index,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="glass-strong rounded-2xl p-3 backdrop-blur-xl shadow-2xl"
            >
              <div className="flex items-center gap-2">
                <div
                  className={`w-8 h-8 rounded-lg bg-gradient-to-br ${card.color} flex items-center justify-center`}
                >
                  <Icon className="w-4 h-4 text-white" />
                </div>
                <span className="text-xs font-semibold whitespace-nowrap">
                  {card.label}
                </span>
              </div>
            </motion.div>
          </motion.div>
        );
      })}

      {/* Main Content */}
      <div className="relative z-20 flex-1 flex flex-col justify-center px-6 py-12">
        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="mb-6"
        >
          <div className="inline-flex items-center gap-2 glass-strong rounded-full px-4 py-2 backdrop-blur-xl">
            <Sparkles className="w-4 h-4 text-primary" />
            <span className="text-xs font-semibold text-primary">
              Премиум качество
            </span>
          </div>
        </motion.div>

        {/* Main Heading */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="mb-4"
        >
          <h1 className="text-5xl md:text-6xl font-bold leading-[1.1] tracking-tight">
            Автозапчасти
            <br />
            <span className="bg-gradient-to-r from-primary via-yellow-300 to-primary bg-clip-text text-transparent animate-gradient">
              нового поколения
            </span>
          </h1>
        </motion.div>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="text-muted-foreground text-lg mb-8 max-w-md"
        >
          Оригинальные детали от ведущих производителей с доставкой за 24 часа
        </motion.p>

        {/* Search Bar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="mb-6"
        >
          <div
            className={`glass-strong rounded-2xl p-1.5 backdrop-blur-xl transition-all duration-300 ${
              searchFocused
                ? "ring-2 ring-primary/50 shadow-2xl shadow-primary/20"
                : ""
            }`}
          >
            <div className="flex items-center gap-3 px-4 py-4">
              <Search
                className={`w-5 h-5 flex-shrink-0 transition-colors ${
                  searchFocused ? "text-primary" : "text-muted-foreground"
                }`}
              />
              <input
                type="text"
                placeholder="Найти запчасть по артикулу или названию..."
                onFocus={() => setSearchFocused(true)}
                onBlur={() => setSearchFocused(false)}
                className="bg-transparent border-none outline-none w-full text-sm placeholder:text-muted-foreground"
              />
            </div>
          </div>
        </motion.div>

        {/* Quick Categories */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="grid grid-cols-3 gap-3 mb-8"
        >
          {quickCategories.map((category, index) => {
            const Icon = category.icon;
            return (
              <motion.button
                key={index}
                whileTap={{ scale: 0.95 }}
                className="glass rounded-xl p-4 hover:glass-strong transition-all touch-target group"
              >
                <div className="flex flex-col items-center gap-2">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary/20 to-primary/5 flex items-center justify-center group-hover:from-primary/30 group-hover:to-primary/10 transition-all">
                    <Icon className="w-6 h-6 text-primary" />
                  </div>
                  <div className="text-center">
                    <p className="text-xs font-semibold leading-tight">
                      {category.label}
                    </p>
                    <p className="text-[10px] text-muted-foreground mt-0.5">
                      {category.count}
                    </p>
                  </div>
                </div>
              </motion.button>
            );
          })}
        </motion.div>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7 }}
          className="flex flex-col sm:flex-row gap-3"
        >
          <motion.button
            whileTap={{ scale: 0.98 }}
            className="flex-1 bg-gradient-to-r from-primary via-yellow-400 to-primary bg-[length:200%_100%] hover:bg-[position:100%_0] text-primary-foreground font-bold py-4 px-6 rounded-xl flex items-center justify-center gap-2 shadow-lg shadow-primary/25 transition-all touch-target"
          >
            <span>Каталог запчастей</span>
            <ChevronRight className="w-5 h-5" />
          </motion.button>

          <motion.button
            whileTap={{ scale: 0.98 }}
            className="flex-1 glass-strong backdrop-blur-xl font-semibold py-4 px-6 rounded-xl hover:bg-white/10 transition-all touch-target"
          >
            Подбор по авто
          </motion.button>
        </motion.div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
          className="mt-12 grid grid-cols-3 gap-4"
        >
          {[
            { value: "50k+", label: "Товаров" },
            { value: "24ч", label: "Доставка" },
            { value: "99%", label: "Довольных" },
          ].map((stat, index) => (
            <div key={index} className="text-center">
              <div className="text-2xl font-bold text-gradient mb-1">
                {stat.value}
              </div>
              <div className="text-xs text-muted-foreground">{stat.label}</div>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Bottom Fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-[#141414] to-transparent pointer-events-none" />
    </section>
  );
}
