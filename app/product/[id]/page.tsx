"use client";

import { useParams, useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowLeft,
  Star,
  ShoppingCart,
  Heart,
  Share2,
  Package,
  Shield,
  Truck,
  CheckCircle,
  ChevronRight,
  Plus,
  Minus,
} from "lucide-react";
import { useState } from "react";
import { useApp } from "@/contexts/AppContext";
import Image from "next/image";
import Link from "next/link";

const allProducts = [
  {
    id: "1",
    name: "Тормозные колодки Brembo Premium",
    price: 4500,
    image:
      "https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?w=800&q=80",
    images: [
      "https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?w=800&q=80",
      "https://images.unsplash.com/photo-1625047509168-a7026f36de04?w=800&q=80",
    ],
    brand: "Brembo",
    article: "P85020",
    rating: 4.8,
    reviews: 124,
    inStock: true,
    discount: 13,
    category: "Тормозная система",
    compatibility: "BMW 3 Series, BMW 5 Series",
    condition: "Новый",
    warranty: "24 месяца",
    description:
      "Оригинальные тормозные колодки Brembo Premium обеспечивают превосходное торможение и долговечность.",
    features: [
      "Низкий уровень шума",
      "Отличная эффективность",
      "Минимальное образование пыли",
      "Длительный срок службы",
    ],
    specifications: {
      "Ширина (мм)": "155",
      "Высота (мм)": "63.8",
      Материал: "Керамика",
      Страна: "Италия",
    },
  },
  {
    id: "2",
    name: "Масляный фильтр Bosch Original",
    price: 890,
    image:
      "https://images.unsplash.com/photo-1625047509168-a7026f36de04?w=800&q=80",
    images: [
      "https://images.unsplash.com/photo-1625047509168-a7026f36de04?w=800&q=80",
    ],
    brand: "Bosch",
    article: "W712/75",
    rating: 4.9,
    reviews: 89,
    inStock: true,
    category: "Система смазки",
    compatibility: "Audi A4, A6, Q5, VW Passat",
    condition: "Новый",
    warranty: "12 месяцев",
    description:
      "Оригинальный масляный фильтр Bosch обеспечивает надежную защиту двигателя.",
    features: [
      "Высокая степень фильтрации",
      "Надежная защита",
      "Оригинальное качество",
    ],
    specifications: {
      "Диаметр (мм)": "76",
      "Высота (мм)": "79",
      Материал: "Целлюлоза",
      Страна: "Германия",
    },
  },
  {
    id: "3",
    name: "Свечи зажигания NGK Platinum",
    price: 1200,
    image:
      "https://images.unsplash.com/photo-1619642751034-765dfdf7c58e?w=800&q=80",
    images: [
      "https://images.unsplash.com/photo-1619642751034-765dfdf7c58e?w=800&q=80",
    ],
    brand: "NGK",
    article: "BKR6E-11",
    rating: 4.7,
    reviews: 156,
    inStock: true,
    discount: 20,
    category: "Система зажигания",
    compatibility: "Toyota Camry, RAV4, Corolla",
    condition: "Новый",
    warranty: "12 месяцев",
    description:
      "Платиновые свечи зажигания NGK обеспечивают стабильное зажигание и экономию топлива.",
    features: [
      "Платиновый электрод",
      "Стабильное зажигание",
      "Экономия топлива до 5%",
    ],
    specifications: {
      "Зазор (мм)": "1.1",
      Резьба: "14mm",
      Материал: "Платина",
      Страна: "Япония",
    },
  },
];

const relatedProducts = [
  {
    id: "4",
    name: "Тормозной диск Zimmermann",
    price: 5400,
    image:
      "https://images.unsplash.com/photo-1580273916550-e323be2ae537?w=400&q=80",
    brand: "Zimmermann",
    rating: 4.8,
    reviews: 98,
  },
  {
    id: "5",
    name: "Тормозная жидкость DOT 4",
    price: 650,
    image:
      "https://images.unsplash.com/photo-1621939514649-280e2ee25f60?w=400&q=80",
    brand: "Castrol",
    rating: 4.9,
    reviews: 203,
  },
  {
    id: "6",
    name: "Датчик износа колодок",
    price: 890,
    image:
      "https://images.unsplash.com/photo-1593941707882-a5bba14938c7?w=400&q=80",
    brand: "Bosch",
    rating: 4.6,
    reviews: 45,
  },
];

