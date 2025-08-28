export const seoConfig = {
  title: "Виктория | Трансформационные игры и психологические практики",
  description:
    "Безопасное пространство для решения сложных жизненных задач через игровые трансформационные практики. 15+ лет опыта, 8 методик, 2000+ трансформаций.",
  keywords: [
    "психолог",
    "трансформационные игры",
    "психологические практики",
    "терапия",
    "коучинг",
    "расстановки",
    "личностный рост",
    "семейная терапия",
    "психологическая помощь",
    "трансформация",
    "игровая терапия",
    "системные расстановки",
  ],
  author: "Виктория",
  siteUrl: "https://victoria-transform.ru",
  ogImage: "/og-image.jpg",
  twitterCard: "summary_large_image",
};

export function generateStructuredData() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      // Organization
      {
        "@type": "Organization",
        "@id": `${seoConfig.siteUrl}/#organization`,
        name: "Виктория - Трансформационные игры",
        url: seoConfig.siteUrl,
        logo: {
          "@type": "ImageObject",
          "@id": `${seoConfig.siteUrl}/#logo`,
          inLanguage: "ru-RU",
          url: `${seoConfig.siteUrl}/logo.png`,
          contentUrl: `${seoConfig.siteUrl}/logo.png`,
          width: 200,
          height: 200,
          caption: "Виктория - Трансформационные игры",
        },
      },
      // Person (Psychologist)
      {
        "@type": "Person",
        "@id": `${seoConfig.siteUrl}/#person`,
        name: "Виктория",
        jobTitle: "Психолог, специалист по трансформационным играм",
        description:
          "Практикующий психолог с 15+ летним опытом, специалист по игровым трансформационным методикам, семейным расстановкам",
        url: seoConfig.siteUrl,
        image: {
          "@type": "ImageObject",
          url: `${seoConfig.siteUrl}/victoria-photo.jpg`,
        },
        telephone: "+7-999-123-45-67",
        email: "victoria@transformgames.ru",
        address: {
          "@type": "PostalAddress",
          addressCountry: "RU",
          addressLocality: "Москва",
        },
        hasCredential: [
          {
            "@type": "EducationalOccupationalCredential",
            name: "Психологическое консультирование",
            credentialCategory: "degree",
            educationalLevel: "высшее образование",
          },
          {
            "@type": "EducationalOccupationalCredential",
            name: "Системные семейные расстановки",
            credentialCategory: "certificate",
          },
          {
            "@type": "EducationalOccupationalCredential",
            name: "Трансформационные игры",
            credentialCategory: "certificate",
          },
        ],
      },
      // Professional Service
      {
        "@type": "ProfessionalService",
        "@id": `${seoConfig.siteUrl}/#service`,
        name: "Трансформационные игры и психологические практики",
        description:
          "Профессиональные психологические услуги через игровые трансформационные методики",
        url: seoConfig.siteUrl,
        telephone: "+7-999-123-45-67",
        email: "victoria@transformgames.ru",
        priceRange: "8000-25000 RUB",
        paymentAccepted: ["Cash", "CreditCard", "BankTransfer"],
        currenciesAccepted: "RUB",
        areaServed: {
          "@type": "Country",
          name: "Russia",
        },
        availableLanguage: "Russian",
        serviceType: [
          "Психологическое консультирование",
          "Семейная терапия",
          "Трансформационные игры",
          "Системные расстановки",
          "Игровая терапия",
        ],
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: "Каталог психологических игр",
          itemListElement: [
            {
              "@type": "Offer",
              name: "Семейная расстановка",
              description:
                "Работа с семейными системами через расстановочную методику",
              price: "12000",
              priceCurrency: "RUB",
              availability: "https://schema.org/InStock",
              priceValidUntil: "2025-12-31",
            },
            {
              "@type": "Offer",
              name: "Денежный код",
              description:
                "Трансформация денежных блоков и ограничивающих убеждений",
              price: "15000",
              priceCurrency: "RUB",
              availability: "https://schema.org/InStock",
              priceValidUntil: "2025-12-31",
            },
            {
              "@type": "Offer",
              name: "Поиск предназначения",
              description: "Глубокая работа с призванием и жизненной миссией",
              price: "20000",
              priceCurrency: "RUB",
              availability: "https://schema.org/InStock",
              priceValidUntil: "2025-12-31",
            },
          ],
        },
        aggregateRating: {
          "@type": "AggregateRating",
          ratingValue: "5.0",
          reviewCount: "47",
          bestRating: "5",
          worstRating: "1",
        },
      },
      // Website
      {
        "@type": "WebSite",
        "@id": `${seoConfig.siteUrl}/#website`,
        url: seoConfig.siteUrl,
        name: "Виктория - Трансформационные игры",
        description: seoConfig.description,
        publisher: {
          "@id": `${seoConfig.siteUrl}/#organization`,
        },
        inLanguage: "ru-RU",
      },
      // FAQ Page
      {
        "@type": "FAQPage",
        "@id": `${seoConfig.siteUrl}/#faqpage`,
        mainEntity: [
          {
            "@type": "Question",
            name: "Чем игры отличаются от обычной терапии?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Традиционная терапия часто встречает сопротивление психики — мы защищаемся, рационализируем, избегаем болезненных тем. Игровой формат обходит эти защиты естественным способом.",
            },
          },
          {
            "@type": "Question",
            name: "Подойдёт ли мне, если я скептик?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Скептицизм — это нормально и даже полезно! Вам не нужно ни во что верить. Игры работают не на вере, а на практических механизмах: проекции, ассоциативном мышлении, системном видении.",
            },
          },
          {
            "@type": "Question",
            name: "Можно ли проводить игры онлайн?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Да! Онлайн-формат работает ничуть не хуже очного. У меня есть специальные цифровые колоды карт, виртуальная доска для расстановок.",
            },
          },
        ],
      },
    ],
  };
}
