"use client";

import HeroModern from "@/components/HeroModern";
import Categories from "@/components/Categories";
import CarSearch from "@/components/CarSearch";
import FilterBar from "@/components/FilterBar";
import ProductGrid from "@/components/ProductGrid";
import Brands from "@/components/Brands";
import Footer from "@/components/Footer";
import BottomNav from "@/components/BottomNav";
import { motion } from "framer-motion";

export default function Home() {
  return (
    <main className="min-h-screen pb-20">
      {/* Modern Hero Section */}
      <HeroModern />

      {/* Categories */}
      <Categories />

      {/* Car Search */}
      <CarSearch />

      {/* Brands */}
      <Brands />

      {/* Divider */}
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        className="px-4 py-8"
      >
        <div className="h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
      </motion.div>

      {/* Filter Bar */}
      <FilterBar />

      {/* Product Grid */}
      <ProductGrid />

      {/* Footer */}
      <Footer />

      {/* Bottom Navigation */}
      <BottomNav />
    </main>
  );
}
