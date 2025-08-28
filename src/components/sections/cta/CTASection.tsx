"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Calendar,
  MessageCircle,
  Heart,
  Phone,
  Mail,
  Send,
  Clock,
  Gift,
  Sparkles,
  CheckCircle2,
} from "lucide-react";

// Form validation schemas
const gameBookingSchema = z.object({
  name: z.string().min(2, "Имя должно содержать минимум 2 символа"),
  phone: z.string().min(10, "Введите корректный номер телефона"),
  email: z.string().email("Введите корректный email"),
  gameType: z.string().min(1, "Выберите тип игры"),
  message: z.string().optional(),
});

const consultationSchema = z.object({
  name: z.string().min(2, "Имя должно содержать минимум 2 символа"),
  phone: z.string().min(10, "Введите корректный номер телефона"),
  preferredTime: z.string().min(1, "Выберите удобное время"),
  question: z.string().optional(),
});

type GameBookingData = z.infer<typeof gameBookingSchema>;
type ConsultationData = z.infer<typeof consultationSchema>;

export function CTASection() {
  const [activeForm, setActiveForm] = useState<"game" | "consultation">("game");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const gameForm = useForm<GameBookingData>({
    resolver: zodResolver(gameBookingSchema),
  });

  const consultationForm = useForm<ConsultationData>({
    resolver: zodResolver(consultationSchema),
  });

  const gameTypes = [
    "Семейная расстановка",
    "Денежный код",
    "Мудрость тела",
    "Поиск предназначения",
    "Игра отношений",
    "Исцеление внутреннего ребенка",
    "Не знаю, помогите выбрать",
  ];

  const timeSlots = [
    "Утром (9:00-12:00)",
    "Днем (12:00-15:00)",
    "Вечером (15:00-18:00)",
    "Выходные",
    "Любое время",
  ];

  const onGameSubmit = async (data: GameBookingData) => {
    setIsSubmitting(true);
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 2000));
    console.log("Game booking:", data);
    setIsSubmitted(true);
    setIsSubmitting(false);
  };

  const onConsultationSubmit = async (data: ConsultationData) => {
    setIsSubmitting(true);
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 2000));
    console.log("Consultation booking:", data);
    setIsSubmitted(true);
    setIsSubmitting(false);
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

  if (isSubmitted) {
    return (
      <section id="cta" className="py-20 gradient-accent">
        <div className="container mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            className="max-w-2xl mx-auto"
          >
            <Card className="glassmorphism-card">
              <CardContent className="p-12">
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
                  className="w-20 h-20 glassmorphism rounded-full flex items-center justify-center mx-auto mb-6"
                >
                  <CheckCircle2 className="w-10 h-10 text-primary" />
                </motion.div>

                <h2 className="text-3xl font-bold mb-4">
                  Заявка отправлена! ✨
                </h2>

                <p className="text-lg text-muted-foreground mb-6">
                  Спасибо за доверие! Я свяжусь с вами в течение 2 часов для
                  уточнения деталей.
                </p>

                <div className="space-y-3 text-sm text-muted-foreground mb-6">
                  <div className="flex items-center justify-center gap-2">
                    <Phone className="w-4 h-4" />
                    <span>+7 (999) 123-45-67</span>
                  </div>
                  <div className="flex items-center justify-center gap-2">
                    <Mail className="w-4 h-4" />
                    <span>victoria@transformgames.ru</span>
                  </div>
                </div>

                <p className="text-sm text-muted-foreground italic">
                  &quot;Каждое путешествие начинается с одного шага. Вы уже
                  сделали его!&quot; 💙
                </p>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </section>
    );
  }

  return (
    <section
      id="cta"
      className="py-20 gradient-accent relative overflow-hidden"
    >
      {/* Background elements */}
      <div className="absolute inset-0 overflow-hidden">
        <motion.div
          animate={{
            y: [-20, 20, -20],
            x: [-10, 10, -10],
          }}
          transition={{
            duration: 6,
            repeat: Infinity,
            ease: "easeInOut" as const,
          }}
          className="absolute top-20 left-10 w-32 h-32 bg-primary/10 rounded-full blur-xl"
        />
        <motion.div
          animate={{
            y: [20, -20, 20],
            x: [10, -10, 10],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut" as const,
          }}
          className="absolute bottom-20 right-10 w-24 h-24 bg-accent/20 rounded-full blur-xl"
        />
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
            <Badge className="glassmorphism text-primary-foreground border-white/30 px-4 py-2">
              <Sparkles className="w-4 h-4 mr-2" />
              Последний шаг к изменениям
            </Badge>
          </motion.div>

          <motion.h2
            variants={itemVariants}
            className="text-3xl md:text-4xl lg:text-5xl font-bold text-primary-foreground mb-6"
          >
            Готовы играть в{" "}
            <span className="text-green-400">свою лучшую жизнь?</span>
          </motion.h2>

          <motion.p
            variants={itemVariants}
            className="text-xl text-primary-foreground/80 max-w-3xl mx-auto mb-8"
          >
            Есть силы. Есть выход. Всегда! Выберите удобный для вас способ
            связи.
          </motion.p>
        </motion.div>

        {/* Form selection */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.5 }}
          className="flex justify-center mb-8 px-4 sm:px-0"
        >
          <div className="glassmorphism rounded-xl p-1 w-full sm:w-auto max-w-md sm:max-w-none">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-1">
              <button
                onClick={() => setActiveForm("game")}
                className={`px-4 sm:px-6 py-3 sm:py-3 rounded-lg font-semibold transition-all duration-200 flex items-center justify-center gap-2 text-sm sm:text-base min-h-[48px] touch-manipulation ${
                  activeForm === "game"
                    ? "bg-primary-foreground text-primary shadow-lg"
                    : "text-primary-foreground hover:bg-white/10"
                }`}
              >
                <Calendar className="w-4 h-4" />
                <span className="hidden sm:inline">Записаться на игру</span>
                <span className="sm:hidden">Запись на игру</span>
              </button>
              <button
                onClick={() => setActiveForm("consultation")}
                className={`px-4 sm:px-6 py-3 sm:py-3 rounded-lg font-semibold transition-all duration-200 flex items-center justify-center gap-2 text-sm sm:text-base min-h-[48px] touch-manipulation ${
                  activeForm === "consultation"
                    ? "bg-primary-foreground text-primary shadow-lg"
                    : "text-primary-foreground hover:bg-white/10"
                }`}
              >
                <MessageCircle className="w-4 h-4" />
                <span className="hidden sm:inline">
                  Бесплатная консультация
                </span>
                <span className="sm:hidden">Консультация</span>
              </button>
            </div>
          </div>
        </motion.div>

        <div className="max-w-6xl mx-auto px-4 sm:px-0">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8 items-start">
            {/* Form */}
            <motion.div
              variants={itemVariants}
              initial="hidden"
              animate="visible"
            >
              <Card className="glassmorphism-card">
                <CardContent className="p-8">
                  {activeForm === "game" ? (
                    <div>
                      <div className="mb-6">
                        <h3 className="text-2xl font-bold mb-2">
                          Запись на игру
                        </h3>
                        <p className="text-muted-foreground">
                          Выберите игру и оставьте контакты. Я свяжусь с вами
                          для уточнения деталей.
                        </p>
                      </div>

                      <form
                        onSubmit={gameForm.handleSubmit(onGameSubmit)}
                        className="space-y-4"
                      >
                        <div>
                          <Input
                            placeholder="Ваше имя *"
                            {...gameForm.register("name")}
                            className="h-12 sm:h-12 text-base touch-manipulation"
                            autoComplete="given-name"
                          />
                          {gameForm.formState.errors.name && (
                            <p className="text-red-500 text-sm mt-1">
                              {gameForm.formState.errors.name.message}
                            </p>
                          )}
                        </div>

                        <div>
                          <Input
                            placeholder="Телефон *"
                            type="tel"
                            {...gameForm.register("phone")}
                            className="h-12 sm:h-12 text-base touch-manipulation"
                            autoComplete="tel"
                            inputMode="tel"
                          />
                          {gameForm.formState.errors.phone && (
                            <p className="text-red-500 text-sm mt-1">
                              {gameForm.formState.errors.phone.message}
                            </p>
                          )}
                        </div>

                        <div>
                          <Input
                            placeholder="Email *"
                            type="email"
                            {...gameForm.register("email")}
                            className="h-12 sm:h-12 text-base touch-manipulation"
                            autoComplete="email"
                            inputMode="email"
                          />
                          {gameForm.formState.errors.email && (
                            <p className="text-red-500 text-sm mt-1">
                              {gameForm.formState.errors.email.message}
                            </p>
                          )}
                        </div>

                        <div>
                          <select
                            {...gameForm.register("gameType")}
                            className="w-full h-12 sm:h-12 px-3 rounded-md border border-muted bg-card text-foreground text-base touch-manipulation"
                          >
                            <option value="">Выберите тип игры *</option>
                            {gameTypes.map((type) => (
                              <option key={type} value={type}>
                                {type}
                              </option>
                            ))}
                          </select>
                          {gameForm.formState.errors.gameType && (
                            <p className="text-red-500 text-sm mt-1">
                              {gameForm.formState.errors.gameType.message}
                            </p>
                          )}
                        </div>

                        <div>
                          <textarea
                            placeholder="Опишите коротко вашу ситуацию (необязательно)"
                            {...gameForm.register("message")}
                            rows={3}
                            className="w-full px-3 py-3 rounded-md border border-muted bg-card text-foreground resize-none text-base touch-manipulation"
                          />
                        </div>

                        <Button
                          type="submit"
                          className="w-full h-12 sm:h-12 gradient-primary text-primary-foreground hover:shadow-xl font-semibold text-base touch-manipulation min-h-[48px]"
                          disabled={isSubmitting}
                        >
                          {isSubmitting ? (
                            <div className="flex items-center gap-2">
                              <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                              Отправляю...
                            </div>
                          ) : (
                            <>
                              <Send className="w-4 h-4 mr-2" />
                              Записаться на игру
                            </>
                          )}
                        </Button>
                      </form>
                    </div>
                  ) : (
                    <div>
                      <div className="mb-6">
                        <div className="flex items-center gap-2 mb-2">
                          <Gift className="w-6 h-6 text-primary" />
                          <h3 className="text-2xl font-bold">
                            Бесплатная консультация
                          </h3>
                        </div>
                        <p className="text-muted-foreground">
                          15 минут, чтобы понять, подходят ли вам игровые
                          методики.
                        </p>
                      </div>

                      <form
                        onSubmit={consultationForm.handleSubmit(
                          onConsultationSubmit,
                        )}
                        className="space-y-4"
                      >
                        <div>
                          <Input
                            placeholder="Ваше имя *"
                            {...consultationForm.register("name")}
                            className="h-12 sm:h-12 text-base touch-manipulation"
                            autoComplete="given-name"
                          />
                          {consultationForm.formState.errors.name && (
                            <p className="text-red-500 text-sm mt-1">
                              {consultationForm.formState.errors.name.message}
                            </p>
                          )}
                        </div>

                        <div>
                          <Input
                            placeholder="Телефон *"
                            type="tel"
                            {...consultationForm.register("phone")}
                            className="h-12 sm:h-12 text-base touch-manipulation"
                            autoComplete="tel"
                            inputMode="tel"
                          />
                          {consultationForm.formState.errors.phone && (
                            <p className="text-red-500 text-sm mt-1">
                              {consultationForm.formState.errors.phone.message}
                            </p>
                          )}
                        </div>

                        <div>
                          <select
                            {...consultationForm.register("preferredTime")}
                            className="w-full h-12 sm:h-12 px-3 rounded-md border border-muted bg-card text-foreground text-base touch-manipulation"
                          >
                            <option value="">Удобное время для звонка *</option>
                            {timeSlots.map((slot) => (
                              <option key={slot} value={slot}>
                                {slot}
                              </option>
                            ))}
                          </select>
                          {consultationForm.formState.errors.preferredTime && (
                            <p className="text-red-500 text-sm mt-1">
                              {
                                consultationForm.formState.errors.preferredTime
                                  .message
                              }
                            </p>
                          )}
                        </div>

                        <div>
                          <textarea
                            placeholder="Ваш главный вопрос (необязательно)"
                            {...consultationForm.register("question")}
                            rows={3}
                            className="w-full px-3 py-3 rounded-md border border-muted bg-card text-foreground resize-none text-base touch-manipulation"
                          />
                        </div>

                        <Button
                          type="submit"
                          className="w-full h-12 sm:h-12 gradient-primary text-primary-foreground font-semibold hover:shadow-xl text-base touch-manipulation min-h-[48px]"
                          disabled={isSubmitting}
                        >
                          {isSubmitting ? (
                            <div className="flex items-center gap-2">
                              <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                              Отправляю...
                            </div>
                          ) : (
                            <>
                              <MessageCircle className="w-4 h-4 mr-2" />
                              Заказать консультацию
                            </>
                          )}
                        </Button>
                      </form>
                    </div>
                  )}

                  <div className="mt-6 pt-6 border-t border-muted">
                    <div className="flex items-center justify-center gap-4 text-sm text-muted-foreground">
                      <div className="flex items-center gap-1">
                        <Clock className="w-4 h-4" />
                        <span>Отвечаю в течение 2 часов</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Heart className="w-4 h-4" />
                        <span>Полная конфиденциальность</span>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>

            {/* Contact info */}
            <motion.div
              variants={itemVariants}
              initial="hidden"
              animate="visible"
              className="space-y-6"
            >
              <Card className="glassmorphism border-white/20 overflow-hidden">
                <div className="absolute inset-0 opacity-5">
                  <img
                    src="https://images.unsplash.com/photo-1516321318423-f06f85e504b3?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
                    alt=""
                    className="w-full h-full object-cover"
                  />
                </div>
                <CardContent className="p-8 relative z-10">
                  <h3 className="text-2xl font-bold text-primary-foreground mb-6">
                    Или свяжитесь со мной напрямую
                  </h3>

                  <div className="space-y-4">
                    <div className="flex items-center gap-3 text-primary-foreground">
                      <div className="w-10 h-10 glassmorphism rounded-lg flex items-center justify-center">
                        <Phone className="w-5 h-5" />
                      </div>
                      <div>
                        <p className="font-semibold">+7 (999) 123-45-67</p>
                        <p className="text-primary-foreground/70 text-sm">
                          WhatsApp, Telegram, звонок
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-3 text-primary-foreground">
                      <div className="w-10 h-10 glassmorphism rounded-lg flex items-center justify-center">
                        <Mail className="w-5 h-5" />
                      </div>
                      <div>
                        <p className="font-semibold">
                          victoria@transformgames.ru
                        </p>
                        <p className="text-primary-foreground/70 text-sm">
                          Отвечаю в течение 2 часов
                        </p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="glassmorphism border-primary/30">
                <CardContent className="p-8">
                  <div className="text-center">
                    <Sparkles className="w-12 h-12 text-primary mx-auto mb-4" />
                    <h4 className="text-xl font-bold text-primary-foreground mb-3">
                      Особый подарок
                    </h4>
                    <p className="text-primary-foreground/70 text-sm leading-relaxed">
                      Каждый, кто запишется на игру в течение этой недели,
                      получает в подарок мини-книгу &quot;5 шагов к внутренней
                      гармонии&quot;
                    </p>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
