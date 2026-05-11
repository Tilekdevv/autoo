"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { Search, SlidersHorizontal, Menu, X } from "lucide-react";
import { useState, useEffect } from "react";
import { cn } from "@/lib/utils";
import ThemeToggle from "./ThemeToggle";

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { scrollY } = useScroll();

  const headerBackground = useTransform(
    scrollY,
    [0, 100],
    ["rgba(10, 10, 10, 0.4)", "rgba(10, 10, 10, 0.95)"],
  );

  const headerBlur = useTransform(
    scrollY,
    [0, 100],
    ["blur(12px)", "blur(24px)"],
  );

  useEffect(() => {
    if (isMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isMenuOpen]);

  return (
    <>
      {/* Premium Mobile Header */}
      <motion.header
        style={{
          backgroundColor: headerBackground,
          backdropFilter: headerBlur,
          WebkitBackdropFilter: headerBlur,
        }}
        className="fixed top-0 left-0 right-0 z-50 border-b border-border/50 bg-background/80 dark:bg-background/80"
      >
        <div className="px-4 py-4">
          <div className="flex items-center justify-between">
            {/* Premium Automotive Logo */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, ease: "easeOut" }}
              className="flex items-center gap-3"
            >
              <div className="relative">
                {/* Animated glow effect */}
                <motion.div
                  animate={{
                    opacity: [0.3, 0.6, 0.3],
                    scale: [1, 1.1, 1],
                  }}
                  transition={{
                    duration: 3,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                  className="absolute inset-0 bg-gradient-to-br from-primary via-yellow-400 to-primary rounded-2xl blur-xl"
                />

                {/* Logo container with premium gradient border */}
                <div className="relative w-11 h-11 rounded-2xl bg-gradient-to-br from-primary via-yellow-400 to-primary p-[2px]">
                  <div className="w-full h-full rounded-2xl bg-background flex items-center justify-center">
                    {/* Modern automotive logo icon */}
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      className="w-6 h-6"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      {/* Shield shape */}
                      <motion.path
                        initial={{ pathLength: 0, opacity: 0 }}
                        animate={{ pathLength: 1, opacity: 1 }}
                        transition={{ duration: 1.5, ease: "easeInOut" }}
                        d="M12 2L3 7V13C3 17.5 6.5 21.5 12 23C17.5 21.5 21 17.5 21 13V7L12 2Z"
                        stroke="url(#logoGradient)"
                        strokeWidth="1.5"
                        fill="none"
                      />
                      {/* Center gear/wheel element */}
                      <motion.circle
                        initial={{ scale: 0, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        transition={{ delay: 0.5, duration: 0.5 }}
                        cx="12"
                        cy="12"
                        r="3"
                        fill="url(#logoGradient)"
                      />
                      {/* Speed lines */}
                      <motion.path
                        initial={{ pathLength: 0, opacity: 0 }}
                        animate={{ pathLength: 1, opacity: 1 }}
                        transition={{ delay: 0.8, duration: 0.5 }}
                        d="M8 12H6M18 12H16"
                        stroke="url(#logoGradient)"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                      />
                      <defs>
                        <linearGradient
                          id="logoGradient"
                          x1="0%"
                          y1="0%"
                          x2="100%"
                          y2="100%"
                        >
                          <stop offset="0%" stopColor="#f5c211" />
                          <stop offset="50%" stopColor="#ffd700" />
                          <stop offset="100%" stopColor="#f5c211" />
                        </linearGradient>
                      </defs>
                    </svg>
                  </div>
                </div>
              </div>

              {/* Brand text */}
              <div className="flex flex-col">
                <span className="text-sm font-black tracking-tight leading-none bg-gradient-to-r from-foreground via-foreground to-foreground/80 bg-clip-text text-transparent">
                  AutoParts
                </span>
                <span className="text-[9px] text-primary font-extrabold tracking-[0.15em] leading-none mt-0.5">
                  PREMIUM
                </span>
              </div>
            </motion.div>

            {/* Touch-friendly action buttons */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, ease: "easeOut" }}
              className="flex items-center gap-2"
            >
              {/* Theme Toggle */}
              <ThemeToggle />

              {/* Search Button */}
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="relative w-11 h-11 rounded-2xl glass flex items-center justify-center hover:glass-strong transition-all touch-target group"
              >
                <Search className="w-5 h-5 transition-transform group-hover:scale-110" />
                <motion.div
                  className="absolute inset-0 rounded-2xl bg-primary/10 opacity-0 group-hover:opacity-100 transition-opacity"
                  layoutId="buttonHover"
                />
              </motion.button>

              {/* Filter Button */}
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="relative w-11 h-11 rounded-2xl glass flex items-center justify-center hover:glass-strong transition-all touch-target group"
              >
                <SlidersHorizontal className="w-5 h-5 transition-transform group-hover:scale-110" />
                <motion.div
                  className="absolute inset-0 rounded-2xl bg-primary/10 opacity-0 group-hover:opacity-100 transition-opacity"
                  layoutId="buttonHover"
                />
              </motion.button>

              {/* Menu Button */}
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="relative w-11 h-11 rounded-2xl glass flex items-center justify-center hover:glass-strong transition-all touch-target group"
              >
                <motion.div
                  animate={{ rotate: isMenuOpen ? 180 : 0 }}
                  transition={{ duration: 0.4, ease: "easeInOut" }}
                >
                  {isMenuOpen ? (
                    <X className="w-5 h-5" />
                  ) : (
                    <Menu className="w-5 h-5" />
                  )}
                </motion.div>
                <motion.div
                  className="absolute inset-0 rounded-2xl bg-primary/10 opacity-0 group-hover:opacity-100 transition-opacity"
                  layoutId="buttonHover"
                />
              </motion.button>
            </motion.div>
          </div>
        </div>
      </motion.header>

      {/* Premium Mobile Menu Overlay */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: isMenuOpen ? 1 : 0 }}
        transition={{ duration: 0.3 }}
        className={cn(
          "fixed inset-0 bg-black/90 dark:bg-black/90 backdrop-blur-2xl z-40",
          isMenuOpen ? "pointer-events-auto" : "pointer-events-none",
        )}
        onClick={() => setIsMenuOpen(false)}
      >
        <motion.div
          initial={{ x: "100%" }}
          animate={{ x: isMenuOpen ? 0 : "100%" }}
          transition={{ type: "spring", damping: 30, stiffness: 300 }}
          className="absolute right-0 top-0 bottom-0 w-[85%] max-w-[320px] glass-strong border-l border-border bg-background/95"
          onClick={(e) => e.stopPropagation()}
        >
          <div className="flex flex-col h-full p-6 pt-24">
            {/* Menu Items */}
            <nav className="flex-1 space-y-2">
              {[
                { label: "Главная", href: "/", icon: "🏠" },
                { label: "Каталог", href: "/catalog", icon: "📦" },
                { label: "Бренды", href: "/brands", icon: "⭐" },
                { label: "Акции", href: "/deals", icon: "🔥" },
                { label: "О нас", href: "/about", icon: "ℹ️" },
                { label: "Контакты", href: "/contacts", icon: "📞" },
              ].map((item, index) => (
                <motion.a
                  key={item.href}
                  href={item.href}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{
                    opacity: isMenuOpen ? 1 : 0,
                    x: isMenuOpen ? 0 : 20,
                  }}
                  transition={{ delay: index * 0.05 + 0.1 }}
                  whileTap={{ scale: 0.98 }}
                  className="flex items-center gap-3 px-5 py-4 rounded-2xl hover:glass transition-all font-semibold group"
                >
                  <span className="text-xl">{item.icon}</span>
                  <span className="group-hover:translate-x-1 transition-transform">
                    {item.label}
                  </span>
                </motion.a>
              ))}
            </nav>

            {/* Menu Footer */}
            <div className="space-y-3 pt-6 border-t border-border">
              <motion.button
                initial={{ opacity: 0, y: 20 }}
                animate={{
                  opacity: isMenuOpen ? 1 : 0,
                  y: isMenuOpen ? 0 : 20,
                }}
                transition={{ delay: 0.4 }}
                whileTap={{ scale: 0.98 }}
                className="w-full bg-gradient-to-r from-primary via-yellow-400 to-primary text-primary-foreground font-bold py-4 px-6 rounded-2xl shadow-lg shadow-primary/30 hover:shadow-primary/50 transition-all"
              >
                Войти
              </motion.button>
              <motion.button
                initial={{ opacity: 0, y: 20 }}
                animate={{
                  opacity: isMenuOpen ? 1 : 0,
                  y: isMenuOpen ? 0 : 20,
                }}
                transition={{ delay: 0.45 }}
                whileTap={{ scale: 0.98 }}
                className="w-full glass font-semibold py-4 px-6 rounded-2xl hover:glass-strong transition-all"
              >
                Регистрация
              </motion.button>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </>
  );
}
