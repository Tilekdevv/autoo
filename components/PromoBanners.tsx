"use client";

import { motion } from "framer-motion";
import { ArrowRight, Zap, TrendingUp, Sparkles, Tag } from "lucide-react";

export default function PromoBanners() {
  const banners = [
    {
      id: 1,
      title: "Летняя распродажа",
      subtitle: "Скидки до 50%",
      description: "На все масла и фильтры",
      image: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
      icon: Tag,
      badge: "-50%",
      cta: "Смотреть",
    },
    {
      id: 2,
      title: "Новинки 2026",
      subtitle: "Премиум запчасти",
      description: "Оригинальные детали от ведущих брендов",
      image: "linear-gradient(135deg, #f093fb 0%, #f5576c 100%)",
      icon: Sparkles,
      badge: "NEW",
      cta: "Открыть",
    },
    {
      id: 3,
      title: "Хит продаж",
      subtitle: "Тормозные диски",
      description: "Высокое качество по лучшей цене",
      image: "linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)",
      icon: TrendingUp,
      badge: "TOP",
      cta: "Купить",
    },
    {
      id: 4,
      title: "Быстрая доставка",
      subtitle: "За 2 часа",
      description: "Бесплатная доставка от 5000с",
      image: "linear-gradient(135deg, #fa709a 0%, #fee140 100%)",
      icon: Zap,
      badge: "2H",
      cta: "Заказать",
    },
  ];

  return (
    <section className="px-4 py-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="mb-6"
      >
        <h2 className="text-2xl font-black mb-2">Акции и предложения</h2>
        <p className="text-sm text-white/60">
          Специальные предложения только для вас
        </p>
      </motion.div>

      <div className="space-y-4">
        {banners.map((banner, index) => (
          <motion.div
            key={banner.id}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.1 }}
            whileTap={{ scale: 0.98 }}
            className="relative overflow-hidden rounded-3xl cursor-pointer group"
          >
            {/* Background with gradient */}
            <div
              className="absolute inset-0"
              style={{ background: banner.image }}
            />

            {/* Dark overlay */}
            <div className="absolute inset-0 bg-gradient-to-br from-black/60 via-black/40 to-black/60" />

            {/* Glassmorphism overlay */}
            <div className="absolute inset-0 glass opacity-30" />

            {/* Animated gradient overlay on hover */}
            <motion.div
              className="absolute inset-0 bg-gradient-to-r from-primary/20 via-yellow-400/20 to-primary/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
              animate={{
                backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"],
              }}
              transition={{
                duration: 3,
                repeat: Infinity,
                ease: "linear",
              }}
            />

            {/* Content */}
            <div className="relative p-6 flex items-center justify-between">
              <div className="flex-1">
                {/* Badge */}
                <motion.div
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 + 0.2 }}
                  className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-primary/20 backdrop-blur-xl border border-primary/30 mb-3"
                >
                  <banner.icon className="w-3 h-3 text-primary" />
                  <span className="text-xs font-bold text-primary">
                    {banner.badge}
                  </span>
                </motion.div>

                {/* Title */}
                <h3 className="text-xl font-black mb-1 leading-tight">
                  {banner.title}
                </h3>

                {/* Subtitle */}
                <p className="text-lg font-bold text-primary mb-2 leading-tight">
                  {banner.subtitle}
                </p>

                {/* Description */}
                <p className="text-sm text-white/70 mb-4 leading-snug">
                  {banner.description}
                </p>

                {/* CTA Button */}
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white/10 backdrop-blur-xl border border-white/20 hover:bg-white/20 transition-all font-semibold text-sm group/btn"
                >
                  <span>{banner.cta}</span>
                  <ArrowRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
                </motion.button>
              </div>

              {/* Decorative element */}
              <motion.div
                animate={{
                  rotate: [0, 360],
                }}
                transition={{
                  duration: 20,
                  repeat: Infinity,
                  ease: "linear",
                }}
                className="absolute -right-8 -top-8 w-32 h-32 rounded-full bg-gradient-to-br from-white/10 to-transparent blur-2xl"
              />
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

// Compact Banner Variant
export function CompactPromoBanners() {
  const banners = [
    {
      id: 1,
      title: "Скидка 30%",
      subtitle: "На масла",
      gradient: "from-purple-500 to-pink-500",
      icon: Tag,
    },
    {
      id: 2,
      title: "Новинки",
      subtitle: "2026 года",
      gradient: "from-blue-500 to-cyan-500",
      icon: Sparkles,
    },
    {
      id: 3,
      title: "Хиты",
      subtitle: "Продаж",
      gradient: "from-orange-500 to-red-500",
      icon: TrendingUp,
    },
  ];

  return (
    <section className="px-4 py-6">
      <div className="grid grid-cols-3 gap-3">
        {banners.map((banner, index) => (
          <motion.div
            key={banner.id}
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.1 }}
            whileTap={{ scale: 0.95 }}
            className="relative overflow-hidden rounded-2xl aspect-square cursor-pointer group"
          >
            {/* Gradient background */}
            <div
              className={`absolute inset-0 bg-gradient-to-br ${banner.gradient}`}
            />

            {/* Dark overlay */}
            <div className="absolute inset-0 bg-black/40" />

            {/* Glassmorphism */}
            <div className="absolute inset-0 glass opacity-20" />

            {/* Content */}
            <div className="relative h-full flex flex-col items-center justify-center p-4 text-center">
              <banner.icon className="w-6 h-6 mb-2 group-hover:scale-110 transition-transform" />
              <p className="text-xs font-black leading-tight mb-0.5">
                {banner.title}
              </p>
              <p className="text-[10px] text-white/70 leading-tight">
                {banner.subtitle}
              </p>
            </div>

            {/* Hover effect */}
            <motion.div
              className="absolute inset-0 bg-white/10 opacity-0 group-hover:opacity-100 transition-opacity"
              layoutId={`hover-${banner.id}`}
            />
          </motion.div>
        ))}
      </div>
    </section>
  );
}