export default function ProductDetailPage() {
  const params = useParams();
  const router = useRouter();
  const { addToCart, toggleFavorite, isFavorite } = useApp();
  const product = allProducts.find((p) => p.id === params.id);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [isAddedToCart, setIsAddedToCart] = useState(false);
  const [showZoom, setShowZoom] = useState(false);

  if (!product) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <div className="text-center space-y-4 px-4">
          <div className="w-20 h-20 mx-auto rounded-full bg-white/5 flex items-center justify-center">
            <Package className="w-10 h-10 text-muted-foreground" />
          </div>
          <h2 className="text-xl font-bold">Товар не найден</h2>
          <button
            onClick={() => router.push("/")}
            className="px-6 py-3 bg-primary text-primary-foreground rounded-xl font-semibold"
          >
            Вернуться на главную
          </button>
        </div>
      </div>
    );
  }

  const favorite = isFavorite(product.id);
  const images = product.images || [product.image];

  const handleAddToCart = () => {
    for (let i = 0; i < quantity; i++) addToCart(product);
    setIsAddedToCart(true);
    setTimeout(() => setIsAddedToCart(false), 2000);
  };

  const handleBuyNow = () => {
    handleAddToCart();
    router.push("/?screen=cart");
  };

  return (
    <div className="min-h-screen bg-background pb-32">
      <motion.header
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        className="sticky top-0 z-50 glass-strong backdrop-blur-xl border-b border-white/10 px-4 py-4"
      >
        <div className="flex items-center gap-3">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => router.back()}
            className="w-11 h-11 rounded-xl glass-strong flex items-center justify-center hover:bg-white/10 transition-all shadow-lg"
          >
            <ArrowLeft className="w-5 h-5" />
          </motion.button>
          <h1 className="text-sm font-bold line-clamp-1 flex-1">
            {product.name}
          </h1>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => toggleFavorite(product.id)}
            className={`w-11 h-11 rounded-xl flex items-center justify-center transition-all shadow-lg ${favorite ? "bg-gradient-to-br from-primary via-yellow-400 to-primary text-primary-foreground" : "glass-strong hover:bg-white/10"}`}
          >
            <Heart className={`w-5 h-5 ${favorite ? "fill-current" : ""}`} />
          </motion.button>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="w-11 h-11 rounded-xl glass-strong flex items-center justify-center hover:bg-white/10 transition-all shadow-lg"
          >
            <Share2 className="w-5 h-5" />
          </motion.button>
        </div>
      </motion.header>

      <section className="relative bg-gradient-to-br from-white/5 to-white/10">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="relative aspect-square"
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={currentImageIndex}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.1 }}
              transition={{ duration: 0.4 }}
              className="relative w-full h-full p-8"
            >
              <Image
                src={images[currentImageIndex]}
                alt={product.name}
                fill
                className="object-contain"
                priority
              />
            </motion.div>
          </AnimatePresence>
          {product.discount && (
            <motion.div
              initial={{ scale: 0, rotate: -180 }}
              animate={{ scale: 1, rotate: 0 }}
              transition={{ type: "spring", stiffness: 200 }}
              className="absolute top-4 left-4 z-10"
            >
              <div className="relative">
                <div className="absolute inset-0 bg-red-500 blur-xl opacity-50 rounded-2xl" />
                <div className="relative bg-gradient-to-br from-red-500 to-red-600 text-white px-4 py-2 rounded-2xl text-sm font-black shadow-2xl">
                  -{product.discount}%
                </div>
              </div>
            </motion.div>
          )}
          {images.length > 1 && (
            <div className="absolute bottom-4 left-4 z-10 glass-strong backdrop-blur-xl px-4 py-2 rounded-xl text-xs font-bold shadow-lg">
              {currentImageIndex + 1} / {images.length}
            </div>
          )}
        </motion.div>
        {images.length > 1 && (
          <div className="flex gap-3 px-4 py-4 overflow-x-auto hide-scrollbar">
            {images.map((img, index) => (
              <motion.button
                key={index}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setCurrentImageIndex(index)}
                className={`relative w-20 h-20 rounded-2xl overflow-hidden flex-shrink-0 transition-all shadow-lg ${currentImageIndex === index ? "ring-4 ring-primary scale-105" : "opacity-50 hover:opacity-100"}`}
              >
                <Image
                  src={img}
                  alt={`${product.name} ${index + 1}`}
                  fill
                  className="object-cover"
                />
              </motion.button>
            ))}
          </div>
        )}
      </section>

      <div className="px-4 py-6 space-y-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-4"
        >
          <div className="flex items-center gap-2 flex-wrap">
            <div className="relative">
              <div className="absolute inset-0 bg-primary blur-lg opacity-30 rounded-xl" />
              <div className="relative px-4 py-2 bg-gradient-to-r from-primary/20 to-primary/10 border border-primary/30 text-primary rounded-xl text-sm font-bold">
                {product.brand}
              </div>
            </div>
            <span className="px-4 py-2 glass-strong rounded-xl text-sm font-semibold border border-white/10">
              {product.category}
            </span>
            <span className="px-4 py-2 glass-strong rounded-xl text-xs font-semibold text-muted-foreground border border-white/10">
              Артикул: {product.article}
            </span>
          </div>
          <h1 className="text-3xl font-black leading-tight">{product.name}</h1>
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-1.5">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  className={`w-5 h-5 ${i < Math.floor(product.rating) ? "fill-primary text-primary" : "text-white/20"}`}
                />
              ))}
            </div>
            <span className="text-lg font-bold">{product.rating}</span>
            <span className="text-sm text-muted-foreground">
              ({product.reviews} отзывов)
            </span>
          </div>
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="glass-strong rounded-2xl p-4 border border-white/10"
          >
            <div className="flex items-center gap-3">
              {product.inStock ? (
                <>
                  <div className="w-12 h-12 rounded-xl bg-green-500/10 flex items-center justify-center">
                    <CheckCircle className="w-6 h-6 text-green-500" />
                  </div>
                  <div>
                    <p className="text-sm font-bold text-green-500">
                      В наличии
                    </p>
                    <p className="text-xs text-muted-foreground">
                      Готов к отправке сегодня
                    </p>
                  </div>
                </>
              ) : (
                <>
                  <div className="w-12 h-12 rounded-xl bg-orange-500/10 flex items-center justify-center">
                    <Package className="w-6 h-6 text-orange-500" />
                  </div>
                  <div>
                    <p className="text-sm font-bold text-orange-500">
                      Под заказ
                    </p>
                    <p className="text-xs text-muted-foreground">
                      Доставка 2-3 дня
                    </p>
                  </div>
                </>
              )}
            </div>
          </motion.div>
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.1 }}
            className="relative overflow-hidden"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-yellow-400/5 to-primary/5 rounded-3xl" />
            <div className="relative glass-strong rounded-3xl p-6 border border-primary/20">
              <div className="flex items-end justify-between">
                <div className="space-y-2">
                  <p className="text-sm text-muted-foreground font-semibold">
                    Цена
                  </p>
                  <div className="flex items-baseline gap-2">
                    <span className="text-5xl font-black bg-gradient-to-r from-primary via-yellow-400 to-primary bg-clip-text text-transparent">
                      {product.price.toLocaleString()}
                    </span>
                    <span className="text-2xl font-bold text-white/80">с</span>
                  </div>
                  {product.discount && (
                    <p className="text-sm text-green-500 font-bold">
                      Экономия{" "}
                      {Math.round(
                        (product.price * product.discount) /
                          (100 - product.discount),
                      ).toLocaleString()}{" "}
                      с
                    </p>
                  )}
                </div>
                <div className="flex items-center gap-2">
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="w-12 h-12 rounded-xl glass-strong hover:bg-white/10 flex items-center justify-center transition-all shadow-lg"
                  >
                    <Minus className="w-5 h-5" />
                  </motion.button>
                  <span className="w-14 text-center text-2xl font-black">
                    {quantity}
                  </span>
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => setQuantity(quantity + 1)}
                    className="w-12 h-12 rounded-xl bg-primary/10 hover:bg-primary/20 text-primary flex items-center justify-center transition-all shadow-lg"
                  >
                    <Plus className="w-5 h-5" />
                  </motion.button>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="grid grid-cols-3 gap-3"
        >
          <div className="glass-strong rounded-2xl p-4 text-center space-y-2 border border-white/10">
            <div className="w-12 h-12 mx-auto rounded-xl bg-primary/10 flex items-center justify-center">
              <Truck className="w-6 h-6 text-primary" />
            </div>
            <p className="text-xs font-bold leading-tight">
              Бесплатная доставка
            </p>
          </div>
          <div className="glass-strong rounded-2xl p-4 text-center space-y-2 border border-white/10">
            <div className="w-12 h-12 mx-auto rounded-xl bg-primary/10 flex items-center justify-center">
              <Shield className="w-6 h-6 text-primary" />
            </div>
            <p className="text-xs font-bold leading-tight">
              Гарантия {product.warranty}
            </p>
          </div>
          <div className="glass-strong rounded-2xl p-4 text-center space-y-2 border border-white/10">
            <div className="w-12 h-12 mx-auto rounded-xl bg-primary/10 flex items-center justify-center">
              <Package className="w-6 h-6 text-primary" />
            </div>
            <p className="text-xs font-bold leading-tight">
              {product.condition}
            </p>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="space-y-4"
        >
          <h2 className="text-lg font-bold">Описание</h2>
          <p className="text-sm text-muted-foreground leading-relaxed">
            {product.description}
          </p>
          {product.features && (
            <div className="space-y-2">
              {product.features.map((feature, index) => (
                <div
                  key={index}
                  className="flex items-start gap-3 glass-strong rounded-xl p-3 border border-white/10"
                >
                  <CheckCircle className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                  <span className="text-sm font-medium">{feature}</span>
                </div>
              ))}
            </div>
          )}
        </motion.div>

        {product.specifications && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="space-y-3"
          >
            <h2 className="text-lg font-bold">Характеристики</h2>
            {Object.entries(product.specifications).map(([key, value]) => (
              <div
                key={key}
                className="glass-strong rounded-xl p-4 flex items-center justify-between border border-white/10"
              >
                <span className="text-sm text-muted-foreground font-medium">
                  {key}
                </span>
                <span className="text-sm font-bold">{value}</span>
              </div>
            ))}
            <div className="glass-strong rounded-xl p-4 space-y-2 border border-white/10">
              <h4 className="text-sm font-bold">Совместимость</h4>
              <p className="text-sm text-muted-foreground">
                {product.compatibility}
              </p>
            </div>
          </motion.div>
        )}

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="space-y-4"
        >
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-black">Похожие товары</h2>
            <button className="text-sm text-primary font-bold flex items-center gap-1 hover:gap-2 transition-all">
              Все
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
          <div className="flex gap-4 overflow-x-auto hide-scrollbar -mx-4 px-4 pb-2">
            {relatedProducts.map((relatedProduct, index) => (
              <motion.div
                key={relatedProduct.id}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
                className="w-44 flex-shrink-0"
              >
                <Link href={`/product/${relatedProduct.id}`}>
                  <div className="glass-strong rounded-2xl overflow-hidden hover:shadow-xl hover:shadow-primary/10 transition-all border border-white/10">
                    <div className="relative aspect-square bg-white/5 p-4">
                      <Image
                        src={relatedProduct.image}
                        alt={relatedProduct.name}
                        fill
                        className="object-contain"
                      />
                    </div>
                    <div className="p-3 space-y-2">
                      <div className="px-2 py-1 bg-primary/10 text-primary rounded-lg text-xs font-bold inline-block">
                        {relatedProduct.brand}
                      </div>
                      <h3 className="font-bold text-sm line-clamp-2 leading-tight">
                        {relatedProduct.name}
                      </h3>
                      <div className="flex items-center gap-1">
                        <Star className="w-3 h-3 fill-primary text-primary" />
                        <span className="text-xs font-semibold">
                          {relatedProduct.rating}
                        </span>
                      </div>
                      <div className="text-lg font-black text-primary">
                        {relatedProduct.price.toLocaleString()} с
                      </div>
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>

      <motion.div
        initial={{ y: 100 }}
        animate={{ y: 0 }}
        transition={{ type: "spring", stiffness: 300, damping: 30 }}
        className="fixed bottom-0 left-0 right-0 z-50 glass-strong backdrop-blur-xl border-t border-white/10 px-4 py-4 shadow-2xl"
      >
        <div className="flex gap-3">
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={handleAddToCart}
            className={`flex-1 rounded-2xl py-4 font-bold text-base flex items-center justify-center gap-2 transition-all shadow-lg ${isAddedToCart ? "bg-green-500 text-white" : "glass-strong hover:bg-white/10 border border-white/10"}`}
          >
            {isAddedToCart ? (
              <>
                <CheckCircle className="w-5 h-5" />
                Добавлено
              </>
            ) : (
              <>
                <ShoppingCart className="w-5 h-5" />В корзину
              </>
            )}
          </motion.button>
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={handleBuyNow}
            className="relative flex-1 rounded-2xl py-4 font-bold text-base overflow-hidden shadow-xl group"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-primary via-yellow-400 to-primary" />
            <div className="absolute inset-0 bg-gradient-to-r from-primary via-yellow-400 to-primary opacity-0 group-hover:opacity-100 blur-xl transition-opacity" />
            <span className="relative text-primary-foreground">
              Купить сейчас
            </span>
          </motion.button>
        </div>
      </motion.div>

      <AnimatePresence>
        {showZoom && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setShowZoom(false)}
            className="fixed inset-0 z-[100] bg-black/95 backdrop-blur-xl flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              transition={{ type: "spring", stiffness: 300, damping: 30 }}
              className="relative w-full h-full max-w-3xl max-h-3xl"
            >
              <Image
                src={images[currentImageIndex]}
                alt={product.name}
                fill
                className="object-contain"
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
