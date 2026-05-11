"use client";

import { motion } from "framer-motion";
import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import PremiumBannerSlider, {
  CompactBannerSlider,
} from "@/components/PremiumBannerSlider";

export default function SliderDemo() {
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
            <h1 className="text-lg font-black">Premium Banner Slider</h1>
            <p className="text-xs text-white/60">Демонстрация слайдера</p>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="pt-6 space-y-8">
        {/* Full Slider Section */}
        <div>
          <div className="px-4 mb-4">
            <h2 className="text-xl font-black mb-1">Full Banner Slider</h2>
            <p className="text-sm text-white/60">
              Полноразмерный слайдер с реалистичными изображениями
            </p>
          </div>
          <PremiumBannerSlider />
        </div>

        {/* Divider */}
        <div className="px-4">
          <div className="h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
        </div>

        {/* Compact Slider Section */}
        <div>
          <div className="px-4 mb-4">
            <h2 className="text-xl font-black mb-1">Compact Slider</h2>
            <p className="text-sm text-white/60">Компактная версия слайдера</p>
          </div>
          <CompactBannerSlider />
        </div>

        {/* Features List */}
        <div className="px-4 pb-8">
          <div className="glass rounded-3xl p-6">
            <h3 className="text-lg font-black mb-4">Особенности слайдера</h3>
            <ul className="space-y-3 text-sm">
              {[
                "🎨 Реалистичные automotive изображения",
                "🌊 Smooth transition анимации",
                "👆 Swipe support для мобильных",
                "⚡ Автоматическое переключение (3 сек)",
                "🔄 Infinite loop",
                "📍 Pagination dots",
                "🎭 Parallax эффекты",
                "💎 Glassmorphism overlay",
                "🌟 Premium градиенты",
                "✨ Shine эффекты",
                "🎯 Touch-friendly",
                "📱 Mobile-first дизайн",
                "🔥 Cinematic atmosphere",
                "💫 Smooth spring animations",
                "🎬 60 FPS производительность",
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

          {/* Technical Details */}
          <div className="glass rounded-3xl p-6 mt-4">
            <h3 className="text-lg font-black mb-4">Технические детали</h3>
            <div className="space-y-4 text-sm">
              <div>
                <h4 className="font-bold text-primary mb-2">Изображения</h4>
                <ul className="space-y-1 text-white/70">
                  <li>• High-quality Unsplash фото</li>
                  <li>• Реалистичные automotive сцены</li>
                  <li>• Оптимизированы для web (800px, 90% quality)</li>
                  <li>• Cinematic композиция</li>
                </ul>
              </div>

              <div>
                <h4 className="font-bold text-primary mb-2">Анимации</h4>
                <ul className="space-y-1 text-white/70">
                  <li>• Spring transitions (stiffness: 300, damping: 30)</li>
                  <li>• Drag gesture с elastic эффектом</li>
                  <li>• Parallax scale эффект</li>
                  <li>• Shine animation (2s loop)</li>
                  <li>• Pulse glow эффекты</li>
                </ul>
              </div>

              <div>
                <h4 className="font-bold text-primary mb-2">Интерактивность</h4>
                <ul className="space-y-1 text-white/70">
                  <li>• Swipe left/right для навигации</li>
                  <li>• Tap на dots для прямого перехода</li>
                  <li>• Auto-play с 3 секундным интервалом</li>
                  <li>• Drag threshold: 50px</li>
                </ul>
              </div>

              <div>
                <h4 className="font-bold text-primary mb-2">
                  Производительность
                </h4>
                <ul className="space-y-1 text-white/70">
                  <li>• GPU-accelerated transforms</li>
                  <li>• Optimized re-renders</li>
                  <li>• Lazy image loading</li>
                  <li>• 60 FPS animations</li>
                </ul>
              </div>
            </div>
          </div>

          {/* Usage Example */}
          <div className="glass rounded-3xl p-6 mt-4">
            <h3 className="text-lg font-black mb-4">Использование</h3>
            <div className="bg-black/40 rounded-xl p-4 font-mono text-xs overflow-x-auto">
              <pre className="text-primary">
                {`import PremiumBannerSlider from "@/components/PremiumBannerSlider";

export default function Page() {
  return (
    <main>
      <Header />
      <PremiumBannerSlider />
      <SearchInput />
      <Categories />
      {/* ... */}
    </main>
  );
}`}
              </pre>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
