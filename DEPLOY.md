# 🚀 Инструкция по деплою

## Быстрый деплой на Vercel

### Вариант 1: Через GitHub (рекомендуется)

1. **Создайте репозиторий на GitHub:**
   ```bash
   # Создайте новый репозиторий на https://github.com/new
   # Назовите его например "vika-landing-games"
   ```

2. **Подключите локальный проект к GitHub:**
   ```bash
   git remote add origin https://github.com/YOUR_USERNAME/vika-landing-games.git
   git push -u origin main
   ```

3. **Деплой на Vercel:**
   - Зайдите на [vercel.com](https://vercel.com)
   - Нажмите "New Project"
   - Импортируйте ваш GitHub репозиторий
   - Vercel автоматически определит Next.js и развернет проект
   - Готово! Ваш сайт доступен по ссылке

### Вариант 2: Напрямую через Vercel CLI

1. **Установите Vercel CLI:**
   ```bash
   npm i -g vercel
   ```

2. **Залогиньтесь и деплойте:**
   ```bash
   vercel login
   vercel --prod
   ```

## Альтернативные платформы

### Netlify
1. Зайдите на [netlify.com](https://netlify.com)
2. Drag & drop папку `.next` после `npm run build`
3. Или подключите GitHub репозиторий

### Railway
1. Зайдите на [railway.app](https://railway.app)
2. Подключите GitHub репозиторий
3. Railway автоматически развернет Next.js приложение

### Render
1. Зайдите на [render.com](https://render.com)
2. Подключите GitHub репозиторий
3. Настройте build command: `npm run build`
4. Настройте start command: `npm run start`

## Переменные окружения

Если вы будете добавлять API ключи или другие секреты, создайте файл `.env.local`:

```env
# Пример переменных окружения
NEXT_PUBLIC_SITE_URL=https://your-domain.vercel.app
SENDGRID_API_KEY=your_api_key_here
DATABASE_URL=your_database_url_here
```

⚠️ **Важно:** Никогда не коммитьте файл `.env.local` в Git!

## Настройка домена

После деплоя на Vercel:
1. Зайдите в настройки проекта
2. Перейдите в раздел "Domains"
3. Добавьте ваш кастомный домен
4. Настройте DNS записи у вашего регистратора

## Мониторинг и аналитика

Добавьте в `app/layout.tsx`:
- Google Analytics
- Яндекс.Метрика
- Hotjar для UX аналитики

## Оптимизация SEO

- Добавьте `sitemap.xml`
- Настройте `robots.txt`
- Добавьте Open Graph мета-теги
- Настройте JSON-LD структурированные данные

## Готовый результат

После успешного деплоя вы получите:
- ✅ Полностью функциональный лендинг
- ✅ Автоматические деплои при push в GitHub
- ✅ SSL сертификат
- ✅ CDN для быстрой загрузки
- ✅ Мониторинг производительности

---

*Успешного деплоя! 🚀*