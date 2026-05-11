"use client";

import { motion } from "framer-motion";

const brands = [
  { name: "Bosch", logo: "🔧" },
  { name: "Brembo", logo: "🛞" },
  { name: "Castrol", logo: "🛢️" },
  { name: "Michelin", logo: "🚗" },
  { name: "NGK", logo: "⚡" },
  { name: "Denso", logo: "🔌" },
];

export default function Brands() {
  return (
    <section className="px-4 py-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="space-y-4"
      >
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-bold">Популярные бренды</h2>
          <button className="text-primary text-sm font-medium">Все</button>
        </div>

        <div className="flex gap-3 overflow-x-auto hide-scrollbar pb-2">
          {brands.map((brand, index) => (
            <motion.button
              key={brand.name}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.05 }}
              whileTap={{ scale: 0.95 }}
              className="glass rounded-2xl p-6 flex flex-col items-center gap-2 hover:glass-strong transition-all flex-shrink-0 touch-target"
            >
              <div className="text-4xl">{brand.logo}</div>
              <p className="text-xs font-medium whitespace-nowrap">
                {brand.name}
              </p>
            </motion.button>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
