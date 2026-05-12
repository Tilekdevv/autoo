"use client";

import { motion, AnimatePresence } from "framer-motion";
import {
  X,
  Plus,
  Minus,
  Trash2,
  ShoppingBag,
  CheckCircle2,
} from "lucide-react";
import { useApp } from "@/contexts/AppContext";
import Image from "next/image";
import { useState } from "react";

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function CartDrawer({ isOpen, onClose }: CartDrawerProps) {
  const { cart, updateQuantity, removeFromCart, cartTotal, cartCount } =
    useApp();
  const [showSuccess, setShowSuccess] = useState(false);

  const handleCheckout = () => {
    // Показываем success modal
    setShowSuccess(true);

    // Через 2 секунды очищаем корзину и закрываем
    setTimeout(() => {
      // Очищаем все товары
      cart.forEach((item) => removeFromCart(item.id));
      setShowSuccess(false);
      onClose();
    }, 2000);
  };

  return (
    <>
      {/* Backdrop */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50"
          />
        )}
      </AnimatePresence>

      {/* Drawer */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ y: "100%" }}
            animate={{ y: 0 }}
            exit={{ y: "100%" }}
            transition={{ type: "spring", stiffness: 400, damping: 40 }}
            className="fixed bottom-0 left-0 right-0 z-50 max-h-[90vh] flex flex-col"
          >
            {/* Drawer Container */}
            <div className="glass-strong backdrop-blur-xl border-t-2 border-white/20 rounded-t-3xl shadow-2xl overflow-hidden flex flex-col h-full">
              {/* Handle Bar */}
              <div className="flex justify-center pt-3 pb-2">
                <div className="w-12 h-1.5 bg-white/30 rounded-full" />
              </div>

              {/* Header */}
              <div className="flex items-center justify-between px-6 py-4 border-b border-white/10">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
                    <ShoppingBag className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <h2 className="text-xl font-black">Корзина</h2>
                    <p className="text-xs text-muted-foreground">
                      {cartCount}{" "}
                      {cartCount === 1
                        ? "товар"
                        : cartCount < 5
                          ? "товара"
                          : "товаров"}
                    </p>
                  </div>
                </div>
                <motion.button
                  whileHover={{ scale: 1.05, rotate: 90 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={onClose}
                  className="w-10 h-10 rounded-xl glass hover:bg-white/10 flex items-center justify-center transition-colors"
                >
                  <X className="w-5 h-5" />
                </motion.button>
              </div>

              {/* Cart Items */}
              <div className="flex-1 overflow-y-auto px-6 py-4 space-y-3">
                {cart.length === 0 ? (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="flex flex-col items-center justify-center py-12 text-center"
                  >
                    <div className="w-20 h-20 rounded-full bg-white/5 flex items-center justify-center mb-4">
                      <ShoppingBag className="w-10 h-10 text-muted-foreground" />
                    </div>
                    <h3 className="text-lg font-bold mb-2">Корзина пуста</h3>
                    <p className="text-sm text-muted-foreground">
                      Добавьте товары для оформления заказа
                    </p>
                  </motion.div>
                ) : (
                  cart.map((item, index) => (
                    <motion.div
                      key={item.id}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: 20 }}
                      transition={{ delay: index * 0.05 }}
                      className="glass rounded-2xl p-3 border border-white/10"
                    >
                      <div className="flex gap-3">
                        {/* Product Image */}
                        <div className="relative w-20 h-20 rounded-xl overflow-hidden bg-white/5 flex-shrink-0">
                          <Image
                            src={item.image}
                            alt={item.name}
                            fill
                            className="object-cover"
                          />
                        </div>

                        {/* Product Info */}
                        <div className="flex-1 min-w-0">
                          <h3 className="font-bold text-sm line-clamp-2 leading-tight mb-1">
                            {item.name}
                          </h3>
                          <p className="text-xs text-muted-foreground mb-2">
                            {item.brand}
                          </p>
                          <div className="flex items-center justify-between">
                            <span className="text-lg font-black text-primary">
                              {item.price.toLocaleString()} с
                            </span>

                            {/* Quantity Controls */}
                            <div className="flex items-center gap-2">
                              <motion.button
                                whileTap={{ scale: 0.9 }}
                                onClick={() =>
                                  updateQuantity(item.id, item.quantity - 1)
                                }
                                className="w-8 h-8 rounded-lg glass hover:bg-white/10 flex items-center justify-center transition-colors"
                              >
                                <Minus className="w-4 h-4" />
                              </motion.button>
                              <span className="w-8 text-center font-bold">
                                {item.quantity}
                              </span>
                              <motion.button
                                whileTap={{ scale: 0.9 }}
                                onClick={() =>
                                  updateQuantity(item.id, item.quantity + 1)
                                }
                                className="w-8 h-8 rounded-lg bg-primary/10 hover:bg-primary/20 text-primary flex items-center justify-center transition-colors"
                              >
                                <Plus className="w-4 h-4" />
                              </motion.button>
                            </div>
                          </div>
                        </div>

                        {/* Delete Button */}
                        <motion.button
                          whileHover={{ scale: 1.05 }}
                          whileTap={{ scale: 0.95 }}
                          onClick={() => removeFromCart(item.id)}
                          className="w-9 h-9 rounded-xl glass hover:bg-red-500/10 hover:text-red-500 flex items-center justify-center transition-colors flex-shrink-0"
                        >
                          <Trash2 className="w-4 h-4" />
                        </motion.button>
                      </div>

                      {/* Item Total */}
                      {item.quantity > 1 && (
                        <div className="mt-2 pt-2 border-t border-white/10 flex justify-between text-xs">
                          <span className="text-muted-foreground">
                            Итого за товар:
                          </span>
                          <span className="font-bold">
                            {(item.price * item.quantity).toLocaleString()} с
                          </span>
                        </div>
                      )}
                    </motion.div>
                  ))
                )}
              </div>

              {/* Footer */}
              {cart.length > 0 && (
                <div className="border-t border-white/10 px-6 py-4 space-y-4 bg-gradient-to-t from-background/50 to-transparent backdrop-blur-xl">
                  {/* Total */}
                  <div className="glass rounded-2xl p-4 border border-primary/20">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm text-muted-foreground">
                        Товары ({cartCount}):
                      </span>
                      <span className="font-semibold">
                        {cartTotal.toLocaleString()} с
                      </span>
                    </div>
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm text-muted-foreground">
                        Доставка:
                      </span>
                      <span className="font-semibold text-green-500">
                        Бесплатно
                      </span>
                    </div>
                    <div className="pt-2 border-t border-white/10 flex items-center justify-between">
                      <span className="text-lg font-bold">Итого:</span>
                      <span className="text-2xl font-black bg-gradient-to-r from-primary via-yellow-400 to-primary bg-clip-text text-transparent">
                        {cartTotal.toLocaleString()} с
                      </span>
                    </div>
                  </div>

                  {/* Checkout Button */}
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={handleCheckout}
                    className="relative w-full rounded-2xl py-5 font-bold text-lg overflow-hidden shadow-xl group"
                  >
                    <div className="absolute inset-0 bg-gradient-to-r from-primary via-yellow-400 to-primary" />
                    <div className="absolute inset-0 bg-gradient-to-r from-primary via-yellow-400 to-primary opacity-0 group-hover:opacity-100 blur-xl transition-opacity" />
                    <span className="relative text-primary-foreground flex items-center justify-center gap-2">
                      <ShoppingBag className="w-5 h-5" />
                      Оформить заказ
                    </span>
                  </motion.button>
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Success Modal */}
      <AnimatePresence>
        {showSuccess && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[60] flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ scale: 0, rotate: -180 }}
              animate={{ scale: 1, rotate: 0 }}
              exit={{ scale: 0, rotate: 180 }}
              transition={{ type: "spring", stiffness: 400, damping: 25 }}
              className="relative"
            >
              {/* Glow */}
              <div className="absolute inset-0 bg-green-500/30 rounded-3xl blur-3xl" />

              {/* Modal */}
              <div className="relative glass-strong backdrop-blur-xl border-2 border-green-500/30 rounded-3xl p-8 text-center max-w-sm">
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: 0.2, type: "spring", stiffness: 400 }}
                  className="w-20 h-20 mx-auto mb-4 rounded-full bg-green-500/10 flex items-center justify-center"
                >
                  <CheckCircle2 className="w-12 h-12 text-green-500" />
                </motion.div>
                <motion.h3
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 }}
                  className="text-2xl font-black mb-2"
                >
                  Заказ отправлен!
                </motion.h3>
                <motion.p
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4 }}
                  className="text-sm text-muted-foreground"
                >
                  Мы свяжемся с вами в ближайшее время
                </motion.p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
