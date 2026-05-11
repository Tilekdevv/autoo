"use client";

import { motion } from "framer-motion";
import { Search } from "lucide-react";

export default function Hero() {
  return (
    <motion.section
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="relative px-4 pt-6 pb-8"
    >
      <div className="space-y-4">
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.1 }}
          className="space-y-2"
        >
          <h1 className="text-4xl font-bold tracking-tight">
            Автозапчасти
            <br />
            <span className="text-gradient">премиум качества</span>
          </h1>
          <p className="text-muted-foreground text-sm">
            Оригинальные детали для вашего автомобиля
          </p>
        </motion.div>

        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="glass-strong rounded-2xl p-1"
        >
          <div className="flex items-center gap-3 px-4 py-3">
            <Search className="w-5 h-5 text-muted-foreground flex-shrink-0" />
            <input
              type="text"
              placeholder="Поиск запчастей..."
              className="bg-transparent border-none outline-none w-full text-sm placeholder:text-muted-foreground"
            />
          </div>
        </motion.div>

        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="grid grid-cols-3 gap-2"
        >
          {["Двигатель", "Тормоза", "Подвеска"].map((item, i) => (
            <button
              key={item}
              className="glass rounded-xl px-3 py-2 text-xs font-medium hover:glass-strong transition-all active:scale-95 touch-target"
            >
              {item}
            </button>
          ))}
        </motion.div>
      </div>

      {/* Background gradient */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[300px] h-[300px] bg-primary/20 rounded-full blur-[100px] -z-10" />
    </motion.section>
  );
}
