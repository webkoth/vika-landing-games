"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { CheckCircle, Send } from "lucide-react";

const formSchema = z.object({
  name: z.string().min(2, {
    message: "Имя должно содержать минимум 2 символа",
  }),
  phone: z
    .string()
    .regex(
      /^(\+7|8)?[\s\-]?\(?[0-9]{3}\)?[\s\-]?[0-9]{3}[\s\-]?[0-9]{2}[\s\-]?[0-9]{2}$/,
      {
        message: "Введите корректный номер телефона",
      },
    ),
  email: z
    .string()
    .email({
      message: "Введите корректный email",
    })
    .optional()
    .or(z.literal("")),
  game: z.string().min(1, {
    message: "Выберите игру",
  }),
  message: z.string().optional(),
});

type FormData = z.infer<typeof formSchema>;

interface ContactFormProps {
  buttonText?: string;
  buttonClassName?: string;
  selectedGame?: string;
}

export function ContactForm({
  buttonText = "Записаться на игру",
  buttonClassName = "",
  selectedGame = "",
}: ContactFormProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const form = useForm<FormData>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: "",
      phone: "",
      email: "",
      game: selectedGame,
      message: "",
    },
  });

  async function onSubmit(values: FormData) {
    setIsSubmitting(true);

    // Симуляция отправки формы
    await new Promise((resolve) => setTimeout(resolve, 2000));

    console.log("Form submitted:", values);

    setIsSubmitting(false);
    setIsSuccess(true);

    // Закрыть диалог через 3 секунды после успешной отправки
    setTimeout(() => {
      setIsOpen(false);
      setIsSuccess(false);
      form.reset();
    }, 3000);
  }

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger asChild>
        <Button className={buttonClassName}>{buttonText}</Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[425px]">
        {isSuccess ? (
          <div className="flex flex-col items-center justify-center py-8">
            <CheckCircle className="h-16 w-16 text-green-500 mb-4" />
            <h3 className="text-xl font-bold mb-2">Заявка отправлена!</h3>
            <p className="text-center text-muted-foreground">
              Мы свяжемся с вами в ближайшее время для уточнения деталей
            </p>
          </div>
        ) : (
          <>
            <DialogHeader>
              <DialogTitle>Запись на трансформационную игру</DialogTitle>
              <DialogDescription>
                Заполните форму, и мы свяжемся с вами для выбора удобного
                времени
              </DialogDescription>
            </DialogHeader>
            <Form {...form}>
              <form
                onSubmit={form.handleSubmit(onSubmit)}
                className="space-y-4"
              >
                <FormField
                  control={form.control}
                  name="name"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Имя *</FormLabel>
                      <FormControl>
                        <Input placeholder="Ваше имя" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="phone"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Телефон *</FormLabel>
                      <FormControl>
                        <Input placeholder="+7 (999) 999-99-99" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="email"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Email</FormLabel>
                      <FormControl>
                        <Input placeholder="email@example.com" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="game"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Выберите игру *</FormLabel>
                      <Select
                        onValueChange={field.onChange}
                        defaultValue={field.value}
                      >
                        <FormControl>
                          <SelectTrigger>
                            <SelectValue placeholder="Выберите игру" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          <SelectItem value="lila">Лила Чакра</SelectItem>
                          <SelectItem value="man-woman">
                            Мужчина и Женщина
                          </SelectItem>
                          <SelectItem value="money-flow">
                            Денежный поток
                          </SelectItem>
                          <SelectItem value="destiny">
                            Предназначение
                          </SelectItem>
                          <SelectItem value="metaphoric">
                            Метафорические карты
                          </SelectItem>
                          <SelectItem value="inner-child">
                            Внутренний ребенок
                          </SelectItem>
                          <SelectItem value="resource">
                            Ресурсное состояние
                          </SelectItem>
                          <SelectItem value="antistress">Антистресс</SelectItem>
                          <SelectItem value="consultation">
                            Консультация по выбору
                          </SelectItem>
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="message"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Сообщение</FormLabel>
                      <FormControl>
                        <Textarea
                          placeholder="Расскажите о вашем запросе (необязательно)"
                          className="resize-none"
                          {...field}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <Button
                  type="submit"
                  className="w-full"
                  disabled={isSubmitting}
                >
                  {isSubmitting ? (
                    "Отправка..."
                  ) : (
                    <>
                      <Send className="mr-2 h-4 w-4" />
                      Отправить заявку
                    </>
                  )}
                </Button>
              </form>
            </Form>
          </>
        )}
      </DialogContent>
    </Dialog>
  );
}
