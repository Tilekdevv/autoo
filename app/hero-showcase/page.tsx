"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import HeroModern from "@/components/HeroModern";
import HeroPremium from "@/components/HeroPremium";
import HeroLuxury from "@/components/HeroLuxury";
import { Sparkles, Crown, Zap } from "lucide-react";

const heroVersions = [
  {
    id: "modern",
    name: "Modern",
    icon: Zap,
    description: "Floating cards & smooth animations",
    component: HeroModern,
  },
  {
    id: "premium",
    name: "Premium",
    icon: Sparkles,
    description: "Advanced effects & parallax",
    component: HeroPremium,
  },
  {
    id: "luxury",
    name: "Luxury",
    icon: Crown,
    description: "3D perspective & ultra premium",
    component: HeroLuxury,
  },
];

export default function HeroShowcasePage() {
  const [activeHero, setActiveHero] = useState("modern");

  const ActiveHeroComponent =
    heroVersions.find((v) => v.id === activeHero)?.component || HeroModern;

  return (
    <div className="min-h-screen">
      {/* Hero Selector */}
      <div className="fixed top-4 left-1/2 -translate-x-1/2 z-50">
        <div className="glass-strong rounded-2xl p-2 backdrop-blur-xl border border-white/10 shadow-2xl">
          <div className="flex gap-2">
            {heroVersions.map((version) => {
              const Icon = version.icon;
              return (
                <motion.button
                  key={version.id}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setActiveHero(version.id)}
                  className={`px-4 py-3 rounded-xl font-semibold text-sm transition-all touch-target ${
                    activeHero === version.id
                      ? "bg-primary text-primary-foreground shadow-lg"
                      : "hover:bg-white/5"
                  }`}
                >
                  <div className="flex items-center gap-2">
                    <Icon className="w-4 h-4" />
                    <span className="hidden sm:inline">{version.name}</span>
                  </div>
                </motion.button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Hero Info Badge */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="fixed bottom-4 left-1/2 -translate-x-1/2 z-50"
      >
        <div className="glass-strong rounded-2xl px-6 py-3 backdrop-blur-xl border border-white/10 shadow-2xl">
          <div className="text-center">
            <p className="text-xs text-muted-foreground mb-1">
              {heroVersions.find((v) => v.id === activeHero)?.description}
            </p>
            <p className="text-sm font-bold text-primary">
              {heroVersions.find((v) => v.id === activeHero)?.name} Hero
            </p>
          </div>
        </div>
      </motion.div>

      {/* Active Hero */}
      <motion.div
        key={activeHero}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.3 }}
      >
        <ActiveHeroComponent />
      </motion.div>
    </div>
  );
}