// Hero Banner with Image
export function HeroPromoBanner() {
  return (
    <section className="px-4 py-6">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        whileTap={{ scale: 0.98 }}
        className="relative overflow-hidden rounded-3xl h-[280px] cursor-pointer group"
      >
        {/* Premium gradient background */}
        <div className="absolute inset-0 bg-gradient-to-br from-purple-600 via-pink-500 to-orange-500" />

        {/* Animated gradient overlay */}
        <motion.div
          className="absolute inset-0 bg-gradient-to-r from-primary/40 via-yellow-400/40 to-primary/40"
          animate={{
            backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"],
          }}
          transition={{
            duration: 5,
            repeat: Infinity,
            ease: "linear",
          }}
          style={{
            backgroundSize: "200% 200%",
          }}
        />

        {/* Dark overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent" />

        {/* Glassmorphism layer */}
        <div className="absolute inset-0 glass opacity-20" />

        {/* Decorative circles */}
        <motion.div
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.3, 0.5, 0.3],
          }}
          transition={{
            duration: 4,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute -right-20 -top-20 w-64 h-64 rounded-full bg-white/10 blur-3xl"
        />
        <motion.div
          animate={{
            scale: [1.2, 1, 1.2],
            opacity: [0.2, 0.4, 0.2],
          }}
          transition={{
            duration: 4,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute -left-20 -bottom-20 w-64 h-64 rounded-full bg-primary/20 blur-3xl"
        />

        {/* Content */}
        <div className="relative h-full flex flex-col justify-end p-8">
          {/* Badge */}
          <motion.div
            initial={{ scale: 0, rotate: -180 }}
            whileInView={{ scale: 1, rotate: 0 }}
            viewport={{ once: true }}
            transition={{ type: "spring", duration: 0.8 }}
            className="absolute top-6 right-6 w-16 h-16 rounded-full bg-primary flex items-center justify-center shadow-2xl shadow-primary/50"
          >
            <div className="text-center">
              <p className="text-2xl font-black leading-none">50</p>
              <p className="text-[10px] font-bold leading-none">%OFF</p>
            </div>
          </motion.div>

          {/* Title */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            <h2 className="text-4xl font-black mb-2 leading-tight">
              Мега распродажа
            </h2>
            <p className="text-xl font-bold text-primary mb-3 leading-tight">
              Летние скидки
            </p>
            <p className="text-sm text-white/80 mb-6 max-w-[280px] leading-snug">
              Скидки до 50% на все автозапчасти. Успейте купить по выгодной
              цене!
            </p>

            {/* CTA */}
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-primary text-primary-foreground font-bold shadow-lg shadow-primary/30 hover:shadow-primary/50 transition-all group/btn"
            >
              <span>Смотреть товары</span>
              <ArrowRight className="w-5 h-5 group-hover/btn:translate-x-1 transition-transform" />
            </motion.button>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}
