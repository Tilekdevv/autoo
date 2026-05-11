"use client";

import { motion } from "framer-motion";
import { Phone, Mail, MapPin, Clock } from "lucide-react";

export default function Footer() {
  return (
    <footer className="px-4 py-12 pb-24 mt-8 border-t border-white/5">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="space-y-8"
      >
        <div className="space-y-4">
          <h3 className="text-2xl font-bold text-gradient">AutoParts</h3>
          <p className="text-sm text-muted-foreground">
            Оригинальные автозапчасти премиум качества для вашего автомобиля
          </p>
        </div>

        <div className="space-y-3">
          <div className="flex items-center gap-3 text-sm">
            <div className="w-10 h-10 rounded-xl glass flex items-center justify-center flex-shrink-0">
              <Phone className="w-4 h-4 text-primary" />
            </div>
            <div>
              <p className="text-muted-foreground text-xs">Телефон</p>
              <p className="font-medium">+7 (999) 123-45-67</p>
            </div>
          </div>

          <div className="flex items-center gap-3 text-sm">
            <div className="w-10 h-10 rounded-xl glass flex items-center justify-center flex-shrink-0">
              <Mail className="w-4 h-4 text-primary" />
            </div>
            <div>
              <p className="text-muted-foreground text-xs">Email</p>
              <p className="font-medium">info@autoparts.ru</p>
            </div>
          </div>

          <div className="flex items-center gap-3 text-sm">
            <div className="w-10 h-10 rounded-xl glass flex items-center justify-center flex-shrink-0">
              <MapPin className="w-4 h-4 text-primary" />
            </div>
            <div>
              <p className="text-muted-foreground text-xs">Адрес</p>
              <p className="font-medium">Москва, ул. Автомобильная, 1</p>
            </div>
          </div>

          <div className="flex items-center gap-3 text-sm">
            <div className="w-10 h-10 rounded-xl glass flex items-center justify-center flex-shrink-0">
              <Clock className="w-4 h-4 text-primary" />
            </div>
            <div>
              <p className="text-muted-foreground text-xs">Режим работы</p>
              <p className="font-medium">Пн-Вс: 9:00 - 21:00</p>
            </div>
          </div>
        </div>

        <div className="pt-6 border-t border-white/5">
          <p className="text-xs text-center text-muted-foreground">
            © 2026 AutoParts. Все права защищены.
          </p>
        </div>
      </motion.div>
    </footer>
  );
}
