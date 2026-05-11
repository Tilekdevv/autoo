"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { Search, SlidersHorizontal, ShoppingCart, Menu, X } from "lucide-react";
import { useState, useEffect } from "react";
import { cn } from "@/lib/utils";

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [cartCount, setCartCount] = useState(3);
  const { scrollY } = useScroll();

  const headerBackground = useTransform(
    scrollY,
    [0, 100],
    ["rgba(10, 10, 10, 0.5)", "rgba(10, 10, 10, 0.95)"],
  );

  const headerBlur = useTransform(
    scrollY,
    [0, 100],
    ["blur(10px)", "blur(20px)"],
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
      {/* Header */}
      <motion.header
        style={{
          backgroundColor: headerBackground,
          backdropFilter: headerBlur,
          WebkitBackdropFilter: headerBlur,
        }}
        className="fixed top-0 left-0 right-0 z-50 border-b border-white/5"
      >
        <div className="px-4 py-3">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="flex items-center gap-2"
            >
              <div className="relative">
                {/* Logo background glow */}
                <motion.div
                  animate={{
                    opacity: [0.5, 0.8, 0.5],
                  }}
                  transition={{
                    duration: 3,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                  className="absolute inset-0 bg-primary/20 rounded-xl blur-lg"
                />

                {/* Logo */}
                <div className="relative w-10 h-10 rounded-xl bg-gradient-to-br from-primary via-yellow-400 to-primary flex items-center justify-center shadow-lg shadow-primary/30">
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    className="w-6 h-6"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M12 2L4 6V12C4 16.5 7 20.5 12 22C17 20.5 20 16.5 20 12V6L12 2Z"
                      fill="currentColor"
                      className="text-primary-foreground"
                    />
                    <path
                      d="M12 8V16M8 12H16"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      className="text-primary-foreground/80"
                    />
                  </svg>
                </div>
              </div>

              <div className="flex flex-col">
                <span className="text-sm font-black tracking-tight leading-none">
                  AutoParts
                </span>
                <span className="text-[10px] text-primary font-bold leading-none">
                  PREMIUM
                </span>
              </div>
            </motion.div>

            {/* Actions */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              className="flex items-center gap-2"
            >
              {/* Search Button */}
              <motion.button
                whileTap={{ scale: 0.9 }}
                className="w-10 h-10 rounded-xl glass flex items-center justify-center hover:glass-strong transition-all touch-target"
              >
                <Search className="w-5 h-5" />
              </motion.button>

              {/* Filter Button */}
              <motion.button
                whileTap={{ scale: 0.9 }}
                className="w-10 h-10 rounded-xl glass flex items-center justify-center hover:glass-strong transition-all touch-target"
              >
                <SlidersHorizontal className="w-5 h-5" />
              </motion.button>

              {/* Cart Button */}
              <motion.button
                whileTap={{ scale: 0.9 }}
                className="relative w-10 h-10 rounded-xl glass flex items-center justify-center hover:glass-strong transition-all touch-target"
              >
                <ShoppingCart className="w-5 h-5" />
                {cartCount > 0 && (
                  <motion.span
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    className="absolute -top-1 -right-1 w-5 h-5 bg-primary text-primary-foreground text-[10px] font-bold rounded-full flex items-center justify-center shadow-lg"
                  >
                    {cartCount}
                  </motion.span>
                )}
              </motion.button>

              {/* Menu Button */}
              <motion.button
                whileTap={{ scale: 0.9 }}
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="w-10 h-10 rounded-xl glass flex items-center justify-center hover:glass-strong transition-all touch-target"
              >
                <motion.div
                  animate={{ rotate: isMenuOpen ? 90 : 0 }}
                  transition={{ duration: 0.3 }}
                >
                  {isMenuOpen ? (
                    <X className="w-5 h-5" />
                  ) : (
                    <Menu className="w-5 h-5" />
                  )}
                </motion.div>
              </motion.button>
            </motion.div>
          </div>
        </div>
      </motion.header>

      {/* Mobile Menu Overlay */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: isMenuOpen ? 1 : 0 }}
        transition={{ duration: 0.3 }}
        className={cn(
          "fixed inset-0 bg-black/80 backdrop-blur-xl z-40",
          isMenuOpen ? "pointer-events-auto" : "pointer-events-none",
        )}
        onClick={() => setIsMenuOpen(false)}
      >
        <motion.div
          initial={{ x: "100%" }}
          animate={{ x: isMenuOpen ? 0 : "100%" }}
          transition={{ type: "spring", damping: 30, stiffness: 300 }}
          className="absolute right-0 top-0 bottom-0 w-[280px] glass-strong border-l border-white/10"
          onClick={(e) => e.stopPropagation()}
        >
          <div className="flex flex-col h-full p-6 pt-20">
            {/* Menu Items */}
            <nav className="flex-1 space-y-2">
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
                  transition={{ delay: index * 0.05 }}
                  whileTap={{ scale: 0.98 }}
                  className="block px-4 py-3 rounded-xl hover:glass transition-all font-semibold"
                >
                  {item.label}
                </motion.a>
              ))}
            </nav>

            {/* Menu Footer */}
            <div className="space-y-3 pt-6 border-t border-white/10">
              <motion.button
                whileTap={{ scale: 0.98 }}
                className="w-full bg-primary text-primary-foreground font-bold py-3 px-4 rounded-xl shadow-lg shadow-primary/30"
              >
                Войти
              </motion.button>
              <motion.button
                whileTap={{ scale: 0.98 }}
                className="w-full glass font-semibold py-3 px-4 rounded-xl"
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
