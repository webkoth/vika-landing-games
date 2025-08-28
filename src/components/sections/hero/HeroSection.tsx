"use client";

import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ArrowRight, Play } from "lucide-react";

export function HeroSection() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        duration: 0.5,
        staggerChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: "easeOut" as const },
    },
  };

  const floatingVariants = {
    animate: {
      y: [-10, 10, -10],
      transition: {
        duration: 4,
        repeat: Infinity,
        ease: "easeInOut" as const,
      },
    },
  };

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden px-4 sm:px-0"
    >
      {/* Background image */}
      <div className="absolute inset-0">
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-10"
          style={{
            backgroundImage: `url('https://images.unsplash.com/photo-1506905925346-21bda4d32df4?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80')`,
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-accent/5" />
      </div>

      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden">
        <motion.div
          variants={floatingVariants}
          animate="animate"
          className="absolute top-20 left-10 w-20 h-20 bg-primary/20 rounded-full opacity-30 blur-xl"
        />
        <motion.div
          variants={floatingVariants}
          animate="animate"
          transition={{ delay: 1 }}
          className="absolute top-40 right-20 w-32 h-32 bg-accent/20 rounded-full opacity-30 blur-xl"
        />
        <motion.div
          variants={floatingVariants}
          animate="animate"
          transition={{ delay: 2 }}
          className="absolute bottom-40 left-1/4 w-24 h-24 bg-primary/30 rounded-full opacity-40 blur-xl"
        />
      </div>

      <div className="relative z-10 container mx-auto text-center">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="max-w-5xl mx-auto"
        >
          {/* Badge */}
          <motion.div
            variants={itemVariants}
            className="inline-flex items-center gap-2 glassmorphism rounded-full px-3 py-2 mb-4 sm:mb-6 shadow-lg text-xs sm:text-sm"
          >
            <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
            <span className="font-medium">
              <span className="hidden sm:inline">
                15+ лет практики • 2000+ трансформаций
              </span>
              <span className="sm:hidden">15+ лет • 2000+ клиентов</span>
            </span>
          </motion.div>

          {/* Main heading with pattern interrupt */}
          <motion.h1
            variants={itemVariants}
            className="text-3xl sm:text-4xl md:text-6xl lg:text-7xl font-bold mb-4 sm:mb-6 leading-tight px-2 sm:px-0"
          >
            Когда жизнь ставит в тупик, <br className="hidden sm:block" />
            <span className="text-gradient">а традиционная терапия пугает</span>
            <motion.span
              animate={{ scale: [1, 1.1, 1] }}
              transition={{ duration: 2, repeat: Infinity, delay: 3 }}
              className="text-foreground"
            >
              ...
            </motion.span>
          </motion.h1>

          {/* Subtitle with solution */}
          <motion.p
            variants={itemVariants}
            className="text-lg sm:text-xl md:text-2xl lg:text-3xl text-muted-foreground mb-6 sm:mb-8 max-w-4xl mx-auto leading-relaxed font-light px-2 sm:px-0"
          >
            Откройте мощь{" "}
            <span className="font-semibold text-gradient">
              трансформационных игр
            </span>{" "}
            — безопасный способ найти ответы{" "}
            <span className="italic">без сопротивления психики</span>
          </motion.p>

          {/* Benefits preview */}
          <motion.div
            variants={itemVariants}
            className="flex flex-wrap justify-center gap-2 sm:gap-4 mb-8 sm:mb-12 px-2 sm:px-0"
          >
            {[
              "🎯 Результат за сессию",
              "🛡️ Безопасный формат",
              "🎮 Игра, не терапия",
            ].map((benefit, index) => (
              <motion.div
                key={index}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="glassmorphism rounded-lg px-3 sm:px-4 py-2 text-xs sm:text-sm md:text-base font-medium shadow-lg glassmorphism-hover touch-manipulation"
              >
                {benefit}
              </motion.div>
            ))}
          </motion.div>

          {/* CTA Buttons */}
          <motion.div
            variants={itemVariants}
            className="flex flex-col gap-3 sm:gap-4 justify-center items-center px-4 sm:px-0"
          >
            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="w-full sm:w-auto"
            >
              <Button
                size="lg"
                className="gradient-primary text-primary-foreground px-6 sm:px-8 py-4 rounded-lg font-semibold text-base sm:text-lg shadow-lg hover:shadow-xl transition-all duration-300 group w-full sm:w-auto min-h-[48px] touch-manipulation"
              >
                <span className="hidden sm:inline">Выбрать свою игру</span>
                <span className="sm:hidden">Выбрать игру</span>
                <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
              </Button>
            </motion.div>

            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="w-full sm:w-auto"
            >
              <Button
                variant="outline"
                size="lg"
                className="border-2 border-primary text-primary glassmorphism px-6 sm:px-8 py-4 rounded-lg font-semibold text-base sm:text-lg group glassmorphism-hover w-full sm:w-auto min-h-[48px] touch-manipulation"
              >
                <Play className="mr-2 h-5 w-5 group-hover:scale-110 transition-transform" />
                <span className="hidden sm:inline">Консультация 15 минут</span>
                <span className="sm:hidden">Консультация</span>
              </Button>
            </motion.div>
          </motion.div>

          {/* Trust indicators */}
          <motion.div
            variants={itemVariants}
            className="mt-8 sm:mt-12 text-center px-4 sm:px-0"
          >
            <p className="text-xs sm:text-sm text-muted-foreground mb-3 sm:mb-4">
              Мне доверяют
            </p>
            <div className="flex flex-wrap justify-center items-center gap-4 sm:gap-8 opacity-60">
              {[
                "Сертифицированный специалист",
                "8 методик в арсенале",
                "Гарантия результата",
              ].map((trust, index) => (
                <motion.div
                  key={index}
                  whileHover={{ opacity: 1 }}
                  className="text-xs sm:text-sm font-medium text-muted-foreground text-center"
                >
                  {trust}
                </motion.div>
              ))}
            </div>
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 2, duration: 0.5 }}
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="w-6 h-10 border-2 border-muted-foreground/50 rounded-full flex justify-center glassmorphism"
        >
          <div className="w-1 h-3 bg-primary rounded-full mt-2"></div>
        </motion.div>
      </motion.div>
    </section>
  );
}
