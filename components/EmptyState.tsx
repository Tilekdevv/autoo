"use client";

import { motion } from "framer-motion";
import { Package, Search, Heart, ShoppingCart } from "lucide-react";

interface EmptyStateProps {
  type: "search" | "favorites" | "cart" | "products";
  title: string;
  description: string;
  actionLabel?: string;
  onAction?: () => void;
}

const icons = {
  search: Search,
  favorites: Heart,
  cart: ShoppingCart,
  products: Package,
};

export default function EmptyState({
  type,
  title,
  description,
  actionLabel,
  onAction,
}: EmptyStateProps) {
  const Icon = icons[type];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="flex flex-col items-center justify-center py-16 px-4 text-center"
    >
      <motion.div
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ delay: 0.1, type: "spring" }}
        className="w-24 h-24 rounded-full glass flex items-center justify-center mb-6"
      >
        <Icon className="w-12 h-12 text-muted-foreground" />
      </motion.div>

      <h3 className="text-xl font-bold mb-2">{title}</h3>
      <p className="text-sm text-muted-foreground mb-6 max-w-xs">
        {description}
      </p>

      {actionLabel && onAction && (
        <motion.button
          whileTap={{ scale: 0.95 }}
          onClick={onAction}
          className="bg-primary text-primary-foreground px-6 py-3 rounded-xl font-medium touch-target"
        >
          {actionLabel}
        </motion.button>
      )}
    </motion.div>
  );
}
