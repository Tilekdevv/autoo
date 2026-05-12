"use client";

import { motion } from "framer-motion";
import { Heart, ShoppingCart, Star, Check, Package } from "lucide-react";
import { useState } from "react";
import { cn } from "@/lib/utils";
import { useApp } from "@/contexts/AppContext";
import Image from "next/image";
import { useRouter } from "next/navigation";

interface ProductCardProps {
  product: {
    id: string;
    name: string;
    price: number;
    image: string;
    brand: string;
    article: string;
    rating: number;
    reviews: number;
    inStock: boolean;
    discount?: number;
  };
}

export default function ProductCardLocal({ product }: ProductCardProps) {
  const router = useRouter();
  const { addToCart, toggleFavorite, isFavorite } = useApp();
  const [isAddedToCart, setIsAddedToCart] = useState(false);

  const handleAddToCart = (e: React.MouseEvent) => {
    e.stopPropagation();
    addToCart(product);
    setIsAddedToCart(true);
    setTimeout(() => setIsAddedToCart(false), 2000);
  };

  const handleToggleFavorite = (e: React.MouseEvent) => {
    e.stopPropagation();
    toggleFavorite(product.id);
  };

  const handleCardClick = () => {
    router.push(`/product/${product.id}`);
  };

  const favorite = isFavorite(product.id);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      whileHover={{ y: -4 }}
      transition={{ duration: 0.3 }}
      onClick={handleCardClick}
      className="glass rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl hover:shadow-primary/10 transition-all cursor-pointer"
    >
      {/* Image Container */}
      <div className="relative aspect-square bg-gradient-to-br from-white/5 to-white/10">
        <Image
          src={product.image}
          alt={product.name}
          fill
          className="object-cover"
        />

        {/* Discount Badge */}
        {product.discount && (
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.3, type: "spring" }}
            className="absolute top-2 left-2 bg-red-500 text-white px-2 py-1 rounded-lg text-xs font-bold shadow-lg"
          >
            -{product.discount}%
          </motion.div>
        )}

        {/* Favorite Button */}
        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          onClick={handleToggleFavorite}
          className={cn(
            "absolute top-2 right-2 w-9 h-9 rounded-lg flex items-center justify-center transition-all touch-target shadow-lg backdrop-blur-xl",
            favorite
              ? "bg-primary text-primary-foreground"
              : "glass-strong hover:bg-white/20",
          )}
        >
          <Heart
            className={cn(
              "w-4 h-4 transition-all",
              favorite && "fill-current scale-110",
            )}
          />
        </motion.button>

        {/* Stock Badge */}
        <div className="absolute bottom-2 left-2 right-2">
          <div
            className={cn(
              "glass-strong backdrop-blur-xl rounded-lg px-2 py-1.5 flex items-center gap-1.5",
              product.inStock
                ? "border border-green-500/30"
                : "border border-orange-500/30",
            )}
          >
            <Package
              className={cn(
                "w-3 h-3",
                product.inStock ? "text-green-500" : "text-orange-500",
              )}
            />
            <span
              className={cn(
                "text-[10px] font-semibold",
                product.inStock ? "text-green-500" : "text-orange-500",
              )}
            >
              {product.inStock ? "В наличии" : "Под заказ"}
            </span>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="p-3 space-y-2">
        {/* Brand */}
        <div className="px-2 py-0.5 rounded glass text-[10px] font-semibold text-primary inline-block">
          {product.brand}
        </div>

        {/* Product Name */}
        <h3 className="font-bold text-sm leading-tight line-clamp-2">
          {product.name}
        </h3>

        {/* Rating */}
        <div className="flex items-center gap-1.5">
          <div className="flex items-center gap-0.5">
            {[...Array(5)].map((_, i) => (
              <Star
                key={i}
                className={cn(
                  "w-3 h-3",
                  i < Math.floor(product.rating)
                    ? "fill-primary text-primary"
                    : "text-white/20",
                )}
              />
            ))}
          </div>
          <span className="text-[10px] font-semibold">{product.rating}</span>
          <span className="text-[10px] text-white/40">({product.reviews})</span>
        </div>

        {/* Price and Actions */}
        <div className="flex items-end justify-between pt-1">
          <div>
            <div className="flex items-baseline gap-1">
              <span className="text-lg font-black text-primary">
                {product.price}
              </span>
              <span className="text-xs font-bold text-white/80">с</span>
            </div>
          </div>

          {/* Add to Cart Button */}
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={handleAddToCart}
            className={cn(
              "w-9 h-9 rounded-xl flex items-center justify-center touch-target shadow-lg transition-all",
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
                <Check className="w-4 h-4" />
              ) : (
                <ShoppingCart className="w-4 h-4" />
              )}
            </motion.div>
          </motion.button>
        </div>
      </div>
    </motion.div>
  );
}
