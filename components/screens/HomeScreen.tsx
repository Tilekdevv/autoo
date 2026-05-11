"use client";

import PremiumBannerSlider from "@/components/PremiumBannerSlider";
import Categories from "@/components/Categories";
import CarSearch from "@/components/CarSearch";
import FilterBar from "@/components/FilterBar";
import ProductGrid from "@/components/ProductGrid";
import Brands from "@/components/Brands";
import { CompactPromoBanners } from "@/components/PromoBanners";
import PromoBanners from "@/components/PromoBanners";
import { motion } from "framer-motion";
import { Search } from "lucide-react";
import { useState } from "react";
import { useApp } from "@/contexts/AppContext";

export default function HomeScreen() {
  const [searchFocused, setSearchFocused] = useState(false);
  const { setActiveScreen, setSearchQuery } = useApp();

  const handleSearchClick = () => {
    setActiveScreen("search");
  };

  return (
    <div className="space-y-6">
      {/* Premium Banner Slider */}
      <PremiumBannerSlider />

      {/* Search Input */}
      <section className="px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          onClick={handleSearchClick}
        >
          <div
            className={`glass-strong rounded-2xl p-1.5 backdrop-blur-xl transition-all duration-300 cursor-pointer ${
              searchFocused
                ? "ring-2 ring-primary/50 shadow-2xl shadow-primary/20"
                : ""
            }`}
          >
            <div className="flex items-center gap-3 px-4 py-4">
              <Search className="w-5 h-5 flex-shrink-0 text-muted-foreground" />
              <span className="text-sm text-muted-foreground">
                Найти запчасть по артикулу или названию...
              </span>
            </div>
          </div>
        </motion.div>
      </section>

      {/* Categories */}
      <Categories />

      {/* Car Search */}
      <CarSearch />

      {/* Compact Promo Banners */}
      <CompactPromoBanners />

      {/* Brands */}
      <Brands />

      {/* Divider */}
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        className="px-4 py-4"
      >
        <div className="h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
      </motion.div>

      {/* Promo Banners */}
      <PromoBanners />

      {/* Divider */}
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        className="px-4 py-4"
      >
        <div className="h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
      </motion.div>

      {/* Filter Bar */}
      <FilterBar />

      {/* Product Grid */}
      <ProductGrid />
    </div>
  );
}
