"use client";

import { useState, useEffect } from "react";
import { motion, useInView } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Award,
  Calendar,
  Users,
  TrendingUp,
  Star,
  BookOpen,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
} from "lucide-react";
import { STATISTICS } from "@/lib/constants/testimonials";
import { useRef } from "react";

// Анимированный счетчик
function AnimatedCounter({
  end,
  duration = 2,
  suffix = "",
  prefix = "",
}: {
  end: number;
  duration?: number;
  suffix?: string;
  prefix?: string;
}) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  useEffect(() => {
    if (!isInView) return;

    let start = 0;
    const increment = end / (duration * 60); // 60fps

    const timer = setInterval(() => {
      start += increment;
      if (start >= end) {
        setCount(end);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, 1000 / 60);

    return () => clearInterval(timer);
  }, [end, duration, isInView]);

  return (
    <span ref={ref} className="tabular-nums">
      {prefix}
      {count}
      {suffix}
    </span>
  );
}

export function AuthoritySection() {
  const [currentCertificate, setCurrentCertificate] = useState(0);

  const credentials = [
    {
      icon: Calendar,
      number: STATISTICS.yearsOfPractice,
      suffix: "+",
      label: "лет практики",
      description: "Непрерывная работа с людьми",
    },
    {
      icon: BookOpen,
      number: STATISTICS.methodologies,
      suffix: "",
      label: "методик в арсенале",
      description: "Интегративный подход",
    },
    {
      icon: Users,
      number: STATISTICS.transformations,
      suffix: "+",
      label: "трансформаций",
      description: "Реальные изменения в жизни людей",
    },
    {
      icon: TrendingUp,
      number: STATISTICS.successRate,
      suffix: "%",
      label: "успешных случаев",
      description: "Гарантированный результат",
    },
  ];

  const certificates = [
    {
      id: 1,
      title: "Системные семейные расстановки",
      institution: "Институт практической психологии",
      year: 2015,
      image: "/certificates/cert-1.jpg",
    },
    {
      id: 2,
      title: "Трансформационные игры",
      institution: "Международная академия",
      year: 2018,
      image: "/certificates/cert-2.jpg",
    },
    {
      id: 3,
      title: "Психологическое консультирование",
      institution: "МГУ им. М.В. Ломоносова",
      year: 2008,
      image: "/certificates/cert-3.jpg",
    },
    {
      id: 4,
      title: "Метафорические карты",
      institution: "Центр психологических технологий",
      year: 2020,
      image: "/certificates/cert-4.jpg",
    },
  ];

  const nextCertificate = () => {
    setCurrentCertificate((prev) => (prev + 1) % certificates.length);
  };

  const prevCertificate = () => {
    setCurrentCertificate(
      (prev) => (prev - 1 + certificates.length) % certificates.length,
    );
  };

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
    <section id="authority" className="py-20 relative overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/4 right-20 w-32 h-32 bg-primary/10 rounded-full opacity-40 blur-xl" />
        <div className="absolute bottom-40 left-10 w-24 h-24 bg-accent/20 rounded-full opacity-30 blur-xl" />
      </div>

      <div className="relative z-10 container mx-auto px-4">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          className="text-center mb-16"
        >
          <motion.div variants={itemVariants} className="mb-6">
            <Badge
              variant="outline"
              className="glassmorphism border-primary/30 px-4 py-2"
            >
              <Award className="w-4 h-4 mr-2" />
              Профессиональный опыт
            </Badge>
          </motion.div>

          <motion.h2
            variants={itemVariants}
            className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6"
          >
            Почему мне доверяют{" "}
            <span className="text-gradient">сложные жизненные истории</span>
          </motion.h2>

          <motion.p
            variants={itemVariants}
            className="text-xl text-muted-foreground max-w-3xl mx-auto"
          >
            За годы практики я помогла тысячам людей найти ответы на самые
            важные вопросы. Мой опыт — это ваша уверенность в результате.
          </motion.p>
        </motion.div>

        {/* Statistics */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-16"
        >
          {credentials.map((credential, index) => {
            const IconComponent = credential.icon;

            return (
              <motion.div
                key={index}
                variants={itemVariants}
                whileHover={{ y: -5 }}
                transition={{ duration: 0.2 }}
              >
                <Card className="glassmorphism-card hover:shadow-2xl transition-all duration-300">
                  <CardContent className="p-6">
                    <div className="w-12 h-12 glassmorphism rounded-xl flex items-center justify-center mx-auto mb-4">
                      <IconComponent className="w-6 h-6 text-primary" />
                    </div>
                    <div className="text-3xl font-bold mb-2">
                      <AnimatedCounter
                        end={credential.number}
                        suffix={credential.suffix}
                        duration={2}
                      />
                    </div>
                    <div className="font-semibold text-foreground mb-2">
                      {credential.label}
                    </div>
                    <p className="text-sm text-muted-foreground">
                      {credential.description}
                    </p>
                  </CardContent>
                </Card>
              </motion.div>
            );
          })}
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Personal story */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
          >
            <motion.div variants={itemVariants} className="mb-8">
              <Card className="glassmorphism-card gradient-accent border-primary/20">
                <CardContent className="p-8">
                  <div className="flex items-center gap-4 mb-6">
                    <div className="relative">
                      <img
                        src="https://images.unsplash.com/photo-1582750433449-648ed127bb54?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=400&q=80"
                        alt="Виктория - практикующий психолог"
                        className="w-16 h-16 rounded-full object-cover border-3 border-primary/30"
                      />
                      <div className="absolute -bottom-1 -right-1 w-5 h-5 gradient-primary rounded-full flex items-center justify-center">
                        <Award className="w-3 h-3 text-primary-foreground" />
                      </div>
                    </div>
                    <div>
                      <h3 className="text-xl font-bold">Виктория</h3>
                      <p className="text-muted-foreground">
                        Практикующий психолог, автор методик
                      </p>
                    </div>
                  </div>

                  <blockquote className="text-foreground leading-relaxed mb-6 italic">
                    &quot;Моя философия проста: каждый человек уже знает ответы
                    на свои вопросы. Моя задача — создать безопасное
                    пространство, где эти ответы могут проявиться. Игровой
                    формат позволяет обойти защиты разума и добраться до
                    истинной мудрости души.&quot;
                  </blockquote>

                  <div className="space-y-3 text-sm text-muted-foreground">
                    <div className="flex items-center gap-2">
                      <Star className="w-4 h-4 text-primary" />
                      <span>
                        Специализация: семейная терапия, расстановки,
                        трансформационные игры
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Award className="w-4 h-4 text-primary" />
                      <span>
                        Образование: МГУ, повышение квалификации в Европе
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      <BookOpen className="w-4 h-4 text-primary" />
                      <span>
                        Автор курса &quot;Игры для жизни&quot;, ведущая
                        семинаров
                      </span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          </motion.div>

          {/* Certificates carousel */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
          >
            <motion.div variants={itemVariants}>
              <h3 className="text-2xl font-bold mb-6 text-center lg:text-left">
                Сертификаты и дипломы
              </h3>

              <div className="relative">
                <Card className="overflow-hidden">
                  <CardContent className="p-0">
                    <div className="aspect-[4/3] glassmorphism-card flex items-center justify-center relative">
                      {/* Mock certificate */}
                      <div className="text-center p-8">
                        <Award className="w-16 h-16 text-primary mx-auto mb-4" />
                        <h4 className="text-lg font-bold mb-2">
                          {certificates[currentCertificate].title}
                        </h4>
                        <p className="text-muted-foreground mb-2">
                          {certificates[currentCertificate].institution}
                        </p>
                        <p className="text-sm text-muted-foreground">
                          {certificates[currentCertificate].year} год
                        </p>
                        <Button variant="outline" size="sm" className="mt-4">
                          <ExternalLink className="w-4 h-4 mr-2" />
                          Посмотреть
                        </Button>
                      </div>

                      {/* Navigation arrows */}
                      <button
                        onClick={prevCertificate}
                        className="absolute left-2 top-1/2 -translate-y-1/2 w-8 h-8 glassmorphism rounded-full shadow-md flex items-center justify-center glassmorphism-hover transition-colors"
                      >
                        <ChevronLeft className="w-4 h-4 text-muted-foreground" />
                      </button>

                      <button
                        onClick={nextCertificate}
                        className="absolute right-2 top-1/2 -translate-y-1/2 w-8 h-8 glassmorphism rounded-full shadow-md flex items-center justify-center glassmorphism-hover transition-colors"
                      >
                        <ChevronRight className="w-4 h-4 text-muted-foreground" />
                      </button>
                    </div>
                  </CardContent>
                </Card>

                {/* Dots indicator */}
                <div className="flex justify-center gap-2 mt-4">
                  {certificates.map((_, index) => (
                    <button
                      key={index}
                      onClick={() => setCurrentCertificate(index)}
                      className={`w-2 h-2 rounded-full transition-colors ${
                        currentCertificate === index ? "bg-primary" : "bg-muted"
                      }`}
                    />
                  ))}
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
