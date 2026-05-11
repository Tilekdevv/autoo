"use client";

import { motion, AnimatePresence } from "framer-motion";
import { ShoppingCart } from "lucide-react";
import { useApp } from "@/contexts/AppContext";
import { useState } from "react";
import CartDrawer from "./CartDrawer";

export default function FloatingCartButton() {
  const { cartCount, cartTotal } = useApp();
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);

  const handleCartClick = () => {
    setIsDrawerOpen(true);
  };

  return (
    <motion.div
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{
        type: "spring",
        stiffness: 400,
        damping: 25,
        delay: 0.2,
      }}
      className="fixed bottom-8 right-6 z-50"
    >
      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={handleCartClick}
        className="relative group"
      >
        {/* Outer Glow Ring */}
        <motion.div
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.5, 0.8, 0.5],
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute inset-0 rounded-full bg-gradient-to-r from-primary via-yellow-400 to-primary blur-xl opacity-50"
        />

        {/* Main Button */}
        <div className="relative w-16 h-16 rounded-full overflow-hidden shadow-2xl">
          {/* Glass Background */}
          <div className="absolute inset-0 glass-strong backdrop-blur-xl border-2 border-white/20" />

          {/* Gradient Overlay */}
          <div className="absolute inset-0 bg-gradient-to-br from-primary/20 via-yellow-400/20 to-primary/20" />

          {/* Animated Gradient Border */}
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
            className="absolute inset-0 bg-gradient-to-r from-primary via-yellow-400 to-primary opacity-0 group-hover:opacity-100 transition-opacity"
            style={{
              mask: "linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)",
              maskComposite: "exclude",
              padding: "2px",
            }}
          />

          {/* Icon Container */}
          <div className="relative w-full h-full flex items-center justify-center">
            <motion.div
              animate={
                cartCount > 0
                  ? {
                      rotate: [0, -10, 10, -10, 0],
                    }
                  : {}
              }
              transition={{
                duration: 0.5,
                repeat: cartCount > 0 ? Infinity : 0,
                repeatDelay: 3,
              }}
            >
              <ShoppingCart className="w-7 h-7 text-foreground" />
            </motion.div>

            {/* Cart Badge */}
            <AnimatePresence>
              {cartCount > 0 && (
                <motion.div
                  initial={{ scale: 0, rotate: -180 }}
                  animate={{ scale: 1, rotate: 0 }}
                  exit={{ scale: 0, rotate: 180 }}
                  transition={{ type: "spring", stiffness: 500, damping: 25 }}
                  className="absolute -top-1 -right-1"
                >
                  <div className="relative">
                    {/* Badge Glow */}
                    <div className="absolute inset-0 bg-red-500 rounded-full blur-md opacity-75" />

                    {/* Badge */}
                    <div className="relative min-w-[22px] h-[22px] px-1.5 bg-gradient-to-br from-red-500 to-red-600 rounded-full flex items-center justify-center shadow-lg border-2 border-white/30">
                      <motion.span
                        key={cartCount}
                        initial={{ scale: 1.5, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        className="text-[11px] font-black text-white"
                      >
                        {cartCount > 99 ? "99+" : cartCount}
                      </motion.span>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Shine Effect */}
          <motion.div
            animate={{
              x: ["-200%", "200%"],
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              repeatDelay: 4,
              ease: "easeInOut",
            }}
            className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent skew-x-12"
          />
        </div>

        {/* Ripple Effect on Tap */}
        <motion.div
          initial={{ scale: 1, opacity: 0 }}
          whileTap={{ scale: 2, opacity: [0, 0.3, 0] }}
          transition={{ duration: 0.4 }}
          className="absolute inset-0 rounded-full bg-primary"
        />
      </motion.button>

      {/* Price Tooltip */}
      <AnimatePresence>
        {cartTotal > 0 && (
          <motion.div
            initial={{ opacity: 0, x: 10, scale: 0.8 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            exit={{ opacity: 0, x: 10, scale: 0.8 }}
            transition={{ type: "spring", stiffness: 400, damping: 25 }}
            className="absolute top-1/2 -translate-y-1/2 right-20 whitespace-nowrap"
          >
            <div className="relative">
              {/* Tooltip Glow */}
              <div className="absolute inset-0 bg-primary/30 rounded-xl blur-lg" />

              {/* Tooltip */}
              <div className="relative glass-strong backdrop-blur-xl border border-white/20 rounded-xl px-4 py-2 shadow-xl">
                <motion.span
                  key={cartTotal}
                  initial={{ scale: 1.2 }}
                  animate={{ scale: 1 }}
                  className="text-sm font-black bg-gradient-to-r from-primary via-yellow-400 to-primary bg-clip-text text-transparent"
                >
                  {cartTotal.toLocaleString()} ₽
                </motion.span>
              </div>

              {/* Arrow */}
              <div className="absolute top-1/2 -translate-y-1/2 -right-1 w-2 h-2 rotate-45 glass-strong border-r border-t border-white/20" />
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating Particles */}
      <AnimatePresence>
        {cartCount > 0 && (
          <>
            {[...Array(5)].map((_, i) => (
              <motion.div
                key={i}
                initial={{ scale: 0, opacity: 0 }}
                animate={{
                  scale: [0, 1, 0],
                  opacity: [0, 1, 0],
                  x: [0, (Math.random() - 0.5) * 60],
                  y: [0, -40 - Math.random() * 20],
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  delay: i * 0.4,
                  ease: "easeOut",
                }}
                className="absolute top-1/2 left-1/2 w-1.5 h-1.5 rounded-full bg-gradient-to-r from-primary to-yellow-400"
                style={{
                  boxShadow: "0 0 10px currentColor",
                }}
              />
            ))}
          </>
        )}
      </AnimatePresence>

      {/* Cart Drawer */}
      <CartDrawer
        isOpen={isDrawerOpen}
        onClose={() => setIsDrawerOpen(false)}
      />
    </motion.div>
  );
}
