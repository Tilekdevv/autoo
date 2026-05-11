"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import {
  Search,
  Zap,
  Shield,
  Award,
  ChevronRight,
  Sparkles,
  TrendingUp,
  Clock,
  Package,
  Star,
} from "lucide-react";
import { useState, useRef } from "react";

const features = [
  {
    icon: Zap,
    title: "Быстро",
    description: "Доставка 24ч",
    gradient: "from-yellow-500 to-orange-500",
  },
  {
    icon: Shield,
    title: "Надежно",
    description: "Гарантия 2 года",
    gradient: "from-blue-500 to-cyan-500",
  },
  {
    icon: Award,
    title: "Качество",
    description: "100% оригинал",
    gradient: "from-purple-500 to-pink-500",
  },
];

const stats = [
  { icon: Package, value: "50k+", label: "Товаров в наличии" },
  { icon: Clock, value: "24ч", label: "Средняя доставка" },
  { icon: Star, value: "4.9", label: "Рейтинг магазина" },
  { icon: TrendingUp, value: "99%", label: "Довольных клиентов" },
];

export default function HeroPremium() {
  const [searchFocused, setSearchFocused] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });

  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);
  const scale = useTransform(scrollYProgress, [0, 0.5], [1, 0.95]);
  const y = useTransform(scrollYProgress, [0, 0.5], [0, 50]);

  return (
    <section
      ref={containerRef}
      className="relative min-h-screen flex flex-col overflow-hidden"
    >
      {/* Animated Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#0a0a0a] via-[#0f0f0f] to-[#141414]">
        {/* Animated mesh gradient */}
        <motion.div
          animate={{
            backgroundPosition: ["0% 0%", "100% 100%"],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            repeatType: "reverse",
          }}
          className="absolute inset-0 opacity-30"
          style={{
            backgroundImage: `
              radial-gradient(at 20% 30%, rgba(245, 194, 17, 0.3) 0px, transparent 50%),
              radial-gradient(at 80% 70%, rgba(59, 130, 246, 0.3) 0px, transparent 50%),
              radial-gradient(at 50% 50%, rgba(168, 85, 247, 0.2) 0px, transparent 50%)
            `,
            backgroundSize: "200% 200%",
          }}
        />

        {/* Particles */}
        {[...Array(20)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 bg-primary/30 rounded-full"
            animate={{
              x: [Math.random() * 400 - 200, Math.random() * 400 - 200],
              y: [Math.random() * 800, Math.random() * 800],
              opacity: [0, 1, 0],
            }}
            transition={{
              duration: Math.random() * 10 + 10,
              repeat: Infinity,
              delay: Math.random() * 5,
            }}
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
          />
        ))}

        {/* Grid overlay */}
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage: `
              linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px),
              linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)
            `,
            backgroundSize: "40px 40px",
          }}
        />
      </div>

      {/* Content */}
      <motion.div
        style={{ opacity, scale, y }}
        className="relative z-10 flex-1 flex flex-col justify-center px-6 py-16"
      >
        {/* Premium Badge */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2 }}
          className="mb-8"
        >
          <div className="inline-flex items-center gap-2 glass-strong rounded-full px-5 py-2.5 backdrop-blur-xl border border-primary/20">
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
            >
              <Sparkles className="w-4 h-4 text-primary" />
            </motion.div>
            <span className="text-sm font-bold bg-gradient-to-r from-primary to-yellow-300 bg-clip-text text-transparent">
              Premium Auto Parts
            </span>
          </div>
        </motion.div>

        {/* Main Heading with 3D effect */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.8 }}
          className="mb-6"
        >
          <h1 className="text-6xl md:text-7xl font-black leading-[0.95] tracking-tighter">
            <span className="block text-white drop-shadow-2xl">
              Автозапчасти
            </span>
            <span className="block mt-2 bg-gradient-to-r from-primary via-yellow-300 to-primary bg-clip-text text-transparent animate-gradient drop-shadow-2xl">
              премиум класса
            </span>
          </h1>
        </motion.div>

        {/* Subtitle with blur effect */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="text-lg text-muted-foreground mb-8 max-w-md leading-relaxed"
        >
          Оригинальные детали от мировых брендов.
          <span className="text-primary font-semibold">
            {" "}
            Гарантия качества
          </span>{" "}
          и быстрая доставка по всей России.
        </motion.p>

        {/* Advanced Search Bar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="mb-8"
        >
          <motion.div
            animate={{
              boxShadow: searchFocused
                ? "0 20px 60px -15px rgba(245, 194, 17, 0.3)"
                : "0 10px 30px -15px rgba(0, 0, 0, 0.3)",
            }}
            className={`glass-strong rounded-2xl p-2 backdrop-blur-xl transition-all duration-300 ${
              searchFocused ? "ring-2 ring-primary/50" : ""
            }`}
          >
            <div className="flex items-center gap-3 px-4 py-4">
              <motion.div
                animate={{
                  scale: searchFocused ? 1.1 : 1,
                  rotate: searchFocused ? 90 : 0,
                }}
                transition={{ duration: 0.3 }}
              >
                <Search
                  className={`w-5 h-5 flex-shrink-0 transition-colors ${
                    searchFocused ? "text-primary" : "text-muted-foreground"
                  }`}
                />
              </motion.div>
              <input
                type="text"
                placeholder="Артикул, название или VIN автомобиля..."
                onFocus={() => setSearchFocused(true)}
                onBlur={() => setSearchFocused(false)}
                className="bg-transparent border-none outline-none w-full text-sm placeholder:text-muted-foreground font-medium"
              />
              <motion.button
                whileTap={{ scale: 0.9 }}
                className="bg-primary text-primary-foreground px-4 py-2 rounded-xl font-bold text-sm whitespace-nowrap"
              >
                Найти
              </motion.button>
            </div>
          </motion.div>
        </motion.div>

        {/* Feature Cards */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="grid grid-cols-3 gap-3 mb-8"
        >
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.7 + index * 0.1 }}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="glass rounded-2xl p-4 backdrop-blur-xl hover:glass-strong transition-all cursor-pointer"
              >
                <div
                  className={`w-10 h-10 rounded-xl bg-gradient-to-br ${feature.gradient} flex items-center justify-center mb-3 shadow-lg`}
                >
                  <Icon className="w-5 h-5 text-white" />
                </div>
                <h3 className="font-bold text-sm mb-1">{feature.title}</h3>
                <p className="text-[10px] text-muted-foreground leading-tight">
                  {feature.description}
                </p>
              </motion.div>
            );
          })}
        </motion.div>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.9 }}
          className="flex flex-col gap-3 mb-12"
        >
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="relative overflow-hidden bg-gradient-to-r from-primary via-yellow-400 to-primary bg-[length:200%_100%] text-primary-foreground font-bold py-5 px-6 rounded-2xl flex items-center justify-center gap-2 shadow-2xl shadow-primary/30 touch-target group"
          >
            <motion.div
              className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent"
              animate={{
                x: ["-100%", "100%"],
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                ease: "linear",
              }}
            />
            <span className="relative z-10">Открыть каталог</span>
            <ChevronRight className="w-5 h-5 relative z-10 group-hover:translate-x-1 transition-transform" />
          </motion.button>

          <div className="grid grid-cols-2 gap-3">
            <motion.button
              whileTap={{ scale: 0.98 }}
              className="glass-strong backdrop-blur-xl font-semibold py-4 px-4 rounded-xl hover:bg-white/10 transition-all touch-target text-sm"
            >
              Подбор по VIN
            </motion.button>
            <motion.button
              whileTap={{ scale: 0.98 }}
              className="glass-strong backdrop-blur-xl font-semibold py-4 px-4 rounded-xl hover:bg-white/10 transition-all touch-target text-sm"
            >
              По марке авто
            </motion.button>
          </div>
        </motion.div>

        {/* Stats Grid */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1 }}
          className="grid grid-cols-2 gap-3"
        >
          {stats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 1.1 + index * 0.1 }}
                className="glass rounded-xl p-4 backdrop-blur-xl"
              >
                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <Icon className="w-4 h-4 text-primary" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="text-xl font-bold text-gradient mb-0.5">
                      {stat.value}
                    </div>
                    <div className="text-[10px] text-muted-foreground leading-tight">
                      {stat.label}
                    </div>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </motion.div>

      {/* Bottom Gradient Fade */}
      <div className="absolute bottom-0 left-0 right-0 h-40 bg-gradient-to-t from-[#141414] to-transparent pointer-events-none z-20" />
    </section>
  );
}
