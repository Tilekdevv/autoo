"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import {
  Search,
  SlidersHorizontal,
  ShoppingCart,
  Menu,
  X,
  User,
  Heart,
  Settings,
  LogOut,
} from "lucide-react";
import { useState, useEffect } from "react";
import { cn } from "@/lib/utils";

export default function HeaderPremium() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [cartCount] = useState(3);
  const [favoriteCount] = useState(7);
  const { scrollY } = useScroll();

  const headerOpacity = useTransform(scrollY, [0, 50], [0.8, 1]);
  const headerPadding = useTransform(scrollY, [0, 50], [16, 12]);

  useEffect(() => {
    if (isMenuOpen || isSearchOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isMenuOpen, isSearchOpen]);

  return (
    <>
      {/* Header */}
      <motion.header
        style={{ opacity: headerOpacity }}
        className="fixed top-0 left-0 right-0 z-50 glass-strong backdrop-blur-xl border-b border-white/10"
      >
        <motion.div
          style={{ paddingTop: headerPadding, paddingBottom: headerPadding }}
          className="px-4"
        >
          <div className="flex items-center justify-between">
            {/* Premium Logo */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              whileTap={{ scale: 0.95 }}
              className="flex items-center gap-3 cursor-pointer"
            >
              {/* Animated Logo */}
              <div className="relative">
                {/* Rotating ring */}
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{
                    duration: 20,
                    repeat: Infinity,
                    ease: "linear",
                  }}
                  className="absolute inset-0 rounded-full"
                  style={{
                    background:
                      "conic-gradient(from 0deg, transparent, rgba(245, 194, 17, 0.3), transparent)",
                  }}
                />

                {/* Logo container */}
                <div className="relative w-11 h-11 rounded-full bg-gradient-to-br from-primary via-yellow-400 to-primary p-[2px]">
                  <div className="w-full h-full rounded-full bg-[#0a0a0a] flex items-center justify-center">
                    {/* Logo icon */}
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      className="w-6 h-6"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <motion.path
                        initial={{ pathLength: 0 }}
                        animate={{ pathLength: 1 }}
                        transition={{ duration: 2, ease: "easeInOut" }}
                        d="M12 2L3 7V13C3 17.5 6.5 21.5 12 23C17.5 21.5 21 17.5 21 13V7L12 2Z"
                        stroke="url(#logoGradient)"
                        strokeWidth="1.5"
                        fill="none"
                      />
                      <motion.circle
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{ delay: 0.5, duration: 0.5 }}
                        cx="12"
                        cy="12"
                        r="3"
                        fill="url(#logoGradient)"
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
                <span className="text-base font-black tracking-tighter leading-none bg-gradient-to-r from-white to-white/80 bg-clip-text text-transparent">
                  AutoParts
                </span>
                <span className="text-[9px] text-primary font-extrabold tracking-widest leading-none mt-0.5">
                  PREMIUM
                </span>
              </div>
            </motion.div>

            {/* Action Buttons */}
            <div className="flex items-center gap-1.5">
              {/* Search Button */}
              <motion.button
                whileTap={{ scale: 0.9 }}
                onClick={() => setIsSearchOpen(true)}
                className="w-10 h-10 rounded-xl glass flex items-center justify-center hover:glass-strong hover:border-primary/30 border border-transparent transition-all touch-target group"
              >
                <Search className="w-5 h-5 group-hover:text-primary transition-colors" />
              </motion.button>

              {/* Filter Button */}
              <motion.button
                whileTap={{ scale: 0.9 }}
                className="w-10 h-10 rounded-xl glass flex items-center justify-center hover:glass-strong hover:border-primary/30 border border-transparent transition-all touch-target group"
              >
                <SlidersHorizontal className="w-5 h-5 group-hover:text-primary transition-colors" />
              </motion.button>

              {/* Cart Button */}
              <motion.button
                whileTap={{ scale: 0.9 }}
                className="relative w-10 h-10 rounded-xl glass flex items-center justify-center hover:glass-strong hover:border-primary/30 border border-transparent transition-all touch-target group"
              >
                <ShoppingCart className="w-5 h-5 group-hover:text-primary transition-colors" />
                {cartCount > 0 && (
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    className="absolute -top-1 -right-1 min-w-[20px] h-5 bg-gradient-to-r from-primary to-yellow-400 text-primary-foreground text-[10px] font-bold rounded-full flex items-center justify-center px-1.5 shadow-lg shadow-primary/50"
                  >
                    {cartCount}
                  </motion.div>
                )}
              </motion.button>

              {/* Menu Button */}
              <motion.button
                whileTap={{ scale: 0.9 }}
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className={cn(
                  "w-10 h-10 rounded-xl glass flex items-center justify-center transition-all touch-target",
                  isMenuOpen
                    ? "bg-primary text-primary-foreground"
                    : "hover:glass-strong",
                )}
              >
                <motion.div
                  animate={{ rotate: isMenuOpen ? 180 : 0 }}
                  transition={{ duration: 0.3 }}
                >
                  {isMenuOpen ? (
                    <X className="w-5 h-5" />
                  ) : (
                    <Menu className="w-5 h-5" />
                  )}
                </motion.div>
              </motion.button>
            </div>
          </div>
        </motion.div>
      </motion.header>

      {/* Search Overlay */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: isSearchOpen ? 1 : 0 }}
        transition={{ duration: 0.2 }}
        className={cn(
          "fixed inset-0 bg-black/95 backdrop-blur-2xl z-50",
          isSearchOpen ? "pointer-events-auto" : "pointer-events-none",
        )}
      >
        <div className="h-full flex flex-col p-6">
          {/* Search Header */}
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-2xl font-bold">Поиск</h2>
            <motion.button
              whileTap={{ scale: 0.9 }}
              onClick={() => setIsSearchOpen(false)}
              className="w-10 h-10 rounded-xl glass flex items-center justify-center"
            >
              <X className="w-5 h-5" />
            </motion.button>
          </div>

          {/* Search Input */}
          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{
              y: isSearchOpen ? 0 : 20,
              opacity: isSearchOpen ? 1 : 0,
            }}
            transition={{ delay: 0.1 }}
            className="glass-strong rounded-2xl p-2 mb-6"
          >
            <div className="flex items-center gap-3 px-4 py-4">
              <Search className="w-6 h-6 text-primary" />
              <input
                type="text"
                placeholder="Артикул, название или VIN..."
                autoFocus
                className="bg-transparent border-none outline-none w-full text-base placeholder:text-muted-foreground"
              />
            </div>
          </motion.div>

          {/* Popular searches */}
          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{
              y: isSearchOpen ? 0 : 20,
              opacity: isSearchOpen ? 1 : 0,
            }}
            transition={{ delay: 0.2 }}
          >
            <p className="text-sm text-muted-foreground mb-3">
              Популярные запросы
            </p>
            <div className="flex flex-wrap gap-2">
              {[
                "Тормозные колодки",
                "Масляный фильтр",
                "Свечи зажигания",
                "Амортизаторы",
              ].map((term) => (
                <button
                  key={term}
                  className="glass rounded-full px-4 py-2 text-sm hover:glass-strong transition-all"
                >
                  {term}
                </button>
              ))}
            </div>
          </motion.div>
        </div>
      </motion.div>

      {/* Premium Menu Overlay */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: isMenuOpen ? 1 : 0 }}
        transition={{ duration: 0.3 }}
        className={cn(
          "fixed inset-0 bg-black/90 backdrop-blur-2xl z-40",
          isMenuOpen ? "pointer-events-auto" : "pointer-events-none",
        )}
        onClick={() => setIsMenuOpen(false)}
      >
        <motion.div
          initial={{ x: "100%" }}
          animate={{ x: isMenuOpen ? 0 : "100%" }}
          transition={{ type: "spring", damping: 25, stiffness: 200 }}
          className="absolute right-0 top-0 bottom-0 w-[300px] glass-strong border-l border-white/10"
          onClick={(e) => e.stopPropagation()}
        >
          <div className="flex flex-col h-full">
            {/* Menu Header */}
            <div className="p-6 border-b border-white/10">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-primary to-yellow-400 flex items-center justify-center">
                  <User className="w-6 h-6 text-primary-foreground" />
                </div>
                <div>
                  <p className="font-bold">Гость</p>
                  <p className="text-xs text-muted-foreground">
                    Войдите в аккаунт
                  </p>
                </div>
              </div>
            </div>

            {/* Menu Items */}
            <nav className="flex-1 p-6 space-y-1 overflow-y-auto">
              {[
                {
                  icon: Heart,
                  label: "Избранное",
                  badge: favoriteCount,
                  href: "/favorites",
                },
                {
                  icon: ShoppingCart,
                  label: "Корзина",
                  badge: cartCount,
                  href: "/cart",
                },
                { icon: Settings, label: "Настройки", href: "/settings" },
              ].map((item, index) => {
                const Icon = item.icon;
                return (
                  <motion.a
                    key={item.href}
                    href={item.href}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{
                      opacity: isMenuOpen ? 1 : 0,
                      x: isMenuOpen ? 0 : 20,
                    }}
                    transition={{ delay: index * 0.05 }}
                    whileTap={{ scale: 0.98 }}
                    className="flex items-center justify-between px-4 py-3 rounded-xl hover:glass transition-all group"
                  >
                    <div className="flex items-center gap-3">
                      <Icon className="w-5 h-5 text-muted-foreground group-hover:text-primary transition-colors" />
                      <span className="font-semibold">{item.label}</span>
                    </div>
                    {item.badge && (
                      <span className="w-6 h-6 bg-primary/20 text-primary text-xs font-bold rounded-full flex items-center justify-center">
                        {item.badge}
                      </span>
                    )}
                  </motion.a>
                );
              })}

              <div className="h-px bg-white/10 my-4" />

              {[
                { label: "Главная", href: "/" },
                { label: "Каталог", href: "/catalog" },
                { label: "Бренды", href: "/brands" },
                { label: "О нас", href: "/about" },
                { label: "Контакты", href: "/contacts" },
              ].map((item, index) => (
                <motion.a
                  key={item.href}
                  href={item.href}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{
                    opacity: isMenuOpen ? 1 : 0,
                    x: isMenuOpen ? 0 : 20,
                  }}
                  transition={{ delay: 0.15 + index * 0.05 }}
                  whileTap={{ scale: 0.98 }}
                  className="block px-4 py-3 rounded-xl hover:glass transition-all font-semibold"
                >
                  {item.label}
                </motion.a>
              ))}
            </nav>

            {/* Menu Footer */}
            <div className="p-6 space-y-3 border-t border-white/10">
              <motion.button
                whileTap={{ scale: 0.98 }}
                className="w-full bg-gradient-to-r from-primary to-yellow-400 text-primary-foreground font-bold py-4 px-4 rounded-xl shadow-lg shadow-primary/30 flex items-center justify-center gap-2"
              >
                <User className="w-5 h-5" />
                <span>Войти</span>
              </motion.button>
              <motion.button
                whileTap={{ scale: 0.98 }}
                className="w-full glass font-semibold py-4 px-4 rounded-xl flex items-center justify-center gap-2"
              >
                <span>Регистрация</span>
              </motion.button>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </>
  );
}
