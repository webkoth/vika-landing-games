'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { 
  Play, 
  Quote, 
  Star,
  ChevronLeft, 
  ChevronRight,
  ArrowRight,
  Heart,
  Sparkles,
  TrendingUp
} from 'lucide-react';
import { TESTIMONIALS, TRANSFORMATION_CASES } from '@/lib/constants/testimonials';

export function TestimonialsSection() {
  const [currentTestimonial, setCurrentTestimonial] = useState(0);
  const [currentCase, setCurrentCase] = useState(0);
  const [activeTab, setActiveTab] = useState<'video' | 'text' | 'cases'>('video');

  const videoTestimonials = TESTIMONIALS.filter(t => t.type === 'video');
  const textTestimonials = TESTIMONIALS.filter(t => t.type === 'text');

  const nextTestimonial = () => {
    const maxIndex = activeTab === 'video' ? videoTestimonials.length - 1 : textTestimonials.length - 1;
    setCurrentTestimonial(prev => prev >= maxIndex ? 0 : prev + 1);
  };

  const prevTestimonial = () => {
    const maxIndex = activeTab === 'video' ? videoTestimonials.length - 1 : textTestimonials.length - 1;
    setCurrentTestimonial(prev => prev <= 0 ? maxIndex : prev - 1);
  };

  const nextCase = () => {
    setCurrentCase(prev => (prev + 1) % TRANSFORMATION_CASES.length);
  };

  const prevCase = () => {
    setCurrentCase(prev => (prev - 1 + TRANSFORMATION_CASES.length) % TRANSFORMATION_CASES.length);
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        duration: 0.5,
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5 }
    }
  };

  const slideVariants = {
    enter: (direction: number) => ({
      x: direction > 0 ? 1000 : -1000,
      opacity: 0
    }),
    center: {
      zIndex: 1,
      x: 0,
      opacity: 1
    },
    exit: (direction: number) => ({
      zIndex: 0,
      x: direction < 0 ? 1000 : -1000,
      opacity: 0
    })
  };

  const categoryColors = {
    relationships: 'bg-pink-100 text-pink-700 border-pink-200',
    money: 'bg-green-100 text-green-700 border-green-200', 
    health: 'bg-blue-100 text-blue-700 border-blue-200',
    'self-realization': 'bg-purple-100 text-purple-700 border-purple-200'
  };

  return (
    <section id="testimonials" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          className="text-center mb-12"
        >
          <motion.div variants={itemVariants} className="mb-6">
            <Badge variant="outline" className="bg-emerald-50 text-emerald-600 border-emerald-200 px-4 py-2">
              <Heart className="w-4 h-4 mr-2" />
              Отзывы клиентов
            </Badge>
          </motion.div>

          <motion.h2 
            variants={itemVariants}
            className="text-3xl md:text-4xl lg:text-5xl font-bold text-slate-800 mb-6"
          >
            Истории тех, кто уже{' '}
            <span className="text-emerald-600">прошёл свою игру</span>
          </motion.h2>

          <motion.p 
            variants={itemVariants}
            className="text-xl text-slate-600 max-w-3xl mx-auto"
          >
            Настоящие люди, настоящие изменения. Каждая история уникальна, но объединяет их одно — решение действовать.
          </motion.p>
        </motion.div>

        {/* Tabs */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.5 }}
          className="flex justify-center mb-12"
        >
          <div className="bg-slate-100 rounded-lg p-1 inline-flex">
            {[
              { key: 'video', label: 'Видеоотзывы', icon: Play },
              { key: 'text', label: 'Отзывы', icon: Quote },
              { key: 'cases', label: 'Было → Стало', icon: TrendingUp }
            ].map((tab) => {
              const IconComponent = tab.icon;
              return (
                <button
                  key={tab.key}
                  onClick={() => {
                    setActiveTab(tab.key as 'text' | 'video' | 'cases');
                    setCurrentTestimonial(0);
                    setCurrentCase(0);
                  }}
                  className={`px-6 py-3 rounded-md font-semibold transition-all duration-200 flex items-center gap-2 ${
                    activeTab === tab.key
                      ? 'bg-white text-slate-800 shadow-sm'
                      : 'text-slate-600 hover:text-slate-800'
                  }`}
                >
                  <IconComponent className="w-4 h-4" />
                  {tab.label}
                </button>
              );
            })}
          </div>
        </motion.div>

        {/* Content */}
        <div className="max-w-6xl mx-auto">
          {/* Video testimonials */}
          {activeTab === 'video' && (
            <motion.div
              variants={containerVariants}
              initial="hidden"
              animate="visible"
              className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center"
            >
              {/* Video player mock */}
              <motion.div variants={itemVariants}>
                <div className="relative">
                  <div className="aspect-video bg-gradient-to-br from-slate-800 to-slate-900 rounded-xl overflow-hidden relative group cursor-pointer">
                    <div className="absolute inset-0 flex items-center justify-center">
                      <motion.div
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.95 }}
                        className="w-16 h-16 bg-white rounded-full flex items-center justify-center shadow-lg"
                      >
                        <Play className="w-6 h-6 text-slate-800 ml-1" />
                      </motion.div>
                    </div>
                    <div className="absolute bottom-4 left-4 text-white">
                      <p className="text-sm opacity-80">Видеоотзыв</p>
                      <p className="font-semibold">
                        {videoTestimonials[currentTestimonial]?.name}, {videoTestimonials[currentTestimonial]?.age} лет
                      </p>
                    </div>
                  </div>

                  {/* Navigation */}
                  {videoTestimonials.length > 1 && (
                    <>
                      <button
                        onClick={prevTestimonial}
                        className="absolute left-2 top-1/2 -translate-y-1/2 w-10 h-10 bg-white/90 rounded-full shadow-lg flex items-center justify-center hover:bg-white transition-colors"
                      >
                        <ChevronLeft className="w-5 h-5 text-slate-600" />
                      </button>
                      <button
                        onClick={nextTestimonial}
                        className="absolute right-2 top-1/2 -translate-y-1/2 w-10 h-10 bg-white/90 rounded-full shadow-lg flex items-center justify-center hover:bg-white transition-colors"
                      >
                        <ChevronRight className="w-5 h-5 text-slate-600" />
                      </button>
                    </>
                  )}
                </div>
              </motion.div>

              {/* Testimonial content */}
              <motion.div variants={itemVariants}>
                <AnimatePresence mode="wait">
                  <motion.div
                    key={currentTestimonial}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    transition={{ duration: 0.3 }}
                  >
                    <Card className="border-none shadow-lg">
                      <CardContent className="p-8">
                        <div className="mb-6">
                          <Badge className="mb-4">
                            {videoTestimonials[currentTestimonial]?.gameType}
                          </Badge>
                          <h3 className="text-2xl font-bold text-slate-800 mb-2">
                            {videoTestimonials[currentTestimonial]?.result}
                          </h3>
                          <p className="text-slate-600">
                            Проблема: {videoTestimonials[currentTestimonial]?.problem}
                          </p>
                        </div>

                        <blockquote className="text-lg leading-relaxed text-slate-700 mb-6 relative">
                          <Quote className="absolute -top-2 -left-2 w-6 h-6 text-slate-300" />
                          <div className="pl-6">
                            {videoTestimonials[currentTestimonial]?.text}
                          </div>
                        </blockquote>

                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-1">
                            {[...Array(5)].map((_, i) => (
                              <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                            ))}
                          </div>
                          <div className="text-sm text-slate-500">
                            Длительность: {videoTestimonials[currentTestimonial]?.duration}
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </motion.div>
                </AnimatePresence>
              </motion.div>
            </motion.div>
          )}

          {/* Text testimonials */}
          {activeTab === 'text' && (
            <motion.div
              variants={containerVariants}
              initial="hidden"
              animate="visible"
              className="grid grid-cols-1 md:grid-cols-2 gap-6"
            >
              {textTestimonials.map((testimonial) => (
                <motion.div
                  key={testimonial.id}
                  variants={itemVariants}
                  whileHover={{ y: -5 }}
                  transition={{ duration: 0.2 }}
                >
                  <Card className="h-full hover:shadow-lg transition-shadow duration-300">
                    <CardContent className="p-6">
                      <div className="mb-4">
                        <div className="flex items-center justify-between mb-3">
                          <div>
                            <h4 className="font-bold text-slate-800">
                              {testimonial.name}{testimonial.age && `, ${testimonial.age} лет`}
                            </h4>
                            <p className="text-sm text-slate-500">{testimonial.gameType}</p>
                          </div>
                          <div className="flex items-center gap-1">
                            {[...Array(5)].map((_, i) => (
                              <Star key={i} className="w-3 h-3 fill-yellow-400 text-yellow-400" />
                            ))}
                          </div>
                        </div>
                        <Badge variant="outline" className="text-xs mb-3">
                          {testimonial.result}
                        </Badge>
                      </div>

                      <blockquote className="text-slate-700 text-sm leading-relaxed mb-4 relative">
                        <Quote className="absolute -top-1 -left-1 w-4 h-4 text-slate-300" />
                        <div className="pl-4">
                          {testimonial.text.length > 200 
                            ? `${testimonial.text.substring(0, 200)}...` 
                            : testimonial.text
                          }
                        </div>
                      </blockquote>

                      <div className="text-xs text-slate-500">
                        Проблема: {testimonial.problem}
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </motion.div>
          )}

          {/* Transformation cases */}
          {activeTab === 'cases' && (
            <motion.div
              variants={containerVariants}
              initial="hidden"
              animate="visible"
              className="max-w-4xl mx-auto"
            >
              <div className="relative">
                <AnimatePresence mode="wait" custom={currentCase}>
                  <motion.div
                    key={currentCase}
                    custom={currentCase}
                    variants={slideVariants}
                    initial="enter"
                    animate="center"
                    exit="exit"
                    transition={{ duration: 0.3 }}
                  >
                    <Card className="overflow-hidden">
                      <CardContent className="p-8">
                        <div className="text-center mb-8">
                          <Badge 
                            variant="outline" 
                            className={`mb-4 ${categoryColors[TRANSFORMATION_CASES[currentCase].category]}`}
                          >
                            {TRANSFORMATION_CASES[currentCase].category === 'relationships' && 'Отношения'}
                            {TRANSFORMATION_CASES[currentCase].category === 'money' && 'Деньги'}
                            {TRANSFORMATION_CASES[currentCase].category === 'health' && 'Здоровье'}
                            {TRANSFORMATION_CASES[currentCase].category === 'self-realization' && 'Самореализация'}
                          </Badge>
                          <h3 className="text-2xl font-bold text-slate-800 mb-2">
                            {TRANSFORMATION_CASES[currentCase].title}
                          </h3>
                          <p className="text-slate-600">
                            {TRANSFORMATION_CASES[currentCase].method} • {TRANSFORMATION_CASES[currentCase].timeframe}
                          </p>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                          {/* Before */}
                          <div className="text-center">
                            <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
                              <div className="text-2xl">😔</div>
                            </div>
                            <h4 className="font-bold text-red-700 mb-3">БЫЛО:</h4>
                            <p className="text-slate-700 leading-relaxed">
                              {TRANSFORMATION_CASES[currentCase].before}
                            </p>
                          </div>

                          {/* Arrow */}
                          <div className="hidden md:flex items-center justify-center">
                            <div className="absolute">
                              <motion.div
                                animate={{ x: [0, 10, 0] }}
                                transition={{ duration: 1.5, repeat: Infinity }}
                              >
                                <ArrowRight className="w-8 h-8 text-blue-500" />
                              </motion.div>
                            </div>
                          </div>

                          {/* After */}
                          <div className="text-center">
                            <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                              <div className="text-2xl">✨</div>
                            </div>
                            <h4 className="font-bold text-green-700 mb-3">СТАЛО:</h4>
                            <p className="text-slate-700 leading-relaxed">
                              {TRANSFORMATION_CASES[currentCase].after}
                            </p>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </motion.div>
                </AnimatePresence>

                {/* Navigation */}
                <button
                  onClick={prevCase}
                  className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-white rounded-full shadow-lg flex items-center justify-center hover:bg-slate-50 transition-colors"
                >
                  <ChevronLeft className="w-5 h-5 text-slate-600" />
                </button>
                <button
                  onClick={nextCase}
                  className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-white rounded-full shadow-lg flex items-center justify-center hover:bg-slate-50 transition-colors"
                >
                  <ChevronRight className="w-5 h-5 text-slate-600" />
                </button>

                {/* Dots */}
                <div className="flex justify-center gap-2 mt-6">
                  {TRANSFORMATION_CASES.map((_, index) => (
                    <button
                      key={index}
                      onClick={() => setCurrentCase(index)}
                      className={`w-2 h-2 rounded-full transition-colors ${
                        currentCase === index ? 'bg-blue-600' : 'bg-slate-300'
                      }`}
                    />
                  ))}
                </div>
              </div>
            </motion.div>
          )}
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
          className="text-center mt-16"
        >
          <Card className="bg-gradient-to-r from-emerald-50 to-blue-50 border-emerald-200 max-w-2xl mx-auto">
            <CardContent className="p-8">
              <Sparkles className="w-12 h-12 text-emerald-600 mx-auto mb-4" />
              <h3 className="text-2xl font-bold text-slate-800 mb-4">
                Ваша история может быть следующей
              </h3>
              <p className="text-slate-600 mb-6">
                Каждый день сотни людей принимают решение изменить свою жизнь. 
                Присоединяйтесь к тем, кто уже сделал этот шаг.
              </p>
              <Button size="lg" className="bg-emerald-600 hover:bg-emerald-700">
                <Heart className="w-4 h-4 mr-2" />
                Начать свою трансформацию
              </Button>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </section>
  );
}