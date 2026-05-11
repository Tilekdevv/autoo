"use client";

import {
  motion,
  AnimatePresence,
  useMotionValue,
  useTransform,
  PanInfo,
} from "framer-motion";
import { useState, useEffect, useCallback } from "react";
import { ChevronRight, Zap, Shield, TrendingUp } from "lucide-react";

interface BannerSlide {
  id: number;
  title: string;
  subtitle: string;
  cta: string;
  image: string;
  icon: any;
  gradient: string;
}

const slides: BannerSlide[] = [
  {
    id: 1,
    title: "Премиум тормозные системы",
    subtitle: "Безопасность на высшем уровне",
    cta: "Смотреть каталог",
    image:
      "https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?w=800&q=90",
    icon: Shield,
    gradient: "from-blue-600/80 via-cyan-600/60 to-blue-800/80",
  },
  {
    id: 2,
    title: "Двигатели и запчасти",
    subtitle: "Оригинальное качество",
    cta: "Подобрать деталь",
    image:
      "https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?w=800&q=90",
    icon: Zap,
    gradient: "from-orange-600/80 via-red-600/60 to-orange-800/80",
  },
  {
    id: 3,
    title: "Luxury колесные диски",
    subtitle: "Стиль и производительность",
    cta: "Выбрать диски",
    image:
      "https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=800&q=90",
    icon: TrendingUp,
    gradient: "from-purple-600/80 via-pink-600/60 to-purple-800/80",
  },
];

export default function PremiumBannerSlider() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [direction, setDirection] = useState(0);
  const dragX = useMotionValue(0);

  // Auto-play functionality
  useEffect(() => {
    const timer = setInterval(() => {
      handleNext();
    }, 3000); // Change slide every 3 seconds

    return () => clearInterval(timer);
  }, [currentIndex]);

  const handleNext = useCallback(() => {
    setDirection(1);
    setCurrentIndex((prev) => (prev + 1) % slides.length);
  }, []);

  const handlePrev = useCallback(() => {
    setDirection(-1);
    setCurrentIndex((prev) => (prev - 1 + slides.length) % slides.length);
  }, []);

  const handleDragEnd = (_: any, info: PanInfo) => {
    const threshold = 50;
    if (info.offset.x > threshold) {
      handlePrev();
    } else if (info.offset.x < -threshold) {
      handleNext();
    }
  };

  const variants = {
    enter: (direction: number) => ({
      x: direction > 0 ? "100%" : "-100%",
      opacity: 0,
      scale: 0.95,
    }),
    center: {
      x: 0,
      opacity: 1,
      scale: 1,
    },
    exit: (direction: number) => ({
      x: direction > 0 ? "-100%" : "100%",
      opacity: 0,
      scale: 0.95,
    }),
  };

  return (
    <section className="relative px-4 pt-6 pb-4">
      <div className="relative h-[420px] rounded-3xl overflow-hidden">
        {/* Slider Container */}
        <AnimatePresence initial={false} custom={direction} mode="wait">
          <motion.div
            key={currentIndex}
            custom={direction}
            variants={variants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{
              x: { type: "spring", stiffness: 300, damping: 30 },
              opacity: { duration: 0.3 },
              scale: { duration: 0.3 },
            }}
            drag="x"
            dragConstraints={{ left: 0, right: 0 }}
            dragElastic={0.2}
            onDragEnd={handleDragEnd}
            className="absolute inset-0 cursor-grab active:cursor-grabbing"
          >
            <BannerSlide slide={slides[currentIndex]} />
          </motion.div>
        </AnimatePresence>

        {/* Pagination Dots */}
        <div className="absolute bottom-6 left-0 right-0 flex justify-center gap-2 z-30">
          {slides.map((_, index) => (
            <motion.button
              key={index}
              onClick={() => {
                setDirection(index > currentIndex ? 1 : -1);
                setCurrentIndex(index);
              }}
              className="relative touch-target"
              whileTap={{ scale: 0.9 }}
            >
              <div
                className={`h-1.5 rounded-full transition-all duration-300 ${
                  index === currentIndex
                    ? "w-8 bg-primary"
                    : "w-1.5 bg-white/40 hover:bg-white/60"
                }`}
              />
              {index === currentIndex && (
                <motion.div
                  layoutId="activeDot"
                  className="absolute inset-0 rounded-full bg-primary/30 blur-md"
                />
              )}
            </motion.button>
          ))}
        </div>
      </div>
    </section>
  );
}

