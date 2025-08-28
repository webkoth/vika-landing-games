"use client";

import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { ContactForm } from "@/components/ContactForm";
import { ThemeToggle } from "@/components/theme-toggle";
import { Menu, X } from "lucide-react";

export function Navigation() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { href: "#games", label: "Игры" },
    { href: "#about", label: "Обо мне" },
    { href: "#testimonials", label: "Отзывы" },
    { href: "#faq", label: "Вопросы" },
  ];

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-background/95 backdrop-blur-md shadow-lg"
          : "bg-transparent"
      }`}
    >
      <div className="container mx-auto px-4 py-4">
        <div className="flex justify-between items-center">
          <div
            className={`text-2xl font-bold transition-colors ${
              scrolled ? "text-primary" : "text-white"
            }`}
          >
            Виктория Психолог
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-4">
            {navLinks.map((link) => (
              <Button
                key={link.href}
                variant="ghost"
                className={scrolled ? "" : "text-white hover:bg-white/10"}
                onClick={() => {
                  document
                    .querySelector(link.href)
                    ?.scrollIntoView({ behavior: "smooth" });
                }}
              >
                {link.label}
              </Button>
            ))}
            <ThemeToggle />
            <ContactForm
              buttonText="Записаться"
              buttonClassName={
                scrolled
                  ? "bg-primary text-primary-foreground hover:bg-primary/90"
                  : "bg-white text-primary hover:bg-white/90"
              }
            />
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? (
              <X
                className={`h-6 w-6 ${scrolled ? "text-foreground" : "text-white"}`}
              />
            ) : (
              <Menu
                className={`h-6 w-6 ${scrolled ? "text-foreground" : "text-white"}`}
              />
            )}
          </button>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden mt-4 pb-4 space-y-2">
            {navLinks.map((link) => (
              <Button
                key={link.href}
                variant="ghost"
                className="w-full justify-start"
                onClick={() => {
                  document
                    .querySelector(link.href)
                    ?.scrollIntoView({ behavior: "smooth" });
                  setMobileMenuOpen(false);
                }}
              >
                {link.label}
              </Button>
            ))}
            <ContactForm
              buttonText="Записаться"
              buttonClassName="w-full bg-primary text-primary-foreground hover:bg-primary/90"
            />
          </div>
        )}
      </div>
    </nav>
  );
}
