"use client";

import { motion, AnimatePresence } from "framer-motion";
import {
  Search,
  Star,
  ShoppingCart,
  ChevronLeft,
  ChevronRight,
  Zap,
} from "lucide-react";
import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import FloatingCartButton from "@/components/FloatingCartButton";
import { useApp } from "@/contexts/AppContext";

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
    price: 3900,
    image:
      "https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?w=400&q=80",
    rating: 4.8,
    reviews: 124,
  },
  {
    id: "2",
    name: "Масляный фильтр Bosch Original",
    price: 750,
    image:
      "https://images.unsplash.com/photo-1625047509168-a7026f36de04?w=400&q=80",
    rating: 4.9,
    reviews: 89,
  },
  {
    id: "3",
    name: "Свечи зажигания NGK Platinum",
    price: 1050,
    image:
      "https://images.unsplash.com/photo-1619642751034-765dfdf7c58e?w=400&q=80",
    rating: 4.7,
    reviews: 156,
  },
  {
    id: "4",
    name: "Амортизатор передний Monroe",
    price: 5900,
    image:
      "https://images.unsplash.com/photo-1580273916550-e323be2ae537?w=400&q=80",
    rating: 4.6,
    reviews: 67,
  },
  {
    id: "5",
    name: "Аккумулятор Bosch S5 60Ah",
    price: 7700,
    image:
      "https://images.unsplash.com/photo-1593941707882-a5bba14938c7?w=400&q=80",
    rating: 4.9,
    reviews: 203,
  },
  {
    id: "6",
    name: "Воздушный фильтр Mann Premium",
    price: 550,
    image:
      "https://mobiland.auto/upload/iblock/d7d/ayfktzbrf755cn8z8x15ix9y6jkza3z1/801001330.jpg",
    rating: 4.5,
    reviews: 45,
  },
  {
    id: "7",
    name: "Тормозной диск Zimmermann Sport",
    price: 4700,
    image:
      "https://images.unsplash.com/photo-1619642751034-765dfdf7c58e?w=400&q=80",
    rating: 4.8,
    reviews: 98,
  },
  {
    id: "8",
    name: "Комплект ГРМ Gates PowerGrip",
    price: 6200,
    image:
      "https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?w=400&q=80",
    rating: 4.9,
    reviews: 134,
  },
  {
    id: "9",
    name: "Радиатор охлаждения Nissens",
    price: 8200,
    image:
      "https://images.unsplash.com/photo-1625047509168-a7026f36de04?w=400&q=80",
    rating: 4.7,
    reviews: 76,
  },
  {
    id: "10",
    name: "Стартер Valeo Premium",
    price: 10800,
    image:
      "https://images.unsplash.com/photo-1580273916550-e323be2ae537?w=400&q=80",
    rating: 4.8,
    reviews: 54,
  },
];

