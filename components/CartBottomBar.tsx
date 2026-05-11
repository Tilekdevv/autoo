"use client";

import { motion } from "framer-motion";
import { ShoppingCart } from "lucide-react";
import { useApp } from "@/contexts/AppContext";
import { useRouter } from "next/navigation";

export default function CartBottomBar() {
  const { cartCount, cartTotal } = useApp();
  const router = useRouter();

  const handleCartClick = () => {
    router.push("/?screen=cart");
  };

  return (
    <motion.div
      initial={{ y: 100 }}
      animate={{ y: 0 }}
      transition={{ type: "spring", stiffness: 300, damping: 30 }}
      className="fixed bottom-0 left-0 right-0 z-50 px-4 pb-6 pt-4 pointer-events-none"
    >
      {/* Glass Background */}
      <div className="absolute inset-0 glass-strong backdrop-blur-xl border-t border-white/10 pointer-events-auto" />

      {/* Gradient Overlay for depth */}
      <div className="absolute inset-0 bg-gradient-to-t from-background via-background/95 to-transparent pointer-events-none" />

      {/* Cart Button */}
      <div className="relative pointer-events-auto">
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={handleCartClick}
          className="relative w-full rounded-2xl py-5 font-bold text-lg overflow-hidden shadow-2xl group"
        >
          {/* Animated Gradient Background */}
          <div className="absolute inset-0 bg-gradient-to-r from-primary via-yellow-400 to-primary bg-[length:200%_100%] animate-gradient" />

          {/* Hover Glow Effect */}
          <div className="absolute inset-0 bg-gradient-to-r from-primary via-yellow-400 to-primary opacity-0 group-hover:opacity-100 blur-xl transition-opacity duration-300" />

          {/* Button Content */}
          <div className="relative flex items-center justify-center gap-3 text-primary-foreground">
            <div className="relative">
              <ShoppingCart className="w-6 h-6" />
              {/* Cart Badge */}
              {cartCount > 0 && (
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  className="absolute -top-2 -right-2 w-5 h-5 bg-red-500 rounded-full flex items-center justify-center text-xs font-black text-white shadow-lg"
                >
                  {cartCount}
                </motion.div>
              )}
            </div>
            <span className="font-black">Корзина</span>
            {cartTotal > 0 && (
              <motion.span
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                className="font-black"
              >
                • {cartTotal.toLocaleString()} ₽
              </motion.span>
            )}
          </div>

          {/* Shine Effect */}
          <motion.div
            className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent"
            animate={{
              x: ["-100%", "100%"],
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              repeatDelay: 3,
              ease: "linear",
            }}
          />
        </motion.button>

        {/* Floating Particles Effect (optional) */}
        {cartCount > 0 && (
          <div className="absolute inset-0 pointer-events-none">
            {[...Array(3)].map((_, i) => (
              <motion.div
                key={i}
                className="absolute w-1 h-1 bg-primary rounded-full"
                style={{
                  left: `${30 + i * 20}%`,
                  bottom: "50%",
                }}
                animate={{
                  y: [-20, -40],
                  opacity: [1, 0],
                  scale: [1, 0.5],
                }}
                transition={{
                  duration: 1.5,
                  repeat: Infinity,
                  delay: i * 0.3,
                  ease: "easeOut",
                }}
              />
            ))}
          </div>
        )}
      </div>
    </motion.div>
  );
}
