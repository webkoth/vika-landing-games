"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Play, Star, Clock } from "lucide-react";

interface VideoModalProps {
  title: string;
  name: string;
  age?: number;
  problem: string;
  result: string;
  gameType: string;
  duration?: string;
  videoUrl?: string;
  trigger?: React.ReactNode;
}

export function VideoModal({
  name,
  age,
  problem,
  result,
  gameType,
  duration,
  trigger,
}: VideoModalProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);

  const defaultTrigger = (
    <div className="relative group cursor-pointer">
      <div className="aspect-video bg-gradient-to-br from-slate-800 to-slate-900 rounded-xl overflow-hidden relative">
        <div className="absolute inset-0 flex items-center justify-center">
          <motion.div
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            className="w-16 h-16 bg-white rounded-full flex items-center justify-center shadow-lg group-hover:shadow-xl transition-shadow"
          >
            <Play className="w-6 h-6 text-foreground ml-1" />
          </motion.div>
        </div>
        <div className="absolute bottom-4 left-4 text-primary-foreground">
          <p className="text-sm opacity-80">Видеоотзыв</p>
          <p className="font-semibold">
            {name}
            {age && `, ${age} лет`}
          </p>
        </div>
        <div className="absolute top-4 right-4">
          <Badge className="bg-primary text-primary-foreground">
            {gameType}
          </Badge>
        </div>
      </div>
    </div>
  );

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger asChild>{trigger || defaultTrigger}</DialogTrigger>
      <DialogContent className="max-w-4xl w-full max-h-[90vh] overflow-y-auto p-0">
        <div className="relative">
          {/* Video Player */}
          <div className="relative aspect-video bg-black">
            {!isPlaying ? (
              // Video Placeholder
              <div className="absolute inset-0 bg-gradient-to-br from-slate-800 to-slate-900 flex items-center justify-center">
                <Button
                  onClick={() => setIsPlaying(true)}
                  size="lg"
                  className="bg-white hover:bg-muted text-foreground"
                >
                  <Play className="w-6 h-6 mr-2 ml-1" />
                  Воспроизвести видео
                </Button>
              </div>
            ) : (
              // Mock Video Player (replace with actual video component)
              <div className="absolute inset-0 bg-background flex items-center justify-center">
                <div className="text-primary-foreground text-center">
                  <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto mb-4">
                    <Play className="w-8 h-8" />
                  </div>
                  <p className="text-lg font-semibold mb-2">
                    Видеоотзыв воспроизводится
                  </p>
                  <p className="text-muted-foreground">
                    {name}: &quot;{result}&quot;
                  </p>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setIsPlaying(false)}
                    className="mt-4 border-white text-primary-foreground hover:bg-white/10"
                  >
                    Пауза
                  </Button>
                </div>
              </div>
            )}
          </div>

          {/* Content */}
          <div className="p-6">
            <DialogHeader>
              <DialogTitle className="text-2xl font-bold text-foreground mb-2">
                {result}
              </DialogTitle>
              <div className="flex items-center gap-4 text-sm text-muted-foreground mb-4">
                <span>
                  {name}
                  {age && `, ${age} лет`}
                </span>
                <Badge variant="outline">{gameType}</Badge>
                {duration && (
                  <div className="flex items-center gap-1">
                    <Clock className="w-4 h-4" />
                    <span>{duration}</span>
                  </div>
                )}
              </div>
            </DialogHeader>

            <div className="space-y-4">
              <div>
                <h4 className="font-semibold text-foreground mb-2">
                  Исходная проблема:
                </h4>
                <p className="text-foreground leading-relaxed">{problem}</p>
              </div>

              <div>
                <h4 className="font-semibold text-foreground mb-2">
                  Результат:
                </h4>
                <p className="text-foreground leading-relaxed">{result}</p>
              </div>

              <div className="flex items-center justify-between pt-4 border-t border-slate-200">
                <div className="flex items-center gap-1">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className="w-4 h-4 fill-yellow-400 text-yellow-400"
                    />
                  ))}
                  <span className="text-sm text-muted-foreground ml-2">
                    5.0
                  </span>
                </div>
                <Button
                  onClick={() => {
                    setIsOpen(false);
                    // Scroll to CTA section
                    const element = document.querySelector("#cta");
                    if (element) {
                      element.scrollIntoView({ behavior: "smooth" });
                    }
                  }}
                  className="bg-primary hover:shadow-xl"
                >
                  Хочу такой же результат
                </Button>
              </div>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}

// Usage example component
export function VideoTestimonialCard({
  testimonial,
}: {
  testimonial: {
    id: string;
    name: string;
    age?: number;
    problem: string;
    result: string;
    gameType: string;
    duration?: string;
    videoUrl?: string;
  };
}) {
  return (
    <VideoModal
      title={testimonial.result}
      name={testimonial.name}
      age={testimonial.age}
      problem={testimonial.problem}
      result={testimonial.result}
      gameType={testimonial.gameType}
      duration={testimonial.duration}
      videoUrl={testimonial.videoUrl}
    />
  );
}
