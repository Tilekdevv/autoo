"use client";

import { motion, useMotionValue, useTransform } from "framer-motion";
import {
  Search,
  Zap,
  Shield,
  Award,
  ChevronRight,
  Sparkles,
  ArrowRight,
  Play,
} from "lucide-react";
import { useState } from "react";

export default function HeroLuxury() {
  const [searchValue, setSearchValue] = useState("");
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const rotateX = useTransform(mouseY, [-300, 300], [5, -5]);
  const rotateY = useTransform(mouseX, [-300, 300], [-5, 5]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    mouseX.set(e.clientX - centerX);
    mouseY.set(e.clientY - centerY);
  };

  return (
    <section
      className="relative min-h-screen flex flex-col overflow-hidden bg-black"
      onMouseMove={handleMouseMove}
    >
      {/* Ultra Premium Background */}
      <div className="absolute inset-0">
        {/* Radial gradient overlay */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-primary/20 via-transparent to-transparent" />

        {/* Animated lines */}
        <svg className="absolute inset-0 w-full h-full opacity-10">
          <defs>
            <linearGradient
              id="lineGradient"
              x1="0%"
              y1="0%"
              x2="100%"
              y2="100%"
            >
              <stop offset="0%" stopColor="rgb(245, 194, 17)" stopOpacity="0" />
              <stop
                offset="50%"
                stopColor="rgb(245, 194, 17)"
                stopOpacity="1"
              />
              <stop
                offset="100%"
                stopColor="rgb(245, 194, 17)"
                stopOpacity="0"
              />
            </linearGradient>
          </defs>
          {[...Array(5)].map((_, i) => (
            <motion.line
              key={i}
              x1="0"
              y1={`${i * 20}%`}
              x2="100%"
              y2={`${i * 20 + 10}%`}
              stroke="url(#lineGradient)"
              strokeWidth="2"
              initial={{ pathLength: 0, opacity: 0 }}
              animate={{ pathLength: 1, opacity: 0.5 }}
              transition={{
                duration: 2,
                delay: i * 0.2,
                repeat: Infinity,
                repeatType: "reverse",
              }}
            />
          ))}
        </svg>

        {/* Glow orbs */}
        <motion.div
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.3, 0.6, 0.3],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/30 rounded-full blur-[150px]"
        />
        <motion.div
          animate={{
            scale: [1.2, 1, 1.2],
            opacity: [0.2, 0.5, 0.2],
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-blue-500/20 rounded-full blur-[150px]"
        />
      </div>

      {/* Main Content with 3D perspective */}
      <motion.div
        style={{ rotateX, rotateY, transformPerspective: 1000 }}
        className="relative z-10 flex-1 flex flex-col justify-center px-6 py-20"
      >
        {/* Luxury Badge */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="mb-8 flex justify-center"
        >
          <div className="relative">
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
              className="absolute inset-0 bg-gradient-to-r from-primary via-yellow-300 to-primary blur-xl opacity-50"
            />
            <div className="relative glass-strong rounded-full px-6 py-3 backdrop-blur-xl border border-primary/30">
              <div className="flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-primary" />
                <span className="text-sm font-bold text-primary">
                  Luxury Auto Parts
                </span>
                <Sparkles className="w-4 h-4 text-primary" />
              </div>
            </div>
          </div>
        </motion.div>

        {/* Hero Title with stagger animation */}
        <motion.div className="mb-6 text-center">
          <motion.h1
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-7xl md:text-8xl font-black leading-[0.9] tracking-tighter"
          >
            {["Премиум", "запчасти", "для вашего", "автомобиля"].map(
              (word, i) => (
                <motion.span
                  key={i}
                  initial={{ opacity: 0, y: 50 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 + i * 0.1, duration: 0.8 }}
                  className={`block ${
                    i === 0
                      ? "bg-gradient-to-r from-primary via-yellow-300 to-primary bg-clip-text text-transparent animate-gradient"
                      : "text-white"
                  }`}
                >
                  {word}
                </motion.span>
              ),
            )}
          </motion.h1>
        </motion.div>

        {/* Animated subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7 }}
          className="text-center text-muted-foreground text-lg mb-12 max-w-md mx-auto"
        >
          Эксклюзивные детали от мировых производителей
        </motion.p>

        {/* Premium Search */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.8 }}
          className="mb-8"
        >
          <div className="relative">
            {/* Glow effect */}
            <motion.div
              animate={{
                opacity: searchValue ? [0.5, 1, 0.5] : 0,
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
              }}
              className="absolute -inset-1 bg-gradient-to-r from-primary via-yellow-300 to-primary rounded-3xl blur-xl"
            />

            <div className="relative glass-strong rounded-3xl p-2 backdrop-blur-xl border border-white/10">
              <div className="flex items-center gap-3 px-5 py-5">
                <Search className="w-6 h-6 text-primary flex-shrink-0" />
                <input
                  type="text"
                  value={searchValue}
                  onChange={(e) => setSearchValue(e.target.value)}
                  placeholder="Поиск по артикулу или названию..."
                  className="bg-transparent border-none outline-none w-full text-base placeholder:text-muted-foreground font-medium"
                />
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="bg-gradient-to-r from-primary to-yellow-400 text-primary-foreground px-6 py-3 rounded-2xl font-bold flex items-center gap-2 shadow-lg shadow-primary/30"
                >
                  <span>Найти</span>
                  <ArrowRight className="w-4 h-4" />
                </motion.button>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Feature Pills */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.9 }}
          className="flex flex-wrap justify-center gap-3 mb-12"
        >
          {[
            {
              icon: Zap,
              text: "Доставка 24ч",
              color: "from-yellow-500 to-orange-500",
            },
            {
              icon: Shield,
              text: "Гарантия 2 года",
              color: "from-blue-500 to-cyan-500",
            },
            {
              icon: Award,
              text: "100% оригинал",
              color: "from-purple-500 to-pink-500",
            },
          ].map((item, i) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 1 + i * 0.1 }}
                whileHover={{ scale: 1.05, y: -2 }}
                className="glass rounded-full px-5 py-3 backdrop-blur-xl border border-white/10 cursor-pointer"
              >
                <div className="flex items-center gap-2">
                  <div
                    className={`w-8 h-8 rounded-full bg-gradient-to-br ${item.color} flex items-center justify-center`}
                  >
                    <Icon className="w-4 h-4 text-white" />
                  </div>
                  <span className="text-sm font-semibold">{item.text}</span>
                </div>
              </motion.div>
            );
          })}
        </motion.div>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.1 }}
          className="flex flex-col gap-4"
        >
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="relative group overflow-hidden bg-gradient-to-r from-primary via-yellow-400 to-primary text-primary-foreground font-bold py-6 px-8 rounded-2xl shadow-2xl shadow-primary/40 touch-target"
          >
            <motion.div
              className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent"
              animate={{
                x: ["-200%", "200%"],
              }}
              transition={{
                duration: 3,
                repeat: Infinity,
                ease: "linear",
              }}
            />
            <div className="relative z-10 flex items-center justify-center gap-3">
              <span className="text-lg">Открыть каталог</span>
              <ChevronRight className="w-6 h-6 group-hover:translate-x-1 transition-transform" />
            </div>
          </motion.button>

          <div className="grid grid-cols-2 gap-3">
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="glass-strong backdrop-blur-xl font-semibold py-5 px-4 rounded-xl border border-white/10 hover:border-primary/30 transition-all touch-target"
            >
              <div className="flex items-center justify-center gap-2">
                <Play className="w-4 h-4" />
                <span>Видео-обзор</span>
              </div>
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="glass-strong backdrop-blur-xl font-semibold py-5 px-4 rounded-xl border border-white/10 hover:border-primary/30 transition-all touch-target"
            >
              Подбор по VIN
            </motion.button>
          </div>
        </motion.div>

        {/* Floating Stats */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.3 }}
          className="mt-16 grid grid-cols-3 gap-4"
        >
          {[
            { value: "50k+", label: "Товаров" },
            { value: "24ч", label: "Доставка" },
            { value: "4.9★", label: "Рейтинг" },
          ].map((stat, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.4 + i * 0.1 }}
              whileHover={{ y: -5 }}
              className="text-center glass rounded-2xl p-4 backdrop-blur-xl border border-white/5"
            >
              <div className="text-3xl font-black text-gradient mb-1">
                {stat.value}
              </div>
              <div className="text-xs text-muted-foreground font-medium">
                {stat.label}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </motion.div>

      {/* Bottom fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-black to-transparent pointer-events-none z-20" />
    </section>
  );
}
