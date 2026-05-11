"use client";

import { motion } from "framer-motion";
import { Heart, ShoppingCart } from "lucide-react";
import { useApp } from "@/contexts/AppContext";
import ProductCardLocal from "@/components/ProductCardLocal";
import EmptyState from "@/components/EmptyState";

// Mock products
const allProducts = [
  {
    id: "1",
    name: "Тормозные колодки передние",
    price: 4500,
    image: "https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?w=400",
    brand: "Brembo",
    article: "P85020",
    rating: 4.8,
    reviews: 156,
    inStock: true,
  },
  {
    id: "2",
    name: "Масляный фильтр",
    price: 850,
    image: "https://images.unsplash.com/photo-1625047509168-a7026f36de04?w=400",
    brand: "Mann Filter",
    article: "W712/75",
    rating: 4.9,
    reviews: 203,
    inStock: true,
  },
  {
    id: "3",
    name: "Свечи зажигания (комплект)",
    price: 2200,
    image: "https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?w=400",
    brand: "NGK",
    article: "BKR6E-11",
    rating: 4.7,
    reviews: 89,
    inStock: true,
  },
];

export default function FavoritesScreen() {
  const { favorites, addToCart } = useApp();

  const favoriteProducts = allProducts.filter((product) =>
    favorites.includes(product.id),
  );

  const handleAddAllToCart = () => {
    favoriteProducts.forEach((product) => addToCart(product));
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="min-h-screen bg-background"
    >
      {/* Header */}
      <div className="sticky top-0 z-50 glass-strong border-b border-white/10 px-4 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
              <Heart className="w-5 h-5 text-primary fill-primary" />
            </div>
            <div>
              <h1 className="text-lg font-bold">Избранное</h1>
              <p className="text-xs text-muted-foreground">
                {favoriteProducts.length}{" "}
                {favoriteProducts.length === 1
                  ? "товар"
                  : favoriteProducts.length < 5
                    ? "товара"
                    : "товаров"}
              </p>
            </div>
          </div>
          {favoriteProducts.length > 0 && (
            <button
              onClick={handleAddAllToCart}
              className="flex items-center gap-2 px-4 py-2 bg-primary text-primary-foreground rounded-xl text-sm font-medium hover:bg-primary/90 transition-colors"
            >
              <ShoppingCart className="w-4 h-4" />
              Все в корзину
            </button>
          )}
        </div>
      </div>

      <div className="px-4 py-6">
        {favoriteProducts.length > 0 ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="grid grid-cols-2 gap-4"
          >
            {favoriteProducts.map((product, index) => (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
              >
                <ProductCardLocal product={product} />
              </motion.div>
            ))}
          </motion.div>
        ) : (
          <EmptyState
            icon={Heart}
            title="Избранное пусто"
            description="Добавьте товары в избранное, чтобы не потерять их"
            actionLabel="Перейти к покупкам"
            onAction={() => {}}
          />
        )}
      </div>
    </motion.div>
  );
}
