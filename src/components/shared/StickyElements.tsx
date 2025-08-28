"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import {
  Calendar,
  MessageCircle,
  Phone,
  X,
  ArrowUp,
  Sparkles,
} from "lucide-react";

export function StickyElements() {
  const [isVisible, setIsVisible] = useState(false);
  const [showScrollTop, setShowScrollTop] = useState(false);
  const [isCtaMinimized, setIsCtaMinimized] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY;
      const windowHeight = window.innerHeight;

      // Show sticky CTA after scrolling past hero section
      setIsVisible(scrollPosition > windowHeight * 0.8);

      // Show scroll to top after scrolling 500px
      setShowScrollTop(scrollPosition > 500);
    };

    window.addEventListener("scroll", handleScroll);
    handleScroll(); // Initial check

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <>
      {/* Sticky CTA Bar */}
      <AnimatePresence>
        {isVisible && (
          <motion.div
            initial={{ y: 100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 100, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className={`fixed bottom-0 left-0 right-0 z-40 transition-all duration-300 ${
              isCtaMinimized ? "translate-y-12" : "translate-y-0"
            }`}
          >
            <div className="bg-gradient-to-r from-blue-600 to-indigo-600 border-t-2 border-white/20 backdrop-blur-sm shadow-2xl">
              {!isCtaMinimized ? (
                <div className="container mx-auto px-4 py-4">
                  <div className="flex items-center justify-between">
                    {/* Message */}
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-primary-foreground/20 rounded-full flex items-center justify-center">
                        <Sparkles className="w-5 h-5 text-white" />
                      </div>
                      <div className="hidden sm:block">
                        <p className="text-white font-semibold">
                          Готовы изменить свою жизнь?
                        </p>
                        <p className="text-primary-foreground/70 text-sm">
                          Запишитесь сейчас и получите подарок!
                        </p>
                      </div>
                      <div className="sm:hidden">
                        <p className="text-white font-semibold text-sm">
                          Готовы к изменениям?
                        </p>
                      </div>
                    </div>

                    {/* Buttons */}
                    <div className="flex items-center gap-2">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => scrollToSection("#cta")}
                        className="border-white text-white hover:bg-primary-foreground/10 hidden sm:flex"
                      >
                        <MessageCircle className="w-4 h-4 mr-2" />
                        Консультация
                      </Button>
                      <Button
                        size="sm"
                        onClick={() => scrollToSection("#cta")}
                        className="bg-primary-foreground text-primary hover:bg-muted"
                      >
                        <Calendar className="w-4 h-4 mr-2" />
                        <span className="hidden sm:inline">Записаться</span>
                        <span className="sm:hidden">Запись</span>
                      </Button>
                      <button
                        onClick={() => setIsCtaMinimized(true)}
                        className="w-8 h-8 rounded-full bg-primary-foreground/20 flex items-center justify-center text-white hover:bg-primary-foreground/30 transition-colors ml-2"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="px-4 py-2">
                  <button
                    onClick={() => setIsCtaMinimized(false)}
                    className="w-full flex items-center justify-center gap-2 text-white hover:bg-primary-foreground/10 rounded-lg py-1 transition-colors"
                  >
                    <Sparkles className="w-4 h-4" />
                    <span className="text-sm font-medium">
                      Записаться на игру
                    </span>
                  </button>
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating Action Buttons */}
      <div className="fixed right-4 bottom-24 z-30 space-y-3">
        {/* WhatsApp */}
        <AnimatePresence>
          {isVisible && (
            <motion.a
              href="https://wa.me/79991234567"
              target="_blank"
              rel="noopener noreferrer"
              initial={{ scale: 0, rotate: 45 }}
              animate={{ scale: 1, rotate: 0 }}
              exit={{ scale: 0, rotate: 45 }}
              transition={{ delay: 0.2 }}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              className="w-14 h-14 bg-green-500 rounded-full flex items-center justify-center shadow-lg hover:shadow-xl transition-shadow group"
            >
              <MessageCircle className="w-6 h-6 text-white" />
              <div className="absolute right-full mr-3 bg-black/80 text-white text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
                WhatsApp
              </div>
            </motion.a>
          )}
        </AnimatePresence>

        {/* Telegram */}
        <AnimatePresence>
          {isVisible && (
            <motion.a
              href="https://t.me/victoria_transform"
              target="_blank"
              rel="noopener noreferrer"
              initial={{ scale: 0, rotate: 45 }}
              animate={{ scale: 1, rotate: 0 }}
              exit={{ scale: 0, rotate: 45 }}
              transition={{ delay: 0.3 }}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              className="w-14 h-14 bg-primary rounded-full flex items-center justify-center shadow-lg hover:shadow-xl transition-shadow group"
            >
              <Phone className="w-6 h-6 text-white" />
              <div className="absolute right-full mr-3 bg-black/80 text-white text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
                Telegram
              </div>
            </motion.a>
          )}
        </AnimatePresence>

        {/* Scroll to Top */}
        <AnimatePresence>
          {showScrollTop && (
            <motion.button
              onClick={scrollToTop}
              initial={{ scale: 0, rotate: 45 }}
              animate={{ scale: 1, rotate: 0 }}
              exit={{ scale: 0, rotate: 45 }}
              transition={{ delay: 0.1 }}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              className="w-12 h-12 bg-muted rounded-full flex items-center justify-center shadow-lg hover:shadow-xl transition-shadow group"
            >
              <ArrowUp className="w-5 h-5 text-white" />
              <div className="absolute right-full mr-3 bg-black/80 text-white text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
                Наверх
              </div>
            </motion.button>
          )}
        </AnimatePresence>
      </div>

      {/* Mobile-only Quick Actions */}
      <AnimatePresence>
        {isVisible && (
          <motion.div
            initial={{ y: 100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 100, opacity: 0 }}
            transition={{ duration: 0.3, delay: 0.1 }}
            className="fixed bottom-4 left-4 right-4 z-30 sm:hidden"
          >
            <div className="bg-primary-foreground rounded-2xl shadow-2xl border border-slate-200 p-4">
              <div className="grid grid-cols-2 gap-3">
                <a
                  href="https://wa.me/79991234567"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 bg-green-500 text-white rounded-xl py-3 font-semibold text-sm hover:bg-green-600 transition-colors"
                >
                  <MessageCircle className="w-4 h-4" />
                  WhatsApp
                </a>
                <a
                  href="tel:+79991234567"
                  className="flex items-center justify-center gap-2 bg-primary text-white rounded-xl py-3 font-semibold text-sm hover:shadow-xl transition-colors"
                >
                  <Phone className="w-4 h-4" />
                  Звонок
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
