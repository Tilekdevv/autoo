"use client";

import { motion, AnimatePresence } from "framer-motion";
import {
  Search,
  Star,
  ShoppingCart,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import { useState, useEffect } from "react";
import Image from "next/image";

// Banner slides
const bannerSlides = [
  {
    id: 1,
    image:
      "https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?w=1200&q=80",
    title: "Оригинальные тормозные системы",
    subtitle: "Безопасность превыше всего",
    cta: "Смотреть каталог",
  },
  {
    id: 2,
    image:
      "https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?w=1200&q=80",
    title: "Премиум автозапчасти",
    subtitle: "Гарантия качества и надежности",
    cta: "Выбрать запчасти",
  },
  {
    id: 3,
    image:
      "https://images.unsplash.com/photo-1625047509168-a7026f36de04?w=1200&q=80",
    title: "Быстрая доставка",
    subtitle: "Доставим в течение 24 часов",
    cta: "Заказать сейчас",
  },
];

// Products data
const products = [
  {
    id: "1",
    name: "Тормозные колодки Brembo Premium",
    price: 4500,
    image:
      "https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?w=400&q=80",
    rating: 4.8,
    reviews: 124,
    popular: true,
  },
  {
    id: "2",
    name: "Масляный фильтр Bosch Original",
    price: 890,
    image:
      "https://images.unsplash.com/photo-1625047509168-a7026f36de04?w=400&q=80",
    rating: 4.9,
    reviews: 89,
    popular: true,
  },
  {
    id: "3",
    name: "Свечи зажигания NGK Platinum",
    price: 1200,
    image:
      "https://images.unsplash.com/photo-1619642751034-765dfdf7c58e?w=400&q=80",
    rating: 4.7,
    reviews: 156,
    popular: true,
  },
  {
    id: "4",
    name: "Амортизатор передний Monroe",
    price: 6800,
    image:
      "https://images.unsplash.com/photo-1580273916550-e323be2ae537?w=400&q=80",
    rating: 4.6,
    reviews: 67,
    recommended: true,
  },
  {
    id: "5",
    name: "Аккумулятор Bosch S5 60Ah",
    price: 8900,
    image:
      "https://images.unsplash.com/photo-1593941707882-a5bba14938c7?w=400&q=80",
    rating: 4.9,
    reviews: 203,
    recommended: true,
  },
  {
    id: "6",
    name: "Воздушный фильтр Mann Premium",
    price: 650,
    image:
      "https://images.unsplash.com/photo-1621939514649-280e2ee25f60?w=400&q=80",
    rating: 4.5,
    reviews: 45,
    recommended: true,
  },
  {
    id: "7",
    name: "Тормозной диск Zimmermann Sport",
    price: 5400,
    image:
      "https://images.unsplash.com/photo-1619642751034-765dfdf7c58e?w=400&q=80",
    rating: 4.8,
    reviews: 98,
  },
  {
    id: "8",
    name: "Комплект ГРМ Gates PowerGrip",
    price: 7200,
    image:
      "https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?w=400&q=80",
    rating: 4.9,
    reviews: 134,
  },
  {
    id: "9",
    name: "Радиатор охлаждения Nissens",
    price: 9500,
    image:
      "https://images.unsplash.com/photo-1625047509168-a7026f36de04?w=400&q=80",
    rating: 4.7,
    reviews: 76,
  },
  {
    id: "10",
    name: "Стартер Valeo Premium",
    price: 12500,
    image:
      "https://images.unsplash.com/photo-1580273916550-e323be2ae537?w=400&q=80",
    rating: 4.8,
    reviews: 54,
  },
];

export default function SimplePage() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [searchQuery, setSearchQuery] = useState("");
  const [sortBy, setSortBy] = useState("popular");
  const [cart, setCart] = useState<string[]>([]);

  // Auto-slide banner
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % bannerSlides.length);
    }, 3000);
    return () => clearInterval(timer);
  }, []);

  const popularProducts = products.filter((p) => p.popular);
  const recommendedProducts = products.filter((p) => p.recommended);

  const filteredProducts = products.filter((product) =>
    product.name.toLowerCase().includes(searchQuery.toLowerCase()),
  );

  const sortedProducts = [...filteredProducts].sort((a, b) => {
    if (sortBy === "price-asc") return a.price - b.price;
    if (sortBy === "price-desc") return b.price - a.price;
    if (sortBy === "rating") return b.rating - a.rating;
    return 0;
  });

  const addToCart = (productId: string) => {
    setCart((prev) => [...prev, productId]);
    setTimeout(() => {
      setCart((prev) => prev.filter((id) => id !== productId));
    }, 2000);
  };

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % bannerSlides.length);
  };

  const prevSlide = () => {
    setCurrentSlide(
      (prev) => (prev - 1 + bannerSlides.length) % bannerSlides.length,
    );
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <motion.header
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        className="sticky top-0 z-50 glass-strong border-b border-white/10 px-4 py-4"
      >
        <div className="flex items-center justify-center">
          <h1 className="text-2xl font-black text-gradient">AutoParts</h1>
        </div>
      </motion.header>

      {/* Banner Slider */}
      <section className="relative h-[400px] overflow-hidden">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentSlide}
            initial={{ opacity: 0, x: 100 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -100 }}
            transition={{ duration: 0.5 }}
            className="relative w-full h-full"
          >
            <Image
              src={bannerSlides[currentSlide].image}
              alt={bannerSlides[currentSlide].title}
              fill
              className="object-cover"
              priority
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />
            <div className="absolute inset-0 flex flex-col items-center justify-end pb-12 px-6 text-center">
              <motion.h2
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.2 }}
                className="text-3xl font-black text-white mb-2"
              >
                {bannerSlides[currentSlide].title}
              </motion.h2>
              <motion.p
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.3 }}
                className="text-white/90 mb-6"
              >
                {bannerSlides[currentSlide].subtitle}
              </motion.p>
              <motion.button
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.4 }}
                whileTap={{ scale: 0.95 }}
                className="bg-primary text-primary-foreground px-8 py-3 rounded-full font-bold shadow-lg hover:bg-primary/90 transition-colors"
              >
                {bannerSlides[currentSlide].cta}
              </motion.button>
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Navigation Arrows */}
        <button
          onClick={prevSlide}
          className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full glass-strong flex items-center justify-center hover:bg-white/20 transition-colors"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>
        <button
          onClick={nextSlide}
          className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full glass-strong flex items-center justify-center hover:bg-white/20 transition-colors"
        >
          <ChevronRight className="w-5 h-5" />
        </button>

        {/* Pagination Dots */}
        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
          {bannerSlides.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentSlide(index)}
              className={`w-2 h-2 rounded-full transition-all ${
                index === currentSlide
                  ? "bg-primary w-8"
                  : "bg-white/50 hover:bg-white/80"
              }`}
            />
          ))}
        </div>
      </section>

      {/* Search */}
      <section className="px-4 py-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <div className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Поиск запчастей или авто"
              className="w-full bg-white/5 border border-white/10 rounded-2xl pl-12 pr-4 py-4 text-sm outline-none focus:ring-2 focus:ring-primary/50 transition-all"
            />
          </div>
        </motion.div>
      </section>

      {/* Popular Products */}
      <section className="px-4 py-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-black">🔥 Популярные</h2>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="glass rounded-xl px-3 py-2 text-sm font-semibold outline-none cursor-pointer"
            >
              <option value="popular">По популярности</option>
              <option value="price-asc">Цена: низкая</option>
              <option value="price-desc">Цена: высокая</option>
              <option value="rating">По рейтингу</option>
            </select>
          </div>

          <div className="grid grid-cols-2 gap-4">
            {popularProducts.map((product, index) => (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="glass rounded-2xl overflow-hidden"
              >
                <div className="relative aspect-square bg-white/5">
                  <Image
                    src={product.image}
                    alt={product.name}
                    fill
                    className="object-cover"
                  />
                </div>
                <div className="p-3 space-y-2">
                  <h3 className="font-bold text-sm line-clamp-2 leading-tight">
                    {product.name}
                  </h3>
                  <div className="flex items-center gap-1">
                    <Star className="w-3 h-3 fill-primary text-primary" />
                    <span className="text-xs font-semibold">
                      {product.rating}
                    </span>
                    <span className="text-xs text-muted-foreground">
                      ({product.reviews})
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-lg font-black text-primary">
                      {product.price} с
                    </span>
                    <motion.button
                      whileTap={{ scale: 0.9 }}
                      onClick={() => addToCart(product.id)}
                      className={`w-9 h-9 rounded-xl flex items-center justify-center transition-colors ${
                        cart.includes(product.id)
                          ? "bg-green-500 text-white"
                          : "bg-primary text-primary-foreground"
                      }`}
                    >
                      <ShoppingCart className="w-4 h-4" />
                    </motion.button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </section>

      {/* Recommendations */}
      <section className="py-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="text-xl font-black mb-4 px-4">⭐ Рекомендуем</h2>
          <div className="flex gap-4 overflow-x-auto hide-scrollbar px-4">
            {recommendedProducts.map((product, index) => (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="w-40 flex-shrink-0 glass rounded-2xl overflow-hidden"
              >
                <div className="relative aspect-square bg-white/5">
                  <Image
                    src={product.image}
                    alt={product.name}
                    fill
                    className="object-cover"
                  />
                </div>
                <div className="p-3 space-y-2">
                  <h3 className="font-bold text-xs line-clamp-2 leading-tight">
                    {product.name}
                  </h3>
                  <div className="flex items-center gap-1">
                    <Star className="w-3 h-3 fill-primary text-primary" />
                    <span className="text-xs font-semibold">
                      {product.rating}
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-black text-primary">
                      {product.price} с
                    </span>
                    <motion.button
                      whileTap={{ scale: 0.9 }}
                      onClick={() => addToCart(product.id)}
                      className={`w-8 h-8 rounded-lg flex items-center justify-center transition-colors ${
                        cart.includes(product.id)
                          ? "bg-green-500 text-white"
                          : "bg-primary text-primary-foreground"
                      }`}
                    >
                      <ShoppingCart className="w-3 h-3" />
                    </motion.button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </section>

      {/* All Products */}
      <section className="px-4 py-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="text-xl font-black mb-4">Все товары</h2>
          <div className="grid grid-cols-2 gap-4">
            {sortedProducts.map((product, index) => (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05 }}
                className="glass rounded-2xl overflow-hidden"
              >
                <div className="relative aspect-square bg-white/5">
                  <Image
                    src={product.image}
                    alt={product.name}
                    fill
                    className="object-cover"
                  />
                </div>
                <div className="p-3 space-y-2">
                  <h3 className="font-bold text-sm line-clamp-2 leading-tight">
                    {product.name}
                  </h3>
                  <div className="flex items-center gap-1">
                    <Star className="w-3 h-3 fill-primary text-primary" />
                    <span className="text-xs font-semibold">
                      {product.rating}
                    </span>
                    <span className="text-xs text-muted-foreground">
                      ({product.reviews})
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-lg font-black text-primary">
                      {product.price} с
                    </span>
                    <motion.button
                      whileTap={{ scale: 0.9 }}
                      onClick={() => addToCart(product.id)}
                      className={`w-9 h-9 rounded-xl flex items-center justify-center transition-colors ${
                        cart.includes(product.id)
                          ? "bg-green-500 text-white"
                          : "bg-primary text-primary-foreground"
                      }`}
                    >
                      <ShoppingCart className="w-4 h-4" />
                    </motion.button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </section>

      {/* Footer */}
      <footer className="px-4 py-8 text-center text-sm text-muted-foreground border-t border-white/10">
        <p>© 2026 AutoParts. Все права защищены.</p>
      </footer>
    </div>
  );
}
