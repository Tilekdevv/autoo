"use client";

import { motion } from "framer-motion";
import {
  Cog,
  Disc,
  Gauge,
  Lightbulb,
  Settings,
  Wrench,
  Zap,
  Wind,
} from "lucide-react";

const categories = [
  { name: "Двигатель", icon: Cog, count: "2.5k" },
  { name: "Тормоза", icon: Disc, count: "1.8k" },
  { name: "Подвеска", icon: Settings, count: "1.2k" },
  { name: "Электрика", icon: Zap, count: "3.1k" },
  { name: "Освещение", icon: Lightbulb, count: "890" },
  { name: "Инструменты", icon: Wrench, count: "650" },
  { name: "Климат", icon: Wind, count: "420" },
  { name: "Приборы", icon: Gauge, count: "780" },
];

export default function Categories() {
  return (
    <section className="px-4 py-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="space-y-4"
      >
        <h2 className="text-xl font-bold">Категории</h2>

        <div className="grid grid-cols-4 gap-3">
          {categories.map((category, index) => {
            const Icon = category.icon;
            return (
              <motion.button
                key={category.name}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05 }}
                whileTap={{ scale: 0.95 }}
                className="glass rounded-2xl p-4 flex flex-col items-center gap-2 hover:glass-strong transition-all touch-target"
              >
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
                  <Icon className="w-6 h-6 text-primary" />
                </div>
                <div className="text-center">
                  <p className="text-xs font-medium leading-tight">
                    {category.name}
                  </p>
                  <p className="text-[10px] text-muted-foreground mt-0.5">
                    {category.count}
                  </p>
                </div>
              </motion.button>
            );
          })}
        </div>
      </motion.div>
    </section>
  );
}
