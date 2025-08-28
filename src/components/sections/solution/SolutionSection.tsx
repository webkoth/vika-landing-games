"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { Shield, Eye, Zap, Heart, Star, Clock } from "lucide-react";

export function SolutionSection() {
  const [activeTab, setActiveTab] = useState("story");

  const benefits = [
    {
      id: "bypass-resistance",
      icon: Shield,
      title: "Обходим сопротивление",
      description: "психика не защищается от игры",
      details:
        "Когда мы играем, наш разум расслабляется и перестает выстраивать защитные барьеры. Игровой формат воспринимается как безопасное пространство, где можно экспериментировать и открываться новому без страха осуждения.",
      examples: [
        'Нет страха "как меня поймут"',
        "Отсутствует сопротивление изменениям",
        "Легче говорить о болезненных темах",
      ],
    },
    {
      id: "see-system",
      icon: Eye,
      title: "Видим систему целиком",
      description: "карты и фигуры показывают скрытые связи",
      details:
        "Жизнь — это сложная система взаимосвязей. Игровые инструменты позволяют увидеть эту систему со стороны, как карту местности. Становятся видны причинно-следственные связи, которые раньше были скрыты.",
      examples: [
        "Связь детских травм с текущими проблемами",
        "Влияние семейных паттернов на отношения",
        "Корни финансовых блоков",
      ],
    },
    {
      id: "fast-result",
      icon: Zap,
      title: "Результат за одну сессию",
      description: "2-8 часов вместо месяцев терапии",
      details:
        "Интенсивная работа в игровом формате позволяет за одну встречу пройти путь, на который в классической терапии уходят месяцы. Концентрированное погружение дает мощный трансформационный импульс.",
      examples: [
        "Ключевые инсайты уже в первый час",
        "Конкретный план действий в конце сессии",
        "Ощутимые изменения сразу после игры",
      ],
    },
  ];

  const storyPoints = [
    {
      title: "От классической психологии",
      description:
        "Долгие годы работала в традиционном формате — беседы, анализ, медленные изменения.",
    },
    {
      title: "К играм-трансформациям",
      description:
        "Открыла для себя силу игровых методик — и поразилась скорости и глубине результатов.",
    },
    {
      title: "Интеграция 8 методик",
      description:
        "Соединила лучшее из разных подходов в единую игровую систему.",
    },
  ];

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

  return (
    <section id="solution" className="py-20 relative overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-40 right-20 w-32 h-32 bg-primary/10 rounded-full opacity-40 blur-xl" />
        <div className="absolute bottom-20 left-10 w-24 h-24 bg-accent/20 rounded-full opacity-30 blur-xl" />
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
              <Heart className="w-4 h-4 mr-2" />
              Решение найдено
            </Badge>
          </motion.div>

          <motion.h2
            variants={itemVariants}
            className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6"
          >
            Психологические игры:
            <br />
            <span className="text-gradient">
              когда терапия не похожа на терапию
            </span>
          </motion.h2>

          <motion.p
            variants={itemVariants}
            className="text-xl text-muted-foreground max-w-3xl mx-auto"
          >
            История о том, как я нашла способ помогать людям быстрее, глубже и
            безопаснее
          </motion.p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="max-w-6xl mx-auto"
        >
          <Tabs
            value={activeTab}
            onValueChange={setActiveTab}
            className="w-full"
          >
            <TabsList className="grid w-full grid-cols-2 h-auto p-1 glassmorphism shadow-lg">
              <TabsTrigger
                value="story"
                className="text-base font-semibold py-4 data-[state=active]:bg-primary data-[state=active]:text-primary-foreground"
              >
                <Star className="w-5 h-5 mr-2" />
                Моя история
              </TabsTrigger>
              <TabsTrigger
                value="benefits"
                className="text-base font-semibold py-4 data-[state=active]:bg-primary data-[state=active]:text-primary-foreground"
              >
                <Zap className="w-5 h-5 mr-2" />3 преимущества метода
              </TabsTrigger>
            </TabsList>

            <TabsContent value="story" className="mt-8">
              <motion.div
                variants={itemVariants}
                className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center"
              >
                {/* Story timeline */}
                <div className="space-y-6">
                  {storyPoints.map((point, index) => (
                    <motion.div
                      key={index}
                      variants={itemVariants}
                      className="flex gap-4"
                    >
                      <div className="flex-shrink-0">
                        <div className="w-8 h-8 gradient-primary rounded-full flex items-center justify-center text-primary-foreground font-bold text-sm">
                          {index + 1}
                        </div>
                      </div>
                      <div>
                        <h4 className="font-semibold mb-2">{point.title}</h4>
                        <p className="text-muted-foreground">
                          {point.description}
                        </p>
                      </div>
                    </motion.div>
                  ))}
                </div>

                {/* Story card */}
                <Card className="glassmorphism-card gradient-accent border-primary/20">
                  <CardContent className="p-8">
                    <div className="mb-6">
                      <div className="relative mb-6">
                        <img
                          src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80"
                          alt="Виктория - практикующий психолог"
                          className="w-24 h-24 rounded-full object-cover mx-auto border-4 border-primary/20"
                        />
                        <div className="absolute -bottom-2 -right-2 w-8 h-8 glassmorphism rounded-full flex items-center justify-center">
                          <Heart className="w-4 h-4 text-primary" />
                        </div>
                      </div>
                      <h3 className="text-xl font-bold mb-4">
                        Виктория, ваш проводник в мир изменений
                      </h3>
                    </div>

                    <blockquote className="text-foreground italic leading-relaxed mb-6">
                      &quot;Помню свою первую игру-расстановку. Клиент годами
                      ходил к терапевтам, а за 4 часа мы вскрыли корень его
                      семейного конфликта. Он плакал от облегчения:
                      &apos;Наконец-то я понял, что происходило!&apos;
                      <br />
                      <br />
                      Тогда я поняла — игры не развлечение, а мощный инструмент
                      трансформации.&quot;
                    </blockquote>

                    <div className="flex items-center gap-4 text-sm text-muted-foreground">
                      <div className="flex items-center gap-1">
                        <Clock className="w-4 h-4" />
                        15+ лет практики
                      </div>
                      <div className="flex items-center gap-1">
                        <Star className="w-4 h-4" />
                        2000+ трансформаций
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            </TabsContent>

            <TabsContent value="benefits" className="mt-8">
              <motion.div
                variants={containerVariants}
                initial="hidden"
                animate="visible"
                className="grid grid-cols-1 md:grid-cols-3 gap-6"
              >
                {benefits.map((benefit, index) => {
                  const IconComponent = benefit.icon;

                  return (
                    <motion.div
                      key={benefit.id}
                      variants={itemVariants}
                      whileHover={{ y: -5 }}
                      transition={{ duration: 0.2 }}
                    >
                      <Card className="h-full glassmorphism-card hover:shadow-2xl transition-all duration-300">
                        <CardContent className="p-6">
                          <div className="mb-4">
                            <div
                              className={`w-12 h-12 rounded-lg glassmorphism flex items-center justify-center mb-4`}
                            >
                              <IconComponent className="w-6 h-6 text-primary" />
                            </div>
                            <h3 className="text-lg font-bold mb-2">
                              {benefit.title}
                            </h3>
                            <p className="text-sm text-muted-foreground font-medium mb-4">
                              {benefit.description}
                            </p>
                          </div>

                          <p className="text-muted-foreground text-sm mb-4 leading-relaxed">
                            {benefit.details}
                          </p>

                          <div className="space-y-2">
                            <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wide">
                              Например:
                            </p>
                            {benefit.examples.map((example, idx) => (
                              <div
                                key={idx}
                                className="flex items-start gap-2 text-sm text-muted-foreground"
                              >
                                <div className="w-1.5 h-1.5 bg-primary rounded-full mt-2 flex-shrink-0" />
                                <span>{example}</span>
                              </div>
                            ))}
                          </div>
                        </CardContent>
                      </Card>
                    </motion.div>
                  );
                })}
              </motion.div>
            </TabsContent>
          </Tabs>
        </motion.div>
      </div>
    </section>
  );
}
