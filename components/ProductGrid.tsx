"use client";

import { motion } from "framer-motion";
import ProductCard from "./ProductCard";

const products = [
  {
    name: "Тормозные колодки Brembo Premium",
    price: 4500,
    oldPrice: 5200,
    rating: 4.8,
    reviews: 124,
    image: "🛞",
    inStock: true,
    badge: "ХИТ",
  },
  {
    name: "Масляный фильтр Bosch Original",
    price: 890,
    rating: 4.9,
    reviews: 89,
    image: "🔧",
    inStock: true,
  },
  {
    name: "Свечи зажигания NGK Platinum",
    price: 1200,
    oldPrice: 1500,
    rating: 4.7,
    reviews: 156,
    image: "⚡",
    inStock: true,
    badge: "-20%",
  },
  {
    name: "Амортизатор передний Monroe",
    price: 6800,
    rating: 4.6,
    reviews: 67,
    image: "🔩",
    inStock: false,
  },
  {
    name: "Аккумулятор Bosch S5 60Ah",
    price: 8900,
    rating: 4.9,
    reviews: 203,
    image: "🔋",
    inStock: true,
    badge: "ТОП",
  },
  {
    name: "Воздушный фильтр Mann Premium",
    price: 650,
    rating: 4.5,
    reviews: 45,
    image: "🌪️",
    inStock: true,
  },
];

export default function ProductGrid() {
  return (
    <section className="px-4 py-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="space-y-4"
      >
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-bold">Рекомендуем</h2>
          <p className="text-sm text-muted-foreground">
            {products.length} товаров
          </p>
        </div>

        <div className="grid grid-cols-2 gap-3">
          {products.map((product, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.05 }}
            >
              <ProductCard {...product} />
            </motion.div>
          ))}
        </div>

        <motion.button
          whileTap={{ scale: 0.98 }}
          className="w-full glass-strong rounded-xl py-4 font-medium hover:bg-primary/10 transition-all touch-target"
        >
          Показать ещё
        </motion.button>
      </motion.div>
    </section>
  );
}
