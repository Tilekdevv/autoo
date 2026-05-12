"use client";

import { motion } from "framer-motion";
import { Heart, ShoppingCart, Star, Check, Package } from "lucide-react";
import { useState } from "react";
import { cn } from "@/lib/utils";
import Image from "next/image";

interface ProductCardProps {
  id: string;
  name: string;
  price: number;
  oldPrice?: number;
  rating: number;
  reviews: number;
  image: string;
  inStock: boolean;
  badge?: string;
  compatibility?: string;
  manufacturer?: string;
  discount?: number;
}

export default function ProductCard({
  id,
  name,
  price,
  oldPrice,
  rating,
  reviews,
  image,
  inStock,
  badge,
  compatibility,
  manufacturer,
  discount,
}: ProductCardProps) {
  const [isFavorite, setIsFavorite] = useState(false);
  const [isAddedToCart, setIsAddedToCart] = useState(false);
  const [imageLoaded, setImageLoaded] = useState(false);

  const handleAddToCart = () => {
    setIsAddedToCart(true);
    setTimeout(() => setIsAddedToCart(false), 2000);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      whileHover={{ y: -4 }}
      transition={{ duration: 0.3 }}
      className="glass rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl hover:shadow-primary/10 transition-all"
    >
      {/* Image Container */}
      <div className="relative aspect-square bg-gradient-to-br from-white/5 to-white/10 p-4">
        {/* Product Image */}
        <div className="relative w-full h-full">
          {!imageLoaded && (
            <div className="absolute inset-0 flex items-center justify-center">
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                className="w-8 h-8 border-2 border-primary border-t-transparent rounded-full"
              />
            </div>
          )}
          <Image
            src={image}
            alt={name}
            fill
            className={cn(
              "object-contain transition-opacity duration-300",
              imageLoaded ? "opacity-100" : "opacity-0",
            )}
            onLoad={() => setImageLoaded(true)}
            sizes="(max-width: 768px) 50vw, 33vw"
          />
        </div>

        {/* Badges */}
        <div className="absolute top-3 left-3 flex flex-col gap-2">
          {badge && (
            <motion.div
              initial={{ scale: 0, rotate: -180 }}
              animate={{ scale: 1, rotate: 0 }}
              transition={{ delay: 0.2, type: "spring" }}
              className="bg-gradient-to-r from-primary via-yellow-400 to-primary text-primary-foreground px-3 py-1.5 rounded-xl text-xs font-bold shadow-lg shadow-primary/30"
            >
              {badge}
            </motion.div>
          )}
          {discount && (
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.3, type: "spring" }}
              className="bg-red-500 text-white px-3 py-1.5 rounded-xl text-xs font-bold shadow-lg"
            >
              -{discount}%
            </motion.div>
          )}
        </div>

        {/* Favorite Button */}
        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          onClick={() => setIsFavorite(!isFavorite)}
          className={cn(
            "absolute top-3 right-3 w-10 h-10 rounded-xl flex items-center justify-center transition-all touch-target shadow-lg backdrop-blur-xl",
            isFavorite
              ? "bg-primary text-primary-foreground"
              : "glass-strong hover:bg-white/20",
          )}
        >
          <Heart
            className={cn(
              "w-5 h-5 transition-all",
              isFavorite && "fill-current scale-110",
            )}
          />
        </motion.button>

        {/* Stock Badge */}
        <div className="absolute bottom-3 left-3 right-3">
          <div
            className={cn(
              "glass-strong backdrop-blur-xl rounded-xl px-3 py-2 flex items-center gap-2",
              inStock
                ? "border border-green-500/30"
                : "border border-orange-500/30",
            )}
          >
            <Package
              className={cn(
                "w-4 h-4",
                inStock ? "text-green-500" : "text-orange-500",
              )}
            />
            <span
              className={cn(
                "text-xs font-semibold",
                inStock ? "text-green-500" : "text-orange-500",
              )}
            >
              {inStock ? "В наличии" : "Под заказ 2-3 дня"}
            </span>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="p-4 space-y-3">
        {/* Manufacturer */}
        {manufacturer && (
          <div className="flex items-center gap-2">
            <div className="px-2 py-1 rounded-lg glass text-xs font-semibold text-primary">
              {manufacturer}
            </div>
          </div>
        )}

        {/* Product Name */}
        <div>
          <h3 className="font-bold text-base leading-tight line-clamp-2 mb-2">
            {name}
          </h3>

          {/* Rating */}
          <div className="flex items-center gap-2">
            <div className="flex items-center gap-1">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  className={cn(
                    "w-3.5 h-3.5",
                    i < Math.floor(rating)
                      ? "fill-primary text-primary"
                      : "text-white/20",
                  )}
                />
              ))}
            </div>
            <span className="text-xs font-semibold">{rating}</span>
            <span className="text-xs text-white/40">({reviews})</span>
          </div>
        </div>

        {/* Compatibility */}
        {compatibility && (
          <div className="glass rounded-xl p-2.5">
            <p className="text-xs text-white/60 mb-1">Совместимость:</p>
            <p className="text-xs font-semibold line-clamp-1">
              {compatibility}
            </p>
          </div>
        )}

        {/* Price and Actions */}
        <div className="flex items-end justify-between pt-2">
          <div>
            <div className="flex items-baseline gap-2">
              <span className="text-2xl font-black text-primary">
                {price.toLocaleString()}
              </span>
              <span className="text-sm font-bold text-white/80">с</span>
            </div>
            {oldPrice && (
              <div className="flex items-center gap-2 mt-1">
                <span className="text-sm text-white/40 line-through">
                  {oldPrice.toLocaleString()} с
                </span>
                {discount && (
                  <span className="text-xs font-bold text-green-500">
                    Экономия {(oldPrice - price).toLocaleString()} с
                  </span>
                )}
              </div>
            )}
          </div>

          {/* Add to Cart Button */}
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={handleAddToCart}
            className={cn(
              "w-12 h-12 rounded-2xl flex items-center justify-center touch-target shadow-lg transition-all",
              isAddedToCart
                ? "bg-green-500 text-white"
                : "bg-gradient-to-br from-primary via-yellow-400 to-primary text-primary-foreground",
            )}
          >
            <motion.div
              animate={isAddedToCart ? { scale: [1, 1.2, 1] } : {}}
              transition={{ duration: 0.3 }}
            >
              {isAddedToCart ? (
                <Check className="w-6 h-6" />
              ) : (
                <ShoppingCart className="w-5 h-5" />
              )}
            </motion.div>
          </motion.button>
        </div>
      </div>

      {/* Hover Glow Effect */}
      <motion.div
        className="absolute inset-0 rounded-3xl opacity-0 hover:opacity-100 transition-opacity pointer-events-none"
        style={{
          background:
            "radial-gradient(circle at center, rgba(245, 194, 17, 0.1) 0%, transparent 70%)",
        }}
      />
    </motion.div>
  );
}
