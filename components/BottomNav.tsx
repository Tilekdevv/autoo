"use client";

import { motion } from "framer-motion";
import { Home, Search, ShoppingCart, Heart, User } from "lucide-react";
import { cn } from "@/lib/utils";
import { useApp } from "@/contexts/AppContext";

const navItems = [
  { id: "home", label: "Главная", icon: Home },
  { id: "search", label: "Поиск", icon: Search },
  { id: "cart", label: "Корзина", icon: ShoppingCart },
  { id: "favorites", label: "Избранное", icon: Heart },
  { id: "profile", label: "Профиль", icon: User },
];

export default function BottomNav() {
  const { activeScreen, setActiveScreen, cartCount, favorites } = useApp();

  return (
    <motion.nav
      initial={{ y: 100 }}
      animate={{ y: 0 }}
      className="fixed bottom-0 left-0 right-0 z-50 glass-strong border-t border-white/10 safe-area-bottom"
    >
      <div className="flex items-center justify-around px-2 py-2">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeScreen === item.id;

          // Dynamic badges
          let badge = 0;
          if (item.id === "cart") badge = cartCount;
          if (item.id === "favorites") badge = favorites.length;

          return (
            <motion.button
              key={item.id}
              whileTap={{ scale: 0.9 }}
              onClick={() => setActiveScreen(item.id)}
              className={cn(
                "flex flex-col items-center gap-1 px-4 py-2 rounded-xl transition-all relative touch-target",
                isActive && "bg-primary/10",
              )}
            >
              <div className="relative">
                <Icon
                  className={cn(
                    "w-5 h-5 transition-colors",
                    isActive ? "text-primary" : "text-muted-foreground",
                  )}
                />
                {badge > 0 && (
                  <motion.span
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    className="absolute -top-1 -right-1 min-w-[16px] h-4 px-1 bg-primary text-primary-foreground text-[10px] font-bold rounded-full flex items-center justify-center"
                  >
                    {badge > 99 ? "99+" : badge}
                  </motion.span>
                )}
              </div>
              <span
                className={cn(
                  "text-[10px] font-medium transition-colors",
                  isActive ? "text-primary" : "text-muted-foreground",
                )}
              >
                {item.label}
              </span>
            </motion.button>
          );
        })}
      </div>
    </motion.nav>
  );
}
