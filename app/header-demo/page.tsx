"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import Header from "@/components/Header";
import HeaderPremium from "@/components/HeaderPremium";
import Logo, { LogoMinimal, LogoCircle, LogoGear } from "@/components/Logo";
import { Zap, Crown } from "lucide-react";

export default function HeaderDemoPage() {
  const [activeHeader, setActiveHeader] = useState<"basic" | "premium">(
    "basic",
  );

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#0a0a0a] via-[#0f0f0f] to-[#141414]">
      {/* Active Header */}
      {activeHeader === "basic" ? <Header /> : <HeaderPremium />}

      {/* Header Selector */}
      <div className="fixed top-20 left-1/2 -translate-x-1/2 z-40">
        <div className="glass-strong rounded-2xl p-2 backdrop-blur-xl border border-white/10 shadow-2xl">
          <div className="flex gap-2">
            <motion.button
              whileTap={{ scale: 0.95 }}
              onClick={() => setActiveHeader("basic")}
              className={`px-4 py-2 rounded-xl font-semibold text-sm transition-all touch-target ${
                activeHeader === "basic"
                  ? "bg-primary text-primary-foreground shadow-lg"
                  : "hover:bg-white/5"
              }`}
            >
              <div className="flex items-center gap-2">
                <Zap className="w-4 h-4" />
                <span>Basic</span>
              </div>
            </motion.button>
            <motion.button
              whileTap={{ scale: 0.95 }}
              onClick={() => setActiveHeader("premium")}
              className={`px-4 py-2 rounded-xl font-semibold text-sm transition-all touch-target ${
                activeHeader === "premium"
                  ? "bg-primary text-primary-foreground shadow-lg"
                  : "hover:bg-white/5"
              }`}
            >
              <div className="flex items-center gap-2">
                <Crown className="w-4 h-4" />
                <span>Premium</span>
              </div>
            </motion.button>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="pt-32 px-6 pb-20">
        {/* Logo Showcase */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-12"
        >
          <h2 className="text-2xl font-bold mb-6">Logo Variations</h2>

          <div className="space-y-8">
            {/* Main Logo */}
            <div className="glass rounded-2xl p-6">
              <p className="text-sm text-muted-foreground mb-4">
                Main Logo (Animated)
              </p>
              <Logo size="lg" animated={true} showText={true} />
            </div>

            {/* Logo Sizes */}
            <div className="glass rounded-2xl p-6">
              <p className="text-sm text-muted-foreground mb-4">Sizes</p>
              <div className="flex items-end gap-6">
                <div>
                  <p className="text-xs text-muted-foreground mb-2">Small</p>
                  <Logo size="sm" animated={false} />
                </div>
                <div>
                  <p className="text-xs text-muted-foreground mb-2">Medium</p>
                  <Logo size="md" animated={false} />
                </div>
                <div>
                  <p className="text-xs text-muted-foreground mb-2">Large</p>
                  <Logo size="lg" animated={false} />
                </div>
              </div>
            </div>

            {/* Alternative Logos */}
            <div className="glass rounded-2xl p-6">
              <p className="text-sm text-muted-foreground mb-4">
                Alternative Designs
              </p>
              <div className="flex items-center gap-6">
                <div>
                  <p className="text-xs text-muted-foreground mb-2">Minimal</p>
                  <LogoMinimal size="md" />
                </div>
                <div>
                  <p className="text-xs text-muted-foreground mb-2">Circle</p>
                  <LogoCircle size="md" />
                </div>
                <div>
                  <p className="text-xs text-muted-foreground mb-2">Gear</p>
                  <LogoGear size="md" />
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Header Features */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="mb-12"
        >
          <h2 className="text-2xl font-bold mb-6">Header Features</h2>

          <div className="grid gap-4">
            {[
              {
                title: "Sticky Position",
                description: "Header остается видимым при скролле",
              },
              {
                title: "Glassmorphism",
                description: "Blur эффект и прозрачность фона",
              },
              {
                title: "Scroll Effects",
                description: "Анимация opacity и blur при скролле",
              },
              {
                title: "Touch-Friendly",
                description: "Кнопки минимум 44x44px",
              },
              {
                title: "Badge Counters",
                description: "Счетчики на корзине и избранном",
              },
              {
                title: "Slide Menu",
                description: "Плавное выдвижное меню справа",
              },
            ].map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.3 + index * 0.05 }}
                className="glass rounded-xl p-4"
              >
                <h3 className="font-bold mb-1">{feature.title}</h3>
                <p className="text-sm text-muted-foreground">
                  {feature.description}
                </p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Comparison */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
        >
          <h2 className="text-2xl font-bold mb-6">Comparison</h2>

          <div className="glass rounded-2xl p-6">
            <div className="space-y-4">
              <div className="flex justify-between items-center pb-4 border-b border-white/10">
                <span className="font-semibold">Feature</span>
                <div className="flex gap-8">
                  <span className="text-sm font-semibold w-16 text-center">
                    Basic
                  </span>
                  <span className="text-sm font-semibold w-16 text-center">
                    Premium
                  </span>
                </div>
              </div>

              {[
                { feature: "Animated Logo", basic: false, premium: true },
                { feature: "Search Overlay", basic: false, premium: true },
                { feature: "User Profile", basic: false, premium: true },
                { feature: "Favorites Badge", basic: false, premium: true },
                { feature: "Scroll Effects", basic: true, premium: true },
                { feature: "Glassmorphism", basic: true, premium: true },
                { feature: "Slide Menu", basic: true, premium: true },
              ].map((item, index) => (
                <div key={index} className="flex justify-between items-center">
                  <span className="text-sm">{item.feature}</span>
                  <div className="flex gap-8">
                    <span className="w-16 text-center">
                      {item.basic ? "✅" : "❌"}
                    </span>
                    <span className="w-16 text-center">
                      {item.premium ? "✅" : "❌"}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Scroll Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
          className="mt-12 text-center"
        >
          <p className="text-sm text-muted-foreground mb-4">
            Прокрутите вниз чтобы увидеть scroll эффекты
          </p>
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="inline-block"
          >
            <svg
              className="w-6 h-6 text-primary mx-auto"
              fill="none"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path d="M19 14l-7 7m0 0l-7-7m7 7V3"></path>
            </svg>
          </motion.div>
        </motion.div>

        {/* Spacer for scroll demo */}
        <div className="h-[100vh]" />
      </div>
    </div>
  );
}
