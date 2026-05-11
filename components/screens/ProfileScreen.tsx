"use client";

import { motion } from "framer-motion";
import {
  User,
  Package,
  Settings,
  Moon,
  Sun,
  Bell,
  CreditCard,
  MapPin,
  HelpCircle,
  LogOut,
  ChevronRight,
} from "lucide-react";
import { useTheme } from "next-themes";
import { useState, useEffect } from "react";

const menuItems = [
  {
    id: "orders",
    label: "Мои заказы",
    icon: Package,
    badge: "3",
    color: "text-blue-500",
  },
  {
    id: "addresses",
    label: "Адреса доставки",
    icon: MapPin,
    color: "text-green-500",
  },
  {
    id: "payment",
    label: "Способы оплаты",
    icon: CreditCard,
    color: "text-purple-500",
  },
  {
    id: "notifications",
    label: "Уведомления",
    icon: Bell,
    color: "text-orange-500",
  },
  {
    id: "settings",
    label: "Настройки",
    icon: Settings,
    color: "text-gray-500",
  },
  {
    id: "help",
    label: "Помощь",
    icon: HelpCircle,
    color: "text-cyan-500",
  },
];

export default function ProfileScreen() {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const toggleTheme = () => {
    setTheme(theme === "dark" ? "light" : "dark");
  };

  if (!mounted) {
    return null;
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="min-h-screen bg-background"
    >
      {/* Header */}
      <div className="glass-strong border-b border-white/10 px-4 py-6">
        <div className="flex items-center gap-4">
          <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-primary to-primary/50 flex items-center justify-center">
            <User className="w-10 h-10 text-primary-foreground" />
          </div>
          <div className="flex-1">
            <h1 className="text-xl font-bold mb-1">Иван Петров</h1>
            <p className="text-sm text-muted-foreground">
              ivan.petrov@example.com
            </p>
            <div className="flex items-center gap-2 mt-2">
              <div className="px-3 py-1 bg-primary/10 text-primary rounded-full text-xs font-medium">
                Premium
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="px-4 py-6 space-y-6">
        {/* Theme Toggle */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="glass rounded-2xl p-4"
        >
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
                {theme === "dark" ? (
                  <Moon className="w-5 h-5 text-primary" />
                ) : (
                  <Sun className="w-5 h-5 text-primary" />
                )}
              </div>
              <div>
                <h3 className="font-semibold text-sm">Тема оформления</h3>
                <p className="text-xs text-muted-foreground">
                  {theme === "dark" ? "Тёмная тема" : "Светлая тема"}
                </p>
              </div>
            </div>
            <motion.button
              whileTap={{ scale: 0.95 }}
              onClick={toggleTheme}
              className={`relative w-14 h-8 rounded-full transition-colors ${
                theme === "dark" ? "bg-primary" : "bg-gray-300"
              }`}
            >
              <motion.div
                layout
                className="absolute top-1 w-6 h-6 bg-white rounded-full shadow-lg"
                animate={{
                  x: theme === "dark" ? 26 : 2,
                }}
                transition={{ type: "spring", stiffness: 500, damping: 30 }}
              />
            </motion.button>
          </div>
        </motion.div>

        {/* Menu Items */}
        <div className="space-y-2">
          {menuItems.map((item, index) => {
            const Icon = item.icon;
            return (
              <motion.button
                key={item.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.05 }}
                whileTap={{ scale: 0.98 }}
                className="w-full glass rounded-2xl p-4 flex items-center gap-4 hover:bg-white/5 transition-colors"
              >
                <div
                  className={`w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center ${item.color}`}
                >
                  <Icon className="w-5 h-5" />
                </div>
                <div className="flex-1 text-left">
                  <h3 className="font-semibold text-sm">{item.label}</h3>
                </div>
                {item.badge && (
                  <div className="px-2 py-1 bg-primary text-primary-foreground rounded-full text-xs font-bold">
                    {item.badge}
                  </div>
                )}
                <ChevronRight className="w-5 h-5 text-muted-foreground" />
              </motion.button>
            );
          })}
        </div>

        {/* Logout Button */}
        <motion.button
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          whileTap={{ scale: 0.98 }}
          className="w-full glass rounded-2xl p-4 flex items-center justify-center gap-3 text-red-500 hover:bg-red-500/10 transition-colors"
        >
          <LogOut className="w-5 h-5" />
          <span className="font-semibold">Выйти из аккаунта</span>
        </motion.button>

        {/* App Info */}
        <div className="text-center text-xs text-muted-foreground pt-4">
          <p>AutoParts Mobile v1.0.0</p>
          <p className="mt-1">© 2026 AutoParts. Все права защищены.</p>
        </div>
      </div>
    </motion.div>
  );
}
