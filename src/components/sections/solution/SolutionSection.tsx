'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Card, CardContent } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Badge } from '@/components/ui/badge';
import { Shield, Eye, Zap, Heart, Star, Clock } from 'lucide-react';

export function SolutionSection() {
  const [activeTab, setActiveTab] = useState('story');

  const benefits = [
    {
      id: 'bypass-resistance',
      icon: Shield,
      title: 'Обходим сопротивление',
      description: 'психика не защищается от игры',
      details: 'Когда мы играем, наш разум расслабляется и перестает выстраивать защитные барьеры. Игровой формат воспринимается как безопасное пространство, где можно экспериментировать и открываться новому без страха осуждения.',
      examples: ['Нет страха "как меня поймут"', 'Отсутствует сопротивление изменениям', 'Легче говорить о болезненных темах']
    },
    {
      id: 'see-system',
      icon: Eye, 
      title: 'Видим систему целиком',
      description: 'карты и фигуры показывают скрытые связи',
      details: 'Жизнь — это сложная система взаимосвязей. Игровые инструменты позволяют увидеть эту систему со стороны, как карту местности. Становятся видны причинно-следственные связи, которые раньше были скрыты.',
      examples: ['Связь детских травм с текущими проблемами', 'Влияние семейных паттернов на отношения', 'Корни финансовых блоков']
    },
    {
      id: 'fast-result',
      icon: Zap,
      title: 'Результат за одну сессию',
      description: '2-8 часов вместо месяцев терапии',
      details: 'Интенсивная работа в игровом формате позволяет за одну встречу пройти путь, на который в классической терапии уходят месяцы. Концентрированное погружение дает мощный трансформационный импульс.',
      examples: ['Ключевые инсайты уже в первый час', 'Конкретный план действий в конце сессии', 'Ощутимые изменения сразу после игры']
    }
  ];

  const storyPoints = [
    {
      title: 'От классической психологии',
      description: 'Долгие годы работала в традиционном формате — беседы, анализ, медленные изменения.'
    },
    {
      title: 'К играм-трансформациям', 
      description: 'Открыла для себя силу игровых методик — и поразилась скорости и глубине результатов.'
    },
    {
      title: 'Интеграция 8 методик',
      description: 'Соединила лучшее из разных подходов в единую игровую систему.'
    }
  ];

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
    <section id="solution" className="py-20 bg-gradient-to-b from-slate-50 to-white">
      <div className="container mx-auto px-4">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          className="text-center mb-12"
        >
          <motion.div variants={itemVariants} className="mb-6">
            <Badge variant="outline" className="bg-green-50 text-green-600 border-green-200 px-4 py-2">
              <Heart className="w-4 h-4 mr-2" />
              Решение найдено
            </Badge>
          </motion.div>

          <motion.h2 
            variants={itemVariants}
            className="text-3xl md:text-4xl lg:text-5xl font-bold text-slate-800 mb-6"
          >
            Психологические игры:
            <br />
            <span className="text-blue-600">когда терапия не похожа на терапию</span>
          </motion.h2>

          <motion.p 
            variants={itemVariants}
            className="text-xl text-slate-600 max-w-3xl mx-auto"
          >
            История о том, как я нашла способ помогать людям быстрее, глубже и безопаснее
          </motion.p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="max-w-6xl mx-auto"
        >
          <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
            <TabsList className="grid w-full grid-cols-2 h-auto p-1 bg-white shadow-sm">
              <TabsTrigger 
                value="story" 
                className="text-base font-semibold py-4 data-[state=active]:bg-blue-600 data-[state=active]:text-white"
              >
                <Star className="w-5 h-5 mr-2" />
                Моя история
              </TabsTrigger>
              <TabsTrigger 
                value="benefits" 
                className="text-base font-semibold py-4 data-[state=active]:bg-blue-600 data-[state=active]:text-white"
              >
                <Zap className="w-5 h-5 mr-2" />
                3 преимущества метода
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
                        <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center text-white font-bold text-sm">
                          {index + 1}
                        </div>
                      </div>
                      <div>
                        <h4 className="font-semibold text-slate-800 mb-2">{point.title}</h4>
                        <p className="text-slate-600">{point.description}</p>
                      </div>
                    </motion.div>
                  ))}
                </div>

                {/* Story card */}
                <Card className="bg-gradient-to-br from-blue-50 to-indigo-50 border-blue-200">
                  <CardContent className="p-8">
                    <div className="mb-6">
                      <div className="w-20 h-20 bg-blue-100 rounded-full flex items-center justify-center mb-4">
                        <Heart className="w-10 h-10 text-blue-600" />
                      </div>
                      <h3 className="text-xl font-bold text-slate-800 mb-4">
                        Виктория, ваш проводник в мир изменений
                      </h3>
                    </div>
                    
                    <blockquote className="text-slate-700 italic leading-relaxed mb-6">
                      &quot;Помню свою первую игру-расстановку. Клиент годами ходил к терапевтам, 
                      а за 4 часа мы вскрыли корень его семейного конфликта. Он плакал от облегчения: 
                      &apos;Наконец-то я понял, что происходило!&apos; 
                      <br /><br />
                      Тогда я поняла — игры не развлечение, а мощный инструмент трансформации.&quot;
                    </blockquote>

                    <div className="flex items-center gap-4 text-sm text-slate-600">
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
                      <Card className="h-full hover:shadow-lg transition-shadow duration-300">
                        <CardContent className="p-6">
                          <div className="mb-4">
                            <div className={`w-12 h-12 rounded-lg flex items-center justify-center mb-4 ${
                              index === 0 ? 'bg-green-100' : 
                              index === 1 ? 'bg-blue-100' : 'bg-purple-100'
                            }`}>
                              <IconComponent className={`w-6 h-6 ${
                                index === 0 ? 'text-green-600' : 
                                index === 1 ? 'text-blue-600' : 'text-purple-600'
                              }`} />
                            </div>
                            <h3 className="text-lg font-bold text-slate-800 mb-2">
                              {benefit.title}
                            </h3>
                            <p className="text-sm text-slate-600 font-medium mb-4">
                              {benefit.description}
                            </p>
                          </div>
                          
                          <p className="text-slate-600 text-sm mb-4 leading-relaxed">
                            {benefit.details}
                          </p>

                          <div className="space-y-2">
                            <p className="text-xs font-semibold text-slate-500 uppercase tracking-wide">
                              Например:
                            </p>
                            {benefit.examples.map((example, idx) => (
                              <div key={idx} className="flex items-start gap-2 text-sm text-slate-600">
                                <div className="w-1.5 h-1.5 bg-blue-400 rounded-full mt-2 flex-shrink-0" />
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