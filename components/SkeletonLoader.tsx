"use client";

import { motion } from "framer-motion";

export function ProductCardSkeleton() {
  return (
    <div className="glass rounded-2xl overflow-hidden">
      <div className="aspect-square bg-secondary/50 animate-pulse" />
      <div className="p-4 space-y-3">
        <div className="space-y-2">
          <div className="h-4 bg-secondary/50 rounded animate-pulse" />
          <div className="h-3 bg-secondary/50 rounded w-2/3 animate-pulse" />
        </div>
        <div className="flex items-end justify-between">
          <div className="h-6 bg-secondary/50 rounded w-20 animate-pulse" />
          <div className="w-10 h-10 bg-secondary/50 rounded-xl animate-pulse" />
        </div>
      </div>
    </div>
  );
}

export function CategorySkeleton() {
  return (
    <div className="glass rounded-2xl p-4 flex flex-col items-center gap-2">
      <div className="w-12 h-12 rounded-xl bg-secondary/50 animate-pulse" />
      <div className="h-3 bg-secondary/50 rounded w-16 animate-pulse" />
      <div className="h-2 bg-secondary/50 rounded w-10 animate-pulse" />
    </div>
  );
}

export function BrandSkeleton() {
  return (
    <div className="glass rounded-2xl p-6 flex flex-col items-center gap-2 flex-shrink-0 w-24">
      <div className="w-12 h-12 bg-secondary/50 rounded-full animate-pulse" />
      <div className="h-3 bg-secondary/50 rounded w-16 animate-pulse" />
    </div>
  );
}

export default function SkeletonLoader() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="space-y-8 px-4 py-8"
    >
      <div className="grid grid-cols-4 gap-3">
        {[...Array(8)].map((_, i) => (
          <CategorySkeleton key={i} />
        ))}
      </div>

      <div className="grid grid-cols-2 gap-3">
        {[...Array(6)].map((_, i) => (
          <ProductCardSkeleton key={i} />
        ))}
      </div>
    </motion.div>
  );
}
