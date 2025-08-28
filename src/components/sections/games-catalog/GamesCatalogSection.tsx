"use client";

import { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  GAMES,
  GAME_CATEGORIES,
  GAME_FORMATS,
  GAME_DURATIONS,
  type GameCategory,
  type GameFormat,
  type GameDuration,
} from "@/lib/constants/games";
import {
  Heart,
  DollarSign,
  Activity,
  Target,
  User,
  Users,
  Users2,
  Clock,
  ArrowRight,
  Filter,
} from "lucide-react";

const categoryIcons = {
  relationships: Heart,
  money: DollarSign,
  health: Activity,
  "self-realization": Target,
};

const formatIcons = {
  individual: User,
  couple: Users,
  group: Users2,
};

export function GamesCatalogSection() {
  const [selectedCategory, setSelectedCategory] = useState<
    GameCategory | "all"
  >("all");
  const [selectedFormat, setSelectedFormat] = useState<GameFormat | "all">(
    "all",
  );
  const [selectedDuration, setSelectedDuration] = useState<
    GameDuration | "all"
  >("all");
  const [hoveredGame, setHoveredGame] = useState<string | null>(null);

  const filteredGames = useMemo(() => {
    return GAMES.filter((game) => {
      if (selectedCategory !== "all" && game.category !== selectedCategory)
        return false;
      if (selectedFormat !== "all" && game.format !== selectedFormat)
        return false;
      if (selectedDuration !== "all" && game.duration !== selectedDuration)
        return false;
      return true;
    });
  }, [selectedCategory, selectedFormat, selectedDuration]);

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

  const gameVariants = {
    hidden: { opacity: 0, scale: 0.9 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: { duration: 0.3 },
    },
    exit: {
      opacity: 0,
      scale: 0.9,
      transition: { duration: 0.2 },
    },
  };

  return (
    <section id="games" className="py-20 relative overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/4 left-20 w-40 h-40 bg-accent/10 rounded-full opacity-50 blur-xl" />
        <div className="absolute bottom-40 right-16 w-28 h-28 bg-primary/15 rounded-full opacity-40 blur-xl" />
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
              className="bg-purple-50 text-purple-600 border-purple-200 px-4 py-2"
            >
              <Target className="w-4 h-4 mr-2" />
              Каталог трансформаций
            </Badge>
          </motion.div>

          <motion.h2
            variants={itemVariants}
            className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6"
          >
            Выберите игру под{" "}
            <span className="text-gradient">вашу ситуацию</span>
          </motion.h2>

          <motion.p
            variants={itemVariants}
            className="text-xl text-muted-foreground max-w-3xl mx-auto"
          >
            Каждая игра — это путешествие к себе настоящему. Найдите то, что
            откликается именно вам.
          </motion.p>
        </motion.div>

        {/* Filters */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.5 }}
          className="mb-12"
        >
          <div className="glassmorphism-card rounded-2xl p-6">
            <div className="flex items-center gap-2 mb-6">
              <Filter className="w-5 h-5 text-muted-foreground" />
              <span className="font-semibold">Найти подходящую игру:</span>
            </div>

            <div className="space-y-6">
              {/* Category filter */}
              <div>
                <h4 className="font-medium mb-3">По теме:</h4>
                <div className="flex flex-wrap gap-2">
                  <Button
                    variant={selectedCategory === "all" ? "default" : "outline"}
                    size="sm"
                    onClick={() => setSelectedCategory("all")}
                    className="h-auto py-2 min-h-[40px] touch-manipulation text-xs sm:text-sm"
                  >
                    Все темы
                  </Button>
                  {Object.entries(GAME_CATEGORIES).map(([key, category]) => {
                    const IconComponent = categoryIcons[key as GameCategory];
                    return (
                      <Button
                        key={key}
                        variant={
                          selectedCategory === key ? "default" : "outline"
                        }
                        size="sm"
                        onClick={() => setSelectedCategory(key as GameCategory)}
                        className="h-auto py-2 min-h-[40px] touch-manipulation text-xs sm:text-sm"
                      >
                        <IconComponent className="w-3 h-3 sm:w-4 sm:h-4 mr-1 sm:mr-2" />
                        <span className="hidden sm:inline">
                          {category.label}
                        </span>
                        <span className="sm:hidden">
                          {category.label.split(" ")[0]}
                        </span>
                      </Button>
                    );
                  })}
                </div>
              </div>

              {/* Format filter */}
              <div>
                <h4 className="font-medium mb-3">По формату:</h4>
                <div className="flex flex-wrap gap-2">
                  <Button
                    variant={selectedFormat === "all" ? "default" : "outline"}
                    size="sm"
                    onClick={() => setSelectedFormat("all")}
                    className="h-auto py-2 min-h-[40px] touch-manipulation text-xs sm:text-sm"
                  >
                    Любой формат
                  </Button>
                  {Object.entries(GAME_FORMATS).map(([key, format]) => {
                    const IconComponent = formatIcons[key as GameFormat];
                    return (
                      <Button
                        key={key}
                        variant={selectedFormat === key ? "default" : "outline"}
                        size="sm"
                        onClick={() => setSelectedFormat(key as GameFormat)}
                        className="h-auto py-2 min-h-[40px] touch-manipulation text-xs sm:text-sm"
                      >
                        <IconComponent className="w-3 h-3 sm:w-4 sm:h-4 mr-1 sm:mr-2" />
                        {format.label}
                      </Button>
                    );
                  })}
                </div>
              </div>

              {/* Duration filter */}
              <div>
                <h4 className="font-medium mb-3">По длительности:</h4>
                <div className="flex flex-wrap gap-2">
                  <Button
                    variant={selectedDuration === "all" ? "default" : "outline"}
                    size="sm"
                    onClick={() => setSelectedDuration("all")}
                    className="h-auto py-2 min-h-[40px] touch-manipulation text-xs sm:text-sm"
                  >
                    <span className="hidden sm:inline">Любая длительность</span>
                    <span className="sm:hidden">Любая</span>
                  </Button>
                  {Object.entries(GAME_DURATIONS).map(([key, duration]) => (
                    <Button
                      key={key}
                      variant={selectedDuration === key ? "default" : "outline"}
                      size="sm"
                      onClick={() => setSelectedDuration(key as GameDuration)}
                      className="h-auto py-2 min-h-[40px] touch-manipulation text-xs sm:text-sm"
                    >
                      <Clock className="w-3 h-3 sm:w-4 sm:h-4 mr-1 sm:mr-2" />
                      {duration.label}
                    </Button>
                  ))}
                </div>
              </div>
            </div>

            <div className="mt-6 text-center">
              <span className="text-sm text-muted-foreground">
                Найдено игр:{" "}
                <span className="font-semibold text-primary">
                  {filteredGames.length}
                </span>
              </span>
            </div>
          </div>
        </motion.div>

        {/* Games grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          <AnimatePresence mode="popLayout">
            {filteredGames.map((game) => {
              const CategoryIcon = categoryIcons[game.category];
              const FormatIcon = formatIcons[game.format];
              const isHovered = hoveredGame === game.id;

              // Game theme images
              const gameImages = {
                relationships:
                  "https://images.unsplash.com/photo-1516589178581-6cd7833ae3b2?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80",
                money:
                  "https://images.unsplash.com/photo-1579621970563-ebec7560ff3e?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80",
                health:
                  "https://images.unsplash.com/photo-1506126613408-eca07ce68773?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80",
                "self-realization":
                  "https://images.unsplash.com/photo-1499209974431-9dddcece7f88?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80",
              };

              return (
                <motion.div
                  key={game.id}
                  layout
                  variants={gameVariants}
                  initial="hidden"
                  animate="visible"
                  exit="exit"
                  whileHover={{ y: -8 }}
                  onHoverStart={() => setHoveredGame(game.id)}
                  onHoverEnd={() => setHoveredGame(null)}
                  className="h-full"
                >
                  <Card className="h-full glassmorphism-card hover:shadow-2xl transition-all duration-300 group cursor-pointer glassmorphism-hover overflow-hidden">
                    {/* Background Image */}
                    <div className="absolute inset-0 opacity-5">
                      <img
                        src={gameImages[game.category]}
                        alt=""
                        className="w-full h-full object-cover"
                      />
                    </div>

                    <CardContent className="p-6 flex flex-col h-full relative z-10">
                      {/* Header */}
                      <div className="flex items-start justify-between mb-4">
                        <div className="flex items-center gap-2">
                          <div className="w-10 h-10 glassmorphism rounded-lg flex items-center justify-center">
                            <CategoryIcon className="w-5 h-5 text-primary" />
                          </div>
                          <Badge variant="outline" className="text-xs">
                            {GAME_CATEGORIES[game.category].label}
                          </Badge>
                        </div>
                        <div className="text-right">
                          <div className="text-xl font-bold text-primary">
                            {game.price.toLocaleString("ru-RU")} ₽
                          </div>
                        </div>
                      </div>

                      {/* Title and description */}
                      <div className="flex-1 mb-4">
                        <h3 className="text-lg font-bold mb-2 group-hover:text-primary transition-colors">
                          {game.title}
                        </h3>
                        <p className="text-sm text-muted-foreground leading-relaxed mb-4">
                          {game.description}
                        </p>

                        {/* Expanded info on hover */}
                        <AnimatePresence>
                          {isHovered && (
                            <motion.div
                              initial={{ opacity: 0, height: 0 }}
                              animate={{ opacity: 1, height: "auto" }}
                              exit={{ opacity: 0, height: 0 }}
                              transition={{ duration: 0.2 }}
                              className="space-y-3"
                            >
                              <div>
                                <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wide mb-1">
                                  Результат:
                                </p>
                                <p className="text-sm text-foreground">
                                  {game.result}
                                </p>
                              </div>
                              <div>
                                <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wide mb-1">
                                  Для кого:
                                </p>
                                <p className="text-sm text-foreground">
                                  {game.targetAudience}
                                </p>
                              </div>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>

                      {/* Meta info */}
                      <div className="flex items-center justify-between text-sm text-muted-foreground mb-4">
                        <div className="flex items-center gap-1">
                          <FormatIcon className="w-4 h-4" />
                          <span>{GAME_FORMATS[game.format].label}</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <Clock className="w-4 h-4" />
                          <span>{GAME_DURATIONS[game.duration].label}</span>
                        </div>
                      </div>

                      {/* CTA Button */}
                      <Button
                        className="w-full group-hover:bg-blue-700 transition-colors min-h-[44px] touch-manipulation text-sm sm:text-base"
                        size="sm"
                      >
                        <span className="hidden sm:inline">
                          Записаться на игру
                        </span>
                        <span className="sm:hidden">Записаться</span>
                        <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
                      </Button>
                    </CardContent>
                  </Card>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>

        {filteredGames.length === 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center py-12"
          >
            <div className="w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Filter className="w-8 h-8 text-slate-400" />
            </div>
            <h3 className="text-xl font-semibold text-slate-700 mb-2">
              Игры не найдены
            </h3>
            <p className="text-slate-500">
              Попробуйте изменить фильтры или выбрать &quot;Все&quot;
            </p>
          </motion.div>
        )}
      </div>
    </section>
  );
}