function BannerSlide({ slide }: { slide: BannerSlide }) {
  const Icon = slide.icon;

  return (
    <div className="relative w-full h-full">
      {/* Background Image with Parallax Effect */}
      <motion.div
        initial={{ scale: 1.1 }}
        animate={{ scale: 1 }}
        transition={{ duration: 0.6 }}
        className="absolute inset-0"
      >
        {/* Image */}
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: `url(${slide.image})`,
          }}
        />

        {/* Dark Overlay with Gradient */}
        <div
          className={`absolute inset-0 bg-gradient-to-br ${slide.gradient}`}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent" />
        <div className="absolute inset-0 bg-black/30" />

        {/* Glassmorphism Layer */}
        <div className="absolute inset-0 backdrop-blur-[2px]" />

        {/* Noise Texture for Premium Feel */}
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 400 400' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' /%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)' /%3E%3C/svg%3E")`,
          }}
        />
      </motion.div>

      {/* Content */}
      <div className="relative h-full flex flex-col justify-end p-8 z-20">
        {/* Icon Badge */}
        <motion.div
          initial={{ scale: 0, rotate: -180 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ delay: 0.2, type: "spring", duration: 0.8 }}
          className="absolute top-8 right-8"
        >
          <div className="w-14 h-14 rounded-2xl glass-strong backdrop-blur-xl flex items-center justify-center shadow-2xl">
            <Icon className="w-7 h-7 text-primary" />
          </div>
        </motion.div>

        {/* Decorative Elements */}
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
          className="absolute -bottom-10 -right-10 w-64 h-64 bg-primary/20 rounded-full blur-3xl"
        />

        {/* Text Content */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.6 }}
          className="space-y-4"
        >
          {/* Subtitle */}
          <div className="inline-flex items-center gap-2 glass-strong rounded-full px-4 py-2 backdrop-blur-xl">
            <div className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
            <span className="text-xs font-bold text-primary uppercase tracking-wider">
              {slide.subtitle}
            </span>
          </div>

          {/* Title */}
          <h2 className="text-4xl font-black leading-tight max-w-[280px]">
            {slide.title}
          </h2>

          {/* CTA Button */}
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="inline-flex items-center gap-2 bg-primary text-primary-foreground font-bold px-6 py-3.5 rounded-xl shadow-lg shadow-primary/30 hover:shadow-primary/50 transition-all group"
          >
            <span>{slide.cta}</span>
            <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </motion.button>
        </motion.div>

        {/* Bottom Gradient Fade */}
        <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-black/60 to-transparent pointer-events-none" />
      </div>

      {/* Shine Effect on Hover */}
      <motion.div
        initial={{ x: "-100%" }}
        animate={{ x: "200%" }}
        transition={{
          duration: 2,
          repeat: Infinity,
          repeatDelay: 3,
          ease: "easeInOut",
        }}
        className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent skew-x-12 pointer-events-none"
      />
    </div>
  );
}

// Compact version for smaller spaces
export function CompactBannerSlider() {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % slides.length);
    }, 3000);

    return () => clearInterval(timer);
  }, []);

  return (
    <section className="relative px-4 py-4">
      <div className="relative h-[280px] rounded-2xl overflow-hidden">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentIndex}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.5 }}
            className="absolute inset-0"
          >
            <div
              className="absolute inset-0 bg-cover bg-center"
              style={{ backgroundImage: `url(${slides[currentIndex].image})` }}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent" />

            <div className="relative h-full flex flex-col justify-end p-6">
              <h3 className="text-2xl font-black mb-2">
                {slides[currentIndex].title}
              </h3>
              <p className="text-sm text-white/80 mb-4">
                {slides[currentIndex].subtitle}
              </p>
              <button className="inline-flex items-center gap-2 bg-primary text-primary-foreground font-bold px-5 py-2.5 rounded-xl text-sm w-fit">
                {slides[currentIndex].cta}
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Dots */}
        <div className="absolute bottom-4 left-4 flex gap-1.5 z-30">
          {slides.map((_, index) => (
            <div
              key={index}
              className={`h-1 rounded-full transition-all ${
                index === currentIndex ? "w-6 bg-primary" : "w-1 bg-white/40"
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
