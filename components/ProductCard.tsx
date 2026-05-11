"use client";

import { motion } from "framer-motion";
import { Heart, ShoppingCart, Star } from "lucide-react";
import { useState } from "react";
import { cn } from "@/lib/utils";

interface ProductCardProps {
  name: string;
  price: number;
  oldPrice?: number;
  rating: number;
  reviews: number;
  image: string;
  inStock: boolean;
  badge?: string;
}

export default function ProductCard({
  name,
  price,
  oldPrice,
  rating,
  reviews,
  image,
  inStock,
  badge,
}: ProductCardProps) {
  const [isFavorite, setIsFavorite] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="glass rounded-2xl overflow-hidden"
    >
      <div className="relative aspect-square bg-secondary/50 p-4">
        <div className="w-full h-full flex items-center justify-center text-6xl">
          {image}
        </div>

        {badge && (
          <div className="absolute top-3 left-3 bg-primary text-primary-foreground px-2 py-1 rounded-lg text-xs font-bold">
            {badge}
          </div>
        )}

        <motion.button
          whileTap={{ scale: 0.9 }}
          onClick={() => setIsFavorite(!isFavorite)}
          className={cn(
            "absolute top-3 right-3 w-9 h-9 rounded-full flex items-center justify-center transition-all touch-target",
            isFavorite ? "bg-primary text-primary-foreground" : "glass",
          )}
        >
          <Heart className={cn("w-4 h-4", isFavorite && "fill-current")} />
        </motion.button>
      </div>

      <div className="p-4 space-y-3">
        <div>
          <h3 className="font-semibold text-sm leading-tight line-clamp-2">
            {name}
          </h3>
          <div className="flex items-center gap-1 mt-1">
            <Star className="w-3 h-3 fill-primary text-primary" />
            <span className="text-xs font-medium">{rating}</span>
            <span className="text-xs text-muted-foreground">({reviews})</span>
          </div>
        </div>

        <div className="flex items-end justify-between">
          <div>
            <div className="flex items-baseline gap-2">
              <span className="text-xl font-bold">
                {price.toLocaleString()} ₽
              </span>
              {oldPrice && (
                <span className="text-xs text-muted-foreground line-through">
                  {oldPrice.toLocaleString()} ₽
                </span>
              )}
            </div>
            <p
              className={cn(
                "text-xs mt-0.5",
                inStock ? "text-green-500" : "text-red-500",
              )}
            >
              {inStock ? "В наличии" : "Под заказ"}
            </p>
          </div>

          <motion.button
            whileTap={{ scale: 0.9 }}
            className="w-10 h-10 rounded-xl bg-primary text-primary-foreground flex items-center justify-center touch-target"
          >
            <ShoppingCart className="w-5 h-5" />
          </motion.button>
        </div>
      </div>
    </motion.div>
  );
}