export default function Home() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [searchQuery, setSearchQuery] = useState("");
  const [sortBy, setSortBy] = useState("popular");
  const [addedToCart, setAddedToCart] = useState<string[]>([]);
  const { addToCart } = useApp();

  // Auto-slide banner
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % bannerSlides.length);
    }, 3000);
    return () => clearInterval(timer);
  }, []);

  const filteredProducts = products.filter((product) =>
    product.name.toLowerCase().includes(searchQuery.toLowerCase()),
  );

  const sortedProducts = [...filteredProducts].sort((a, b) => {
    if (sortBy === "price-asc") return a.price - b.price;
    if (sortBy === "price-desc") return b.price - a.price;
    if (sortBy === "rating") return b.rating - a.rating;
    return 0;
  });

  const handleAddToCart = (product: (typeof products)[0]) => {
    addToCart(product);
    setAddedToCart((prev) => [...prev, product.id]);
    setTimeout(() => {
      setAddedToCart((prev) => prev.filter((id) => id !== product.id));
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
        className="sticky top-0 z-50 glass-strong border-b border-white/10 px-4 py-5"
      >
        <div className="flex items-center justify-center">
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.2, type: "spring" }}
            className="flex items-center gap-2"
          >
            {/* Logo Icon */}
            <div className="relative">
              <div className="absolute inset-0 bg-primary blur-xl opacity-50 rounded-full" />
              <div className="relative w-10 h-10 rounded-xl bg-gradient-to-br from-primary via-yellow-400 to-primary flex items-center justify-center shadow-lg shadow-primary/30">
                <Zap className="w-6 h-6 text-primary-foreground fill-current" />
              </div>
            </div>
            {/* Logo Text */}
            <div className="flex flex-col">
              <h1 className="text-2xl font-black leading-none">
                <span className="bg-gradient-to-r from-primary via-yellow-300 to-primary bg-clip-text text-transparent">
                  Auto
                </span>
                <span className="text-foreground">Parts</span>
              </h1>
              <span className="text-[10px] font-semibold text-muted-foreground tracking-wider">
                PREMIUM QUALITY
              </span>
            </div>
          </motion.div>
        </div>
      </motion.header>

      {/* Banner Slider */}
      <section className="relative h-[450px] overflow-hidden">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentSlide}
            initial={{ opacity: 0, scale: 1.1 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.7 }}
            className="relative w-full h-full"
          >
            <Image
              src={bannerSlides[currentSlide].image}
              alt={bannerSlides[currentSlide].title}
              fill
              className="object-cover"
              priority
            />
            {/* Gradient Overlays */}
            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent" />
            <div className="absolute inset-0 bg-gradient-to-r from-black/30 via-transparent to-black/30" />

            {/* Content */}
            <div className="absolute inset-0 flex flex-col items-center justify-end pb-16 px-6 text-center">
              {/* Badge */}
              <motion.div
                initial={{ scale: 0, rotate: -180 }}
                animate={{ scale: 1, rotate: 0 }}
                transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
                className="mb-4 px-4 py-1.5 rounded-full glass-strong backdrop-blur-xl border border-primary/30"
              >
                <span className="text-xs font-bold text-primary">
                  ⚡ PREMIUM QUALITY
                </span>
              </motion.div>

              {/* Title */}
              <motion.h2
                initial={{ y: 30, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.3, type: "spring" }}
                className="text-4xl font-black text-white mb-3 leading-tight"
                style={{
                  textShadow: "0 4px 20px rgba(0,0,0,0.5)",
                }}
              >
                {bannerSlides[currentSlide].title}
              </motion.h2>

              {/* Subtitle */}
              <motion.p
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.4 }}
                className="text-white/90 text-lg mb-8 max-w-sm"
                style={{
                  textShadow: "0 2px 10px rgba(0,0,0,0.5)",
                }}
              >
                {bannerSlides[currentSlide].subtitle}
              </motion.p>

              {/* CTA Button */}
              <motion.button
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.5 }}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="relative group"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-primary via-yellow-400 to-primary rounded-full blur-lg opacity-75 group-hover:opacity-100 transition-opacity" />
                <div className="relative bg-gradient-to-r from-primary via-yellow-400 to-primary text-primary-foreground px-10 py-4 rounded-full font-bold shadow-2xl flex items-center gap-2">
                  <span>{bannerSlides[currentSlide].cta}</span>
                  <ChevronRight className="w-5 h-5" />
                </div>
              </motion.button>
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Navigation Arrows */}
        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          onClick={prevSlide}
          className="absolute left-4 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full glass-strong backdrop-blur-xl flex items-center justify-center hover:bg-white/20 transition-all border border-white/10 shadow-lg"
        >
          <ChevronLeft className="w-6 h-6" />
        </motion.button>
        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          onClick={nextSlide}
          className="absolute right-4 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full glass-strong backdrop-blur-xl flex items-center justify-center hover:bg-white/20 transition-all border border-white/10 shadow-lg"
        >
          <ChevronRight className="w-6 h-6" />
        </motion.button>

        {/* Pagination Dots */}
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-2">
          {bannerSlides.map((_, index) => (
            <motion.button
              key={index}
              onClick={() => setCurrentSlide(index)}
              whileHover={{ scale: 1.2 }}
              whileTap={{ scale: 0.9 }}
              className={`h-2 rounded-full transition-all ${
                index === currentSlide
                  ? "bg-primary w-10 shadow-lg shadow-primary/50"
                  : "bg-white/40 w-2 hover:bg-white/60"
              }`}
            />
          ))}
        </div>

        {/* Decorative Elements */}
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-primary to-transparent opacity-50" />
      </section>

      {/* Search */}
      <section className="px-4 py-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="space-y-3"
        >
          <h2 className="text-xl font-black">🔍 Поиск запчастей</h2>
          <div className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Введите название запчасти..."
              className="w-full bg-white/5 border-2 border-white/10 rounded-2xl pl-12 pr-4 py-4 text-sm outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary/50 transition-all"
            />
            {searchQuery && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-xs text-muted-foreground"
              >
                Найдено: {filteredProducts.length}
              </motion.div>
            )}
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
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-black">
              {searchQuery ? "Результаты поиска" : "Все товары"}
            </h2>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="glass rounded-xl px-3 py-2 text-sm font-semibold outline-none cursor-pointer border border-white/10"
            >
              <option value="popular">По популярности</option>
              <option value="price-asc">Цена: низкая</option>
              <option value="price-desc">Цена: высокая</option>
              <option value="rating">По рейтингу</option>
            </select>
          </div>

          {sortedProducts.length > 0 ? (
            <div className="grid grid-cols-2 gap-4">
              {sortedProducts.map((product, index) => (
                <Link key={product.id} href={`/product/${product.id}`}>
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.05 }}
                    className="glass rounded-2xl overflow-hidden hover:shadow-xl hover:shadow-primary/10 transition-all"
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
                          onClick={(e) => {
                            e.preventDefault();
                            handleAddToCart(product);
                          }}
                          className={`w-9 h-9 rounded-xl flex items-center justify-center transition-colors ${
                            addedToCart.includes(product.id)
                              ? "bg-green-500 text-white"
                              : "bg-primary text-primary-foreground"
                          }`}
                        >
                          <ShoppingCart className="w-4 h-4" />
                        </motion.button>
                      </div>
                    </div>
                  </motion.div>
                </Link>
              ))}
            </div>
          ) : (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="text-center py-12"
            >
              <div className="w-20 h-20 mx-auto mb-4 rounded-full bg-white/5 flex items-center justify-center">
                <Search className="w-10 h-10 text-muted-foreground" />
              </div>
              <h3 className="text-lg font-semibold mb-2">Ничего не найдено</h3>
              <p className="text-sm text-muted-foreground">
                Попробуйте изменить запрос
              </p>
            </motion.div>
          )}
        </motion.div>
      </section>

      {/* Footer */}
      <footer className="px-4 py-8 text-center text-sm text-muted-foreground border-t border-white/10">
        <p>© 2026 AutoParts. Все права защищены.</p>
      </footer>

      {/* Floating Cart Button */}
      <FloatingCartButton />
    </div>
  );
}
