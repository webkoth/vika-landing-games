"use client";

import { useState, useEffect, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Menu, X, Heart, Phone, MessageCircle, Calendar } from "lucide-react";
import { ThemeToggle } from "@/components/theme-toggle";

export function Navigation() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("hero");

  const menuItems = useMemo(
    () => [
      { id: "hero", label: "Главная", href: "#hero" },
      { id: "games", label: "Игры", href: "#games" },
      { id: "authority", label: "Обо мне", href: "#authority" },
      { id: "testimonials", label: "Отзывы", href: "#testimonials" },
      { id: "faq", label: "Вопросы", href: "#faq" },
      { id: "cta", label: "Контакты", href: "#cta" },
    ],
    [],
  );

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);

      // Update active section based on scroll position
      const sections = menuItems.map((item) => item.id);
      const scrollPosition = window.scrollY + 100;

      for (let i = sections.length - 1; i >= 0; i--) {
        const section = document.getElementById(sections[i]);
        if (section && section.offsetTop <= scrollPosition) {
          setActiveSection(sections[i]);
          break;
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    handleScroll(); // Initial check

    return () => window.removeEventListener("scroll", handleScroll);
  }, [menuItems]);

  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
    setIsOpen(false);
  };

  return (
    <>
      <motion.header
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.5 }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled
            ? "bg-white/95 backdrop-blur-md shadow-lg border-b border-slate-200"
            : "bg-transparent"
        }`}
      >
        <nav className="container mx-auto px-4">
          <div className="flex items-center justify-between h-16 lg:h-20">
            {/* Logo */}
            <motion.div
              whileHover={{ scale: 1.05 }}
              className="flex items-center gap-2"
            >
              <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-indigo-600 rounded-full flex items-center justify-center">
                <Heart className="w-5 h-5 text-primary-foreground" />
              </div>
              <div className="hidden sm:block">
                <h1
                  className={`font-bold text-lg transition-colors ${
                    isScrolled ? "text-foreground" : "text-primary-foreground"
                  }`}
                >
                  Виктория
                </h1>
                <p
                  className={`text-xs transition-colors ${
                    isScrolled
                      ? "text-muted-foreground"
                      : "text-primary-foreground/70"
                  }`}
                >
                  Трансформационные игры
                </p>
              </div>
            </motion.div>

            {/* Desktop Menu */}
            <div className="hidden lg:flex items-center space-x-1">
              {menuItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => scrollToSection(item.href)}
                  className={`px-4 py-2 rounded-lg font-medium transition-all duration-200 ${
                    activeSection === item.id
                      ? isScrolled
                        ? "bg-primary text-primary-foreground"
                        : "bg-white/20 text-primary-foreground"
                      : isScrolled
                        ? "text-muted-foreground hover:text-primary hover:bg-muted"
                        : "text-primary-foreground/80 hover:text-primary-foreground hover:bg-white/10"
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>

            {/* CTA Buttons */}
            <div className="hidden lg:flex items-center gap-3">
              <ThemeToggle />
              <Button
                variant="outline"
                size="sm"
                onClick={() => scrollToSection("#cta")}
                className={`border-2 transition-colors ${
                  isScrolled
                    ? "border-primary text-primary hover:bg-muted"
                    : "border-white text-primary-foreground hover:bg-white/10"
                }`}
              >
                <MessageCircle className="w-4 h-4 mr-2" />
                Консультация
              </Button>
              <Button
                size="sm"
                onClick={() => scrollToSection("#cta")}
                className="bg-primary hover:shadow-xl text-primary-foreground"
              >
                <Calendar className="w-4 h-4 mr-2" />
                Записаться
              </Button>
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsOpen(!isOpen)}
              className={`lg:hidden w-12 h-12 rounded-lg flex items-center justify-center transition-colors touch-manipulation ${
                isScrolled
                  ? "text-muted-foreground hover:bg-muted"
                  : "text-primary-foreground hover:bg-white/10"
              }`}
              aria-label="Toggle menu"
            >
              {isOpen ? (
                <X className="w-6 h-6" />
              ) : (
                <Menu className="w-6 h-6" />
              )}
            </button>
          </div>
        </nav>
      </motion.header>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/50 z-40 lg:hidden"
              onClick={() => setIsOpen(false)}
            />

            {/* Menu Panel */}
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "tween", duration: 0.3 }}
              className="fixed top-0 right-0 h-full w-full sm:w-80 bg-white z-50 shadow-2xl lg:hidden"
            >
              <div className="p-6">
                {/* Header */}
                <div className="flex items-center justify-between mb-8">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-indigo-600 rounded-full flex items-center justify-center">
                      <Heart className="w-5 h-5 text-primary-foreground" />
                    </div>
                    <div>
                      <h2 className="font-bold text-foreground">Виктория</h2>
                      <p className="text-sm text-muted-foreground">
                        Трансформационные игры
                      </p>
                    </div>
                  </div>
                  <button
                    onClick={() => setIsOpen(false)}
                    className="w-10 h-10 rounded-lg flex items-center justify-center text-muted-foreground hover:bg-muted touch-manipulation"
                    aria-label="Close menu"
                  >
                    <X className="w-6 h-6" />
                  </button>
                </div>

                {/* Menu Items */}
                <div className="space-y-2 mb-8">
                  {menuItems.map((item, index) => (
                    <motion.button
                      key={item.id}
                      initial={{ opacity: 0, x: 50 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.1 }}
                      onClick={() => scrollToSection(item.href)}
                      className={`w-full text-left px-4 py-4 rounded-lg font-medium transition-colors touch-manipulation min-h-[48px] flex items-center ${
                        activeSection === item.id
                          ? "bg-primary text-primary-foreground"
                          : "text-foreground hover:bg-muted"
                      }`}
                    >
                      {item.label}
                    </motion.button>
                  ))}
                </div>

                {/* CTA Buttons */}
                <div className="space-y-3">
                  <Button
                    variant="outline"
                    size="lg"
                    onClick={() => scrollToSection("#cta")}
                    className="w-full border-primary text-primary hover:bg-muted min-h-[48px] touch-manipulation"
                  >
                    <MessageCircle className="w-4 h-4 mr-2" />
                    Бесплатная консультация
                  </Button>
                  <Button
                    size="lg"
                    onClick={() => scrollToSection("#cta")}
                    className="w-full bg-primary hover:shadow-xl text-primary-foreground min-h-[48px] touch-manipulation"
                  >
                    <Calendar className="w-4 h-4 mr-2" />
                    Записаться на игру
                  </Button>
                </div>

                {/* Contact Info */}
                <div className="mt-8 pt-8 border-t border-slate-200">
                  <div className="space-y-3 text-sm text-muted-foreground">
                    <div className="flex items-center gap-2">
                      <Phone className="w-4 h-4" />
                      <span>+7 (999) 123-45-67</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <MessageCircle className="w-4 h-4" />
                      <span>WhatsApp, Telegram</span>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
