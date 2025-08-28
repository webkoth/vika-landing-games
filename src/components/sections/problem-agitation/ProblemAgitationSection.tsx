"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { CheckCircle2, Circle, AlertTriangle, Heart } from "lucide-react";
import { CHECKLIST_ITEMS, getChecklistResult } from "@/lib/constants/checklist";

export function ProblemAgitationSection() {
  const [selectedItems, setSelectedItems] = useState<Set<string>>(new Set());
  const [showResult, setShowResult] = useState(false);

  const handleItemToggle = (itemId: string) => {
    const newSelected = new Set(selectedItems);
    if (newSelected.has(itemId)) {
      newSelected.delete(itemId);
    } else {
      newSelected.add(itemId);
    }
    setSelectedItems(newSelected);

    // Показать результат если выбрано 3+ пунктов
    setShowResult(newSelected.size >= 3);
  };

  const selectedCount = selectedItems.size;
  const result = getChecklistResult(selectedCount);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        duration: 0.5,
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.4 },
    },
  };

  const resultVariants = {
    hidden: { opacity: 0, scale: 0.9, y: 20 },
    visible: {
      opacity: 1,
      scale: 1,
      y: 0,
      transition: {
        duration: 0.5,
        ease: "easeOut" as const,
      },
    },
  };

  return (
    <section id="agitation" className="py-20 relative overflow-hidden">
      {/* Background pattern */}
      <div className="absolute inset-0">
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-5"
          style={{
            backgroundImage: `url('https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80')`,
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-br from-destructive/5 via-transparent to-primary/5" />
      </div>

      <div className="relative z-10 container mx-auto px-4">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          className="text-center mb-12"
        >
          <motion.div variants={itemVariants} className="mb-6">
            <Badge
              variant="outline"
              className="glassmorphism text-destructive border-destructive/30 px-4 py-2"
            >
              <AlertTriangle className="w-4 h-4 mr-2" />
              Честная самодиагностика
            </Badge>
          </motion.div>

          <motion.h2
            variants={itemVariants}
            className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6"
          >
            Узнаёте себя?
          </motion.h2>

          <motion.p
            variants={itemVariants}
            className="text-xl text-muted-foreground max-w-3xl mx-auto mb-8"
          >
            Отметьте ситуации, которые откликаются. Будьте честны с собой — это
            первый шаг к изменениям.
          </motion.p>

          {/* Progress indicator */}
          <motion.div variants={itemVariants} className="max-w-md mx-auto mb-8">
            <div className="flex justify-between text-sm text-muted-foreground mb-2">
              <span>Выбрано: {selectedCount}</span>
              <span>из {CHECKLIST_ITEMS.length}</span>
            </div>
            <div className="w-full bg-muted rounded-full h-2">
              <motion.div
                className="gradient-primary h-2 rounded-full"
                initial={{ width: 0 }}
                animate={{
                  width: `${(selectedCount / CHECKLIST_ITEMS.length) * 100}%`,
                }}
                transition={{ duration: 0.3 }}
              />
            </div>
          </motion.div>
        </motion.div>

        {/* Checklist items */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-5xl mx-auto mb-12"
        >
          {CHECKLIST_ITEMS.map((item) => {
            const isSelected = selectedItems.has(item.id);

            return (
              <motion.div
                key={item.id}
                variants={itemVariants}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <Card
                  className={`cursor-pointer transition-all duration-300 glassmorphism-card ${
                    isSelected
                      ? "border-primary/50 shadow-xl ring-2 ring-primary/20"
                      : "hover:border-primary/30"
                  }`}
                  onClick={() => handleItemToggle(item.id)}
                >
                  <CardContent className="p-4 flex items-start gap-3">
                    <div className="flex-shrink-0 mt-1">
                      {isSelected ? (
                        <CheckCircle2 className="w-6 h-6 text-primary" />
                      ) : (
                        <Circle className="w-6 h-6 text-muted-foreground" />
                      )}
                    </div>
                    <div className="flex-1">
                      <p
                        className={`text-sm md:text-base leading-relaxed ${
                          isSelected
                            ? "text-primary font-medium"
                            : "text-foreground"
                        }`}
                      >
                        {item.text}
                      </p>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            );
          })}
        </motion.div>

        {/* Result card */}
        {showResult && (
          <motion.div
            variants={resultVariants}
            initial="hidden"
            animate="visible"
            className="max-w-3xl mx-auto"
          >
            <Card className="glassmorphism-card gradient-accent border-primary/20 shadow-2xl">
              <CardContent className="p-8 text-center">
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
                  className="w-16 h-16 glassmorphism rounded-full flex items-center justify-center mx-auto mb-6"
                >
                  <Heart className="w-8 h-8 text-primary" />
                </motion.div>

                <h3 className="text-2xl font-bold mb-4">
                  Ваш результат: {selectedCount}{" "}
                  {selectedCount === 1
                    ? "пункт"
                    : selectedCount < 5
                      ? "пункта"
                      : "пунктов"}
                </h3>

                <p className="text-lg text-foreground mb-6 leading-relaxed">
                  {result.message}
                </p>

                <div className="glassmorphism rounded-lg p-4 mb-6">
                  <p className="text-sm font-semibold text-primary mb-2">
                    💡 Персональная рекомендация:
                  </p>
                  <p className="text-sm text-muted-foreground">
                    {result.recommendation}
                  </p>
                </div>

                <motion.div
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <button className="gradient-primary text-primary-foreground px-8 py-3 rounded-lg font-semibold transition-all shadow-lg hover:shadow-xl">
                    Получить помощь сейчас
                  </button>
                </motion.div>
              </CardContent>
            </Card>
          </motion.div>
        )}

        {/* Bottom message */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
          className="text-center mt-12"
        >
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            <span className="font-semibold text-destructive">
              Каждый день откладывания решения
            </span>{" "}
            — это упущенные возможности для{" "}
            <span className="font-semibold text-primary">счастья</span>,{" "}
            <span className="font-semibold text-primary">любви</span> и{" "}
            <span className="font-semibold text-accent">самореализации</span>.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
