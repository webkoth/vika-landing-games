"use client";

import { useState, useMemo } from "react";
import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import {
  Search,
  Shield,
  HelpCircle,
  CheckCircle2,
  Lightbulb,
  MessageCircle,
} from "lucide-react";
import {
  FAQ_ITEMS,
  FAQ_CATEGORIES,
  POPULAR_FAQ_IDS,
} from "@/lib/constants/faq";

export function FAQSection() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string>("all");

  const filteredFAQs = useMemo(() => {
    let filtered = FAQ_ITEMS;

    // Filter by category
    if (selectedCategory !== "all") {
      filtered = filtered.filter((item) => item.category === selectedCategory);
    }

    // Filter by search query
    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase();
      filtered = filtered.filter(
        (item) =>
          item.question.toLowerCase().includes(query) ||
          item.answer.toLowerCase().includes(query),
      );
    }

    return filtered;
  }, [searchQuery, selectedCategory]);

  const popularFAQs = FAQ_ITEMS.filter((item) =>
    POPULAR_FAQ_IDS.includes(item.id),
  );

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
      transition: { duration: 0.5 },
    },
  };

  const categoryIcons = {
    method: Lightbulb,
    process: MessageCircle,
    results: CheckCircle2,
    practical: HelpCircle,
  };

  return (
    <section id="faq" className="py-20 relative overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-32 right-10 w-36 h-36 bg-primary/10 rounded-full opacity-40 blur-xl" />
        <div className="absolute bottom-32 left-20 w-28 h-28 bg-accent/20 rounded-full opacity-30 blur-xl" />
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
              className="glassmorphism border-primary/30 px-4 py-2"
            >
              <HelpCircle className="w-4 h-4 mr-2" />
              Честные ответы
            </Badge>
          </motion.div>

          <motion.h2
            variants={itemVariants}
            className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6"
          >
            <span className="text-gradient">Развеиваем сомнения</span>
          </motion.h2>

          <motion.p
            variants={itemVariants}
            className="text-xl text-muted-foreground max-w-3xl mx-auto"
          >
            Все ваши вопросы и возражения я слышала множество раз. Вот честные
            ответы на самые важные из них.
          </motion.p>
        </motion.div>

        {/* Search and filters */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.5 }}
          className="max-w-4xl mx-auto mb-12"
        >
          <div className="glassmorphism rounded-xl p-6">
            {/* Search */}
            <div className="relative mb-6">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
              <Input
                placeholder="Поиск по вопросам и ответам..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10 h-12 text-base"
              />
            </div>

            {/* Category filters */}
            <div>
              <p className="text-sm font-semibold mb-3">Категории:</p>
              <div className="flex flex-wrap gap-2">
                <button
                  onClick={() => setSelectedCategory("all")}
                  className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-colors ${
                    selectedCategory === "all"
                      ? "gradient-primary text-primary-foreground"
                      : "glassmorphism text-muted-foreground hover:bg-muted"
                  }`}
                >
                  Все вопросы
                </button>
                {Object.entries(FAQ_CATEGORIES).map(([key, label]) => {
                  const IconComponent =
                    categoryIcons[key as keyof typeof categoryIcons];
                  return (
                    <button
                      key={key}
                      onClick={() => setSelectedCategory(key)}
                      className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-colors flex items-center gap-1.5 ${
                        selectedCategory === key
                          ? "gradient-primary text-primary-foreground"
                          : "glassmorphism text-muted-foreground hover:bg-muted"
                      }`}
                    >
                      <IconComponent className="w-3.5 h-3.5" />
                      {label}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Results counter */}
            <div className="mt-4 text-center">
              <span className="text-sm text-muted-foreground">
                {searchQuery || selectedCategory !== "all" ? (
                  <>
                    Найдено:{" "}
                    <span className="font-semibold text-primary">
                      {filteredFAQs.length}
                    </span>{" "}
                    {filteredFAQs.length === 1
                      ? "вопрос"
                      : filteredFAQs.length < 5
                        ? "вопроса"
                        : "вопросов"}
                  </>
                ) : (
                  <>
                    Всего вопросов:{" "}
                    <span className="font-semibold text-primary">
                      {FAQ_ITEMS.length}
                    </span>
                  </>
                )}
              </span>
            </div>
          </div>
        </motion.div>

        <div className="max-w-4xl mx-auto">
          {/* Popular questions (only when no search/filter) */}
          {!searchQuery && selectedCategory === "all" && (
            <motion.div
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.3 }}
              className="mb-12"
            >
              <motion.div variants={itemVariants} className="mb-6">
                <h3 className="text-2xl font-bold text-center">
                  🔥 Самые популярные вопросы
                </h3>
              </motion.div>

              <Accordion type="single" collapsible className="space-y-4">
                {popularFAQs.map((item, index) => (
                  <motion.div
                    key={item.id}
                    variants={itemVariants}
                    custom={index}
                  >
                    <AccordionItem
                      value={item.id}
                      className="border rounded-lg px-6 py-2 glassmorphism-card border-primary/30"
                    >
                      <AccordionTrigger className="text-left hover:no-underline group">
                        <div className="flex items-start gap-3 text-foreground group-hover:text-primary transition-colors">
                          <div className="w-6 h-6 glassmorphism rounded-full flex items-center justify-center flex-shrink-0 mt-0.5 group-hover:glassmorphism transition-colors">
                            <span className="text-xs font-bold text-primary">
                              {index + 1}
                            </span>
                          </div>
                          <span className="font-semibold">{item.question}</span>
                        </div>
                      </AccordionTrigger>
                      <AccordionContent className="pt-4 pb-2">
                        <div className="pl-9">
                          <p className="text-foreground leading-relaxed">
                            {item.answer}
                          </p>
                        </div>
                      </AccordionContent>
                    </AccordionItem>
                  </motion.div>
                ))}
              </Accordion>
            </motion.div>
          )}

          {/* All questions */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
          >
            {(searchQuery || selectedCategory !== "all") && (
              <motion.div variants={itemVariants} className="mb-6">
                <h3 className="text-2xl font-bold text-foreground text-center">
                  {searchQuery
                    ? "Результаты поиска"
                    : `${FAQ_CATEGORIES[selectedCategory as keyof typeof FAQ_CATEGORIES]}`}
                </h3>
              </motion.div>
            )}

            {filteredFAQs.length > 0 ? (
              <Accordion type="single" collapsible className="space-y-3">
                {filteredFAQs.map((item, index) => {
                  const isPopular = POPULAR_FAQ_IDS.includes(item.id);
                  const CategoryIcon = item.category
                    ? categoryIcons[item.category as keyof typeof categoryIcons]
                    : HelpCircle;

                  return (
                    <motion.div
                      key={item.id}
                      variants={itemVariants}
                      custom={index}
                    >
                      <AccordionItem
                        value={item.id}
                        className={`border rounded-lg px-6 py-2 transition-colors ${
                          isPopular &&
                          !searchQuery &&
                          selectedCategory === "all"
                            ? "glassmorphism-card border-primary/30"
                            : "glassmorphism-card border-border hover:border-primary/30"
                        }`}
                      >
                        <AccordionTrigger className="text-left hover:no-underline group">
                          <div className="flex items-start gap-3 text-foreground group-hover:text-primary transition-colors">
                            <div
                              className={`w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5 transition-colors ${
                                isPopular &&
                                !searchQuery &&
                                selectedCategory === "all"
                                  ? "glassmorphism group-hover:glassmorphism"
                                  : "glassmorphism group-hover:glassmorphism"
                              }`}
                            >
                              <CategoryIcon
                                className={`w-3.5 h-3.5 ${
                                  isPopular &&
                                  !searchQuery &&
                                  selectedCategory === "all"
                                    ? "text-primary"
                                    : "text-muted-foreground"
                                }`}
                              />
                            </div>
                            <div className="flex-1">
                              <div className="font-semibold mb-1">
                                {item.question}
                              </div>
                              {item.category && (
                                <Badge variant="outline" className="text-xs">
                                  {
                                    FAQ_CATEGORIES[
                                      item.category as keyof typeof FAQ_CATEGORIES
                                    ]
                                  }
                                </Badge>
                              )}
                            </div>
                          </div>
                        </AccordionTrigger>
                        <AccordionContent className="pt-4 pb-2">
                          <div className="pl-9">
                            <p className="text-foreground leading-relaxed whitespace-pre-line">
                              {item.answer}
                            </p>
                          </div>
                        </AccordionContent>
                      </AccordionItem>
                    </motion.div>
                  );
                })}
              </Accordion>
            ) : (
              <motion.div variants={itemVariants} className="text-center py-12">
                <div className="w-16 h-16 glassmorphism rounded-full flex items-center justify-center mx-auto mb-4">
                  <Search className="w-8 h-8 text-slate-400" />
                </div>
                <h3 className="text-xl font-semibold text-foreground mb-2">
                  Вопросы не найдены
                </h3>
                <p className="text-muted-foreground mb-4">
                  Попробуйте изменить поисковый запрос или выбрать другую
                  категорию
                </p>
                <button
                  onClick={() => {
                    setSearchQuery("");
                    setSelectedCategory("all");
                  }}
                  className="text-primary hover:text-primary/80 font-medium"
                >
                  Показать все вопросы
                </button>
              </motion.div>
            )}
          </motion.div>
        </div>

        {/* Guarantee section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
          className="text-center mt-16"
        >
          <Card className="glassmorphism-card gradient-accent border-primary/20 max-w-2xl mx-auto">
            <CardContent className="p-8">
              <div className="w-16 h-16 glassmorphism rounded-full flex items-center justify-center mx-auto mb-6">
                <Shield className="w-8 h-8 text-primary" />
              </div>
              <h3 className="text-2xl font-bold text-foreground mb-4">
                Моя гарантия
              </h3>
              <p className="text-lg text-foreground mb-6 leading-relaxed">
                Если в течение первого часа поймёте, что метод вам не подходит —
                <span className="font-bold text-primary"> верну деньги</span>.
                Без вопросов и объяснений.
              </p>
              <div className="flex items-center justify-center gap-2 text-sm text-muted-foreground">
                <CheckCircle2 className="w-4 h-4 text-primary" />
                <span>За 15 лет такое случалось всего несколько раз</span>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </section>
  );
}
