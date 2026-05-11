"use client";

import HeroModern from "@/components/HeroModern";
import Categories from "@/components/Categories";
import ProductGrid from "@/components/ProductGrid";
import BottomNav from "@/components/BottomNav";

export default function HeroDemoPage() {
  return (
    <main className="min-h-screen pb-20">
      {/* Modern Hero Section */}
      <HeroModern />

      {/* Rest of the content */}
      <Categories />
      <ProductGrid />

      {/* Bottom Navigation */}
      <BottomNav />
    </main>
  );
}
