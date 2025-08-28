'use client';

import { useState, useEffect } from 'react';
import { motion, useInView } from 'framer-motion';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { 
  Award, 
  Calendar, 
  Users, 
  TrendingUp, 
  Star, 
  BookOpen,
  ChevronLeft,
  ChevronRight,
  ExternalLink
} from 'lucide-react';
import { STATISTICS } from '@/lib/constants/testimonials';
import { useRef } from 'react';

// Анимированный счетчик
function AnimatedCounter({ 
  end, 
  duration = 2, 
  suffix = '',
  prefix = '' 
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
      {prefix}{count}{suffix}
    </span>
  );
}

export function AuthoritySection() {
  const [currentCertificate, setCurrentCertificate] = useState(0);

  const credentials = [
    {
      icon: Calendar,
      number: STATISTICS.yearsOfPractice,
      suffix: '+',
      label: 'лет практики',
      description: 'Непрерывная работа с людьми'
    },
    {
      icon: BookOpen,
      number: STATISTICS.methodologies,
      suffix: '',
      label: 'методик в арсенале',
      description: 'Интегративный подход'
    },
    {
      icon: Users,
      number: STATISTICS.transformations,
      suffix: '+',
      label: 'трансформаций',
      description: 'Реальные изменения в жизни людей'
    },
    {
      icon: TrendingUp,
      number: STATISTICS.successRate,
      suffix: '%',
      label: 'успешных случаев',
      description: 'Гарантированный результат'
    }
  ];

  const certificates = [
    {
      id: 1,
      title: 'Системные семейные расстановки',
      institution: 'Институт практической психологии',
      year: 2015,
      image: '/certificates/cert-1.jpg'
    },
    {
      id: 2,
      title: 'Трансформационные игры',
      institution: 'Международная академия',
      year: 2018,
      image: '/certificates/cert-2.jpg'
    },
    {
      id: 3,
      title: 'Психологическое консультирование',
      institution: 'МГУ им. М.В. Ломоносова',
      year: 2008,
      image: '/certificates/cert-3.jpg'
    },
    {
      id: 4,
      title: 'Метафорические карты',
      institution: 'Центр психологических технологий',
      year: 2020,
      image: '/certificates/cert-4.jpg'
    }
  ];

  const nextCertificate = () => {
    setCurrentCertificate((prev) => (prev + 1) % certificates.length);
  };

  const prevCertificate = () => {
    setCurrentCertificate((prev) => (prev - 1 + certificates.length) % certificates.length);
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

  return (
    <section id="authority" className="py-20 bg-gradient-to-b from-slate-50 to-white">
      <div className="container mx-auto px-4">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          className="text-center mb-16"
        >
          <motion.div variants={itemVariants} className="mb-6">
            <Badge variant="outline" className="bg-yellow-50 text-yellow-600 border-yellow-200 px-4 py-2">
              <Award className="w-4 h-4 mr-2" />
              Профессиональный опыт
            </Badge>
          </motion.div>

          <motion.h2 
            variants={itemVariants}
            className="text-3xl md:text-4xl lg:text-5xl font-bold text-slate-800 mb-6"
          >
            Почему мне доверяют{' '}
            <span className="text-yellow-600">сложные жизненные истории</span>
          </motion.h2>

          <motion.p 
            variants={itemVariants}
            className="text-xl text-slate-600 max-w-3xl mx-auto"
          >
            За годы практики я помогла тысячам людей найти ответы на самые важные вопросы. 
            Мой опыт — это ваша уверенность в результате.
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
                <Card className="text-center hover:shadow-lg transition-shadow duration-300">
                  <CardContent className="p-6">
                    <div className="w-12 h-12 bg-yellow-100 rounded-xl flex items-center justify-center mx-auto mb-4">
                      <IconComponent className="w-6 h-6 text-yellow-600" />
                    </div>
                    <div className="text-3xl font-bold text-slate-800 mb-2">
                      <AnimatedCounter 
                        end={credential.number} 
                        suffix={credential.suffix}
                        duration={2}
                      />
                    </div>
                    <div className="font-semibold text-slate-700 mb-2">
                      {credential.label}
                    </div>
                    <p className="text-sm text-slate-500">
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
              <Card className="bg-gradient-to-br from-yellow-50 to-orange-50 border-yellow-200">
                <CardContent className="p-8">
                  <div className="flex items-center gap-4 mb-6">
                    <div className="w-16 h-16 bg-gradient-to-br from-yellow-400 to-orange-400 rounded-full flex items-center justify-center text-white font-bold text-xl">
                      В
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-slate-800">Виктория</h3>
                      <p className="text-slate-600">Практикующий психолог, автор методик</p>
                    </div>
                  </div>
                  
                  <blockquote className="text-slate-700 leading-relaxed mb-6 italic">
                    &quot;Моя философия проста: каждый человек уже знает ответы на свои вопросы. 
                    Моя задача — создать безопасное пространство, где эти ответы могут проявиться. 
                    Игровой формат позволяет обойти защиты разума и добраться до истинной мудрости души.&quot;
                  </blockquote>

                  <div className="space-y-3 text-sm text-slate-600">
                    <div className="flex items-center gap-2">
                      <Star className="w-4 h-4 text-yellow-500" />
                      <span>Специализация: семейная терапия, расстановки, трансформационные игры</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Award className="w-4 h-4 text-yellow-500" />
                      <span>Образование: МГУ, повышение квалификации в Европе</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <BookOpen className="w-4 h-4 text-yellow-500" />
                      <span>Автор курса &quot;Игры для жизни&quot;, ведущая семинаров</span>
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
              <h3 className="text-2xl font-bold text-slate-800 mb-6 text-center lg:text-left">
                Сертификаты и дипломы
              </h3>
              
              <div className="relative">
                <Card className="overflow-hidden">
                  <CardContent className="p-0">
                    <div className="aspect-[4/3] bg-gradient-to-br from-blue-50 to-indigo-50 flex items-center justify-center relative">
                      {/* Mock certificate */}
                      <div className="text-center p-8">
                        <Award className="w-16 h-16 text-blue-600 mx-auto mb-4" />
                        <h4 className="text-lg font-bold text-slate-800 mb-2">
                          {certificates[currentCertificate].title}
                        </h4>
                        <p className="text-slate-600 mb-2">
                          {certificates[currentCertificate].institution}
                        </p>
                        <p className="text-sm text-slate-500">
                          {certificates[currentCertificate].year} год
                        </p>
                        <Button 
                          variant="outline" 
                          size="sm" 
                          className="mt-4"
                        >
                          <ExternalLink className="w-4 h-4 mr-2" />
                          Посмотреть
                        </Button>
                      </div>

                      {/* Navigation arrows */}
                      <button
                        onClick={prevCertificate}
                        className="absolute left-2 top-1/2 -translate-y-1/2 w-8 h-8 bg-white rounded-full shadow-md flex items-center justify-center hover:bg-slate-50 transition-colors"
                      >
                        <ChevronLeft className="w-4 h-4 text-slate-600" />
                      </button>
                      
                      <button
                        onClick={nextCertificate}
                        className="absolute right-2 top-1/2 -translate-y-1/2 w-8 h-8 bg-white rounded-full shadow-md flex items-center justify-center hover:bg-slate-50 transition-colors"
                      >
                        <ChevronRight className="w-4 h-4 text-slate-600" />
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
                        currentCertificate === index ? 'bg-blue-600' : 'bg-slate-300'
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