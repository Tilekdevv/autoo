"use client";

import { motion, AnimatePresence } from "framer-motion";
import { ShoppingCart, Plus, Minus, Trash2, ArrowRight } from "lucide-react";
import { useApp } from "@/contexts/AppContext";
import EmptyState from "@/components/EmptyState";
import Image from "next/image";

export default function CartScreen() {
  const { cart, updateQuantity, removeFromCart, cartTotal, cartCount } =
    useApp();

  const formatPrice = (price: number) => {
    return `${price} с`;
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="min-h-screen bg-background pb-32"
    >
      {/* Header */}
      <div className="sticky top-0 z-50 glass-strong border-b border-white/10 px-4 py-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
            <ShoppingCart className="w-5 h-5 text-primary" />
          </div>
          <div>
            <h1 className="text-lg font-bold">Корзина</h1>
            <p className="text-xs text-muted-foreground">
              {cartCount} {cartCount === 1 ? "товар" : "товаров"}
            </p>
          </div>
        </div>
      </div>

      {cart.length > 0 ? (
        <>
          {/* Cart Items */}
          <div className="px-4 py-6 space-y-4">
            <AnimatePresence mode="popLayout">
              {cart.map((item) => (
                <motion.div
                  key={item.id}
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9, x: -100 }}
                  className="glass rounded-2xl p-4"
                >
                  <div className="flex gap-4">
                    {/* Image */}
                    <div className="relative w-24 h-24 rounded-xl overflow-hidden bg-white/5 flex-shrink-0">
                      <Image
                        src={item.image}
                        alt={item.name}
                        fill
                        className="object-cover"
                      />
                    </div>

                    {/* Info */}
                    <div className="flex-1 min-w-0">
                      <h3 className="font-semibold text-sm mb-1 line-clamp-2">
                        {item.name}
                      </h3>
                      <p className="text-xs text-muted-foreground mb-2">
                        {item.brand} • {item.article}
                      </p>
                      <div className="flex items-center justify-between">
                        <span className="text-lg font-bold text-primary">
                          {formatPrice(item.price * item.quantity)}
                        </span>
                        <div className="flex items-center gap-2">
                          <button
                            onClick={() =>
                              updateQuantity(item.id, item.quantity - 1)
                            }
                            className="w-8 h-8 rounded-lg bg-white/5 hover:bg-white/10 flex items-center justify-center transition-colors"
                          >
                            <Minus className="w-4 h-4" />
                          </button>
                          <span className="w-8 text-center font-semibold">
                            {item.quantity}
                          </span>
                          <button
                            onClick={() =>
                              updateQuantity(item.id, item.quantity + 1)
                            }
                            className="w-8 h-8 rounded-lg bg-primary/10 hover:bg-primary/20 text-primary flex items-center justify-center transition-colors"
                          >
                            <Plus className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    </div>

                    {/* Delete Button */}
                    <button
                      onClick={() => removeFromCart(item.id)}
                      className="self-start p-2 rounded-lg hover:bg-red-500/10 text-red-500 transition-colors"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>

          {/* Bottom Summary */}
          <div className="fixed bottom-20 left-0 right-0 z-40 glass-strong border-t border-white/10 px-4 py-4">
            <div className="space-y-3">
              {/* Summary */}
              <div className="flex items-center justify-between text-sm">
                <span className="text-muted-foreground">
                  Товары ({cartCount})
                </span>
                <span className="font-semibold">{formatPrice(cartTotal)}</span>
              </div>
              <div className="flex items-center justify-between text-sm">
                <span className="text-muted-foreground">Доставка</span>
                <span className="font-semibold text-green-500">Бесплатно</span>
              </div>
              <div className="h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
              <div className="flex items-center justify-between">
                <span className="text-lg font-bold">Итого</span>
                <span className="text-2xl font-bold text-primary">
                  {formatPrice(cartTotal)}
                </span>
              </div>

              {/* Checkout Button */}
              <motion.button
                whileTap={{ scale: 0.98 }}
                className="w-full bg-primary text-primary-foreground rounded-xl py-4 font-bold text-lg flex items-center justify-center gap-2 hover:bg-primary/90 transition-colors"
              >
                Оформить заказ
                <ArrowRight className="w-5 h-5" />
              </motion.button>
            </div>
          </div>
        </>
      ) : (
        <div className="px-4 py-12">
          <EmptyState
            icon={ShoppingCart}
            title="Корзина пуста"
            description="Добавьте товары в корзину, чтобы оформить заказ"
            actionLabel="Перейти к покупкам"
            onAction={() => {}}
          />
        </div>
      )}
    </motion.div>
  );
}
