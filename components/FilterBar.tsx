"use client";

import { motion } from "framer-motion";
import { SlidersHorizontal, TrendingUp, DollarSign, Star } from "lucide-react";
import { useState } from "react";
import { cn } from "@/lib/utils";

const filters = [
  { id: "all", label: "Все", icon: SlidersHorizontal },
  { id: "popular", label: "Популярные", icon: TrendingUp },
  { id: "price", label: "По цене", icon: DollarSign },
  { id: "rating", label: "Рейтинг", icon: Star },
];

export default function FilterBar() {
  const [activeFilter, setActiveFilter] = useState("all");

  return (
    <section className="sticky top-0 z-40 bg-background/80 backdrop-blur-xl border-b border-white/5">
      <div className="px-4 py-3">
        <div className="flex gap-2 overflow-x-auto hide-scrollbar">
          {filters.map((filter) => {
            const Icon = filter.icon;
            const isActive = activeFilter === filter.id;

            return (
              <motion.button
                key={filter.id}
                whileTap={{ scale: 0.95 }}
                onClick={() => setActiveFilter(filter.id)}
                className={cn(
                  "flex items-center gap-2 px-4 py-2 rounded-xl font-medium text-sm whitespace-nowrap transition-all touch-target",
                  isActive
                    ? "bg-primary text-primary-foreground"
                    : "glass hover:glass-strong",
                )}
              >
                <Icon className="w-4 h-4" />
                {filter.label}
              </motion.button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
