"use client";

import { motion } from "framer-motion";
import { Car, ChevronRight } from "lucide-react";

const carBrands = [
  { name: "BMW", models: "120+ моделей" },
  { name: "Mercedes", models: "150+ моделей" },
  { name: "Audi", models: "100+ моделей" },
  { name: "Toyota", models: "200+ моделей" },
  { name: "Volkswagen", models: "130+ моделей" },
];

export default function CarSearch() {
  return (
    <section className="px-4 py-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="space-y-4"
      >
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-bold">Поиск по марке</h2>
          <button className="text-primary text-sm font-medium">
            Все марки
          </button>
        </div>

        <div className="space-y-2">
          {carBrands.map((brand, index) => (
            <motion.button
              key={brand.name}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.05 }}
              whileTap={{ scale: 0.98 }}
              className="w-full glass rounded-xl p-4 flex items-center justify-between hover:glass-strong transition-all touch-target"
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                  <Car className="w-5 h-5 text-primary" />
                </div>
                <div className="text-left">
                  <p className="font-semibold">{brand.name}</p>
                  <p className="text-xs text-muted-foreground">
                    {brand.models}
                  </p>
                </div>
              </div>
              <ChevronRight className="w-5 h-5 text-muted-foreground" />
            </motion.button>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
