"use client";

import { motion } from "framer-motion";
import ProductCardLocal from "./ProductCardLocal";

const products = [
  {
    id: "1",
    name: "Тормозные колодки Brembo Premium",
    price: 3900,
    image:
      "https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?w=400&q=80",
    brand: "Brembo",
    article: "P85020",
    rating: 4.8,
    reviews: 124,
    inStock: true,
    discount: 13,
  },
  {
    id: "2",
    name: "Масляный фильтр Bosch Original",
    price: 750,
    image:
      "https://images.unsplash.com/photo-1625047509168-a7026f36de04?w=400&q=80",
    brand: "Bosch",
    article: "W712/75",
    rating: 4.9,
    reviews: 89,
    inStock: true,
  },
  {
    id: "3",
    name: "Свечи зажигания NGK Platinum",
    price: 1050,
    image:
      "https://images.unsplash.com/photo-1619642751034-765dfdf7c58e?w=400&q=80",
    brand: "NGK",
    article: "BKR6E-11",
    rating: 4.7,
    reviews: 156,
    inStock: true,
    discount: 20,
  },
  {
    id: "4",
    name: "Амортизатор передний Monroe",
    price: 5900,
    image:
      "https://images.unsplash.com/photo-1580273916550-e323be2ae537?w=400&q=80",
    brand: "Monroe",
    article: "G8229",
    rating: 4.6,
    reviews: 67,
    inStock: false,
  },
  {
    id: "5",
    name: "Аккумулятор Bosch S5 60Ah",
    price: 7700,
    image:
      "https://images.unsplash.com/photo-1593941707882-a5bba14938c7?w=400&q=80",
    brand: "Bosch",
    article: "S5005",
    rating: 4.9,
    reviews: 203,
    inStock: true,
  },
  {
    id: "6",
    name: "Воздушный фильтр Mann Premium",
    price: 550,
    image:
      "https://mobiland.auto/upload/iblock/d7d/ayfktzbrf755cn8z8x15ix9y6jkza3z1/801001330.jpg",
    brand: "Mann",
    article: "C27009",
    rating: 4.5,
    reviews: 45,
    inStock: true,
  },
  {
    id: "7",
    name: "Тормозной диск Zimmermann Sport",
    price: 4700,
    image:
      "https://images.unsplash.com/photo-1619642751034-765dfdf7c58e?w=400&q=80",
    brand: "Zimmermann",
    article: "100.3386.20",
    rating: 4.8,
    reviews: 98,
    inStock: true,
    discount: 13,
  },
  {
    id: "8",
    name: "Комплект ГРМ Gates PowerGrip",
    price: 6200,
    image:
      "https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?w=400&q=80",
    brand: "Gates",
    article: "K015607XS",
    rating: 4.9,
    reviews: 134,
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
          <div>
            <h2 className="text-2xl font-black mb-1">Рекомендуем</h2>
            <p className="text-sm text-white/60">Популярные автозапчасти</p>
          </div>
          <div className="glass rounded-xl px-3 py-2">
            <p className="text-xs text-white/60">Товаров</p>
            <p className="text-lg font-bold text-primary">{products.length}</p>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          {products.map((product, index) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.05 }}
            >
              <ProductCardLocal product={product} />
            </motion.div>
          ))}
        </div>

        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          className="w-full glass-strong rounded-2xl py-4 font-bold hover:bg-primary/10 transition-all touch-target flex items-center justify-center gap-2"
        >
          <span>Показать ещё</span>
          <span className="text-primary">+24</span>
        </motion.button>
      </motion.div>
    </section>
  );
}
