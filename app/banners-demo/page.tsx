"use client";

import { motion } from "framer-motion";
import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import PromoBanners, {
  CompactPromoBanners,
  HeroPromoBanner,
} from "@/components/PromoBanners";

export default function BannersDemo() {
  return (
    <main className="min-h-screen pb-20">
      {/* Header */}
      <div className="sticky top-0 z-50 glass-strong border-b border-white/5 px-4 py-4">
        <div className="flex items-center gap-3">
          <Link href="/">
            <motion.button
              whileTap={{ scale: 0.95 }}
              className="w-10 h-10 rounded-xl glass flex items-center justify-center"
            >
              <ArrowLeft className="w-5 h-5" />
            </motion.button>
          </Link>
          <div>
            <h1 className="text-lg font-black">Premium Banners</h1>
            <p className="text-xs text-white/60">Демонстрация баннеров</p>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="pt-6 space-y-8">
        {/* Hero Banner Section */}
        <div>
          <div className="px-4 mb-4">
            <h2 className="text-xl font-black mb-1">Hero Banner</h2>
            <p className="text-sm text-white/60">
              Большой баннер с premium эффектами
            </p>
          </div>
          <HeroPromoBanner />
        </div>

        {/* Divider */}
        <div className="px-4">
          <div className="h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
        </div>

        {/* Compact Banners Section */}
        <div>
          <div className="px-4 mb-4">
            <h2 className="text-xl font-black mb-1">Compact Banners</h2>
            <p className="text-sm text-white/60">
              Компактные баннеры в сетке 3x1
            </p>
          </div>
          <CompactPromoBanners />
        </div>

        {/* Divider */}
        <div className="px-4">
          <div className="h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
        </div>

        {/* Full Banners Section */}
        <div>
          <div className="px-4 mb-4">
            <h2 className="text-xl font-black mb-1">Promo Banners</h2>
            <p className="text-sm text-white/60">
              Полноразмерные баннеры с детальной информацией
            </p>
          </div>
          <PromoBanners />
        </div>

        {/* Features List */}
        <div className="px-4 pb-8">
          <div className="glass rounded-3xl p-6">
            <h3 className="text-lg font-black mb-4">Особенности баннеров</h3>
            <ul className="space-y-3 text-sm">
              {[
                "✨ Glassmorphism эффекты",
                "🎨 Premium градиенты",
                "🌊 Плавные анимации",
                "📱 Mobile-first дизайн",
                "🎯 Touch-friendly интерфейс",
                "🔥 Современный automotive стиль",
                "💎 Luxury атмосфера",
                "⚡ Оптимизированная производительность",
              ].map((feature, index) => (
                <motion.li
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.05 }}
                  className="flex items-center gap-2"
                >
                  <span className="text-white/70">{feature}</span>
                </motion.li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </main>
  );
}
