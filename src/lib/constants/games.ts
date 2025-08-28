export interface Game {
  id: string;
  title: string;
  description: string;
  category: GameCategory;
  format: GameFormat;
  duration: GameDuration;
  price: number;
  result: string;
  targetAudience: string;
  image?: string;
}

export type GameCategory =
  | "relationships"
  | "money"
  | "health"
  | "self-realization";
export type GameFormat = "individual" | "couple" | "group";
export type GameDuration = "2-3h" | "4-6h" | "8h";

export const GAME_CATEGORIES: Record<
  GameCategory,
  { label: string; description: string }
> = {
  relationships: {
    label: "Отношения",
    description: "Семья, партнерство, дружба, родительство",
  },
  money: {
    label: "Деньги",
    description: "Финансовое благополучие, денежные блоки, изобилие",
  },
  health: {
    label: "Здоровье",
    description: "Физическое и эмоциональное здоровье, энергия",
  },
  "self-realization": {
    label: "Самореализация",
    description: "Призвание, творчество, личностный рост",
  },
};

export const GAME_FORMATS: Record<
  GameFormat,
  { label: string; description: string }
> = {
  individual: {
    label: "Индивидуально",
    description: "Один на один с психологом",
  },
  couple: {
    label: "Для пар",
    description: "Совместная работа партнеров",
  },
  group: {
    label: "Группа",
    description: "Групповая динамика 4-8 человек",
  },
};

export const GAME_DURATIONS: Record<
  GameDuration,
  { label: string; description: string }
> = {
  "2-3h": {
    label: "2-3 часа",
    description: "Экспресс-формат для быстрого результата",
  },
  "4-6h": {
    label: "4-6 часов",
    description: "Глубокая проработка с перерывами",
  },
  "8h": {
    label: "8 часов",
    description: "Интенсивная трансформация за день",
  },
};

export const GAMES: Game[] = [
  // Отношения
  {
    id: "family-constellation",
    title: "Семейная расстановка",
    description:
      "Увидеть скрытые семейные динамики и найти решение конфликтов через системную работу",
    category: "relationships",
    format: "individual",
    duration: "4-6h",
    price: 12000,
    result: "Понимание семейных паттернов, исцеление родовых травм",
    targetAudience:
      "Те, кто повторяет семейные сценарии, имеет сложные отношения с родителями",
  },
  {
    id: "relationship-game",
    title: "Игра отношений",
    description:
      "Проработка парных конфликтов и поиск новых способов взаимодействия",
    category: "relationships",
    format: "couple",
    duration: "4-6h",
    price: 18000,
    result: "Восстановление близости, новые способы общения",
    targetAudience: "Пары в кризисе, желающие сохранить отношения",
  },
  {
    id: "inner-child",
    title: "Исцеление внутреннего ребенка",
    description: "Работа с детскими травмами и блоками через игровые техники",
    category: "relationships",
    format: "individual",
    duration: "2-3h",
    price: 8000,
    result: "Принятие себя, освобождение от детских обид",
    targetAudience: "Те, кто чувствует связь проблем с детством",
  },

  // Деньги
  {
    id: "money-blueprint",
    title: "Денежный код",
    description: "Выявление и трансформация ограничивающих убеждений о деньгах",
    category: "money",
    format: "individual",
    duration: "4-6h",
    price: 15000,
    result: "Новые установки об изобилии, конкретный план увеличения доходов",
    targetAudience:
      "Те, кто хочет увеличить доходы, но сталкивается с внутренними блоками",
  },
  {
    id: "abundance-game",
    title: "Игра изобилия",
    description: "Групповая работа с денежными блоками и программами бедности",
    category: "money",
    format: "group",
    duration: "8h",
    price: 25000,
    result: "Освобождение от программ бедности, новое отношение к деньгам",
    targetAudience:
      "Предприниматели и те, кто готов кардинально изменить финансовую жизнь",
  },

  // Здоровье
  {
    id: "body-wisdom",
    title: "Мудрость тела",
    description:
      "Работа с психосоматическими проблемами через телесные практики",
    category: "health",
    format: "individual",
    duration: "2-3h",
    price: 10000,
    result: "Понимание телесных сигналов, снижение психосоматических симптомов",
    targetAudience: "Те, кто имеет хронические заболевания, психосоматику",
  },
  {
    id: "energy-restoration",
    title: "Восстановление энергии",
    description:
      "Поиск источников энергетических утечек и способов восстановления",
    category: "health",
    format: "individual",
    duration: "4-6h",
    price: 12000,
    result: "Повышение энергии, понимание своих ресурсов",
    targetAudience:
      "Те, кто чувствует хроническую усталость, эмоциональное выгорание",
  },

  // Самореализация
  {
    id: "life-purpose",
    title: "Поиск предназначения",
    description: "Глубокая работа с призванием и жизненной миссией",
    category: "self-realization",
    format: "individual",
    duration: "8h",
    price: 20000,
    result: "Ясность в жизненных целях, конкретные шаги к призванию",
    targetAudience: "Те, кто ищет смысл жизни, находится на перепутье",
  },
  {
    id: "creative-blocks",
    title: "Освобождение творчества",
    description: "Работа с творческими блоками и страхами самовыражения",
    category: "self-realization",
    format: "group",
    duration: "4-6h",
    price: 15000,
    result: "Раскрытие творческого потенциала, преодоление страхов",
    targetAudience: "Творческие люди, испытывающие блоки в самовыражении",
  },
  {
    id: "personal-power",
    title: "Возвращение силы",
    description: "Работа с утраченной личной силой и уверенностью в себе",
    category: "self-realization",
    format: "individual",
    duration: "2-3h",
    price: 9000,
    result: "Повышение самооценки, возвращение уверенности",
    targetAudience:
      "Те, кто чувствует себя жертвой обстоятельств, потерял веру в себя",
  },
];
