export interface ChecklistItem {
  id: string;
  text: string;
  category: "relationships" | "money" | "health" | "general";
  weight: number; // Вес для подсчета "проблемности"
}

export const CHECKLIST_ITEMS: ChecklistItem[] = [
  // Отношения
  {
    id: "same-problems",
    text: "Одни и те же проблемы возвращаются снова и снова",
    category: "general",
    weight: 3,
  },
  {
    id: "fear-judgment",
    text: "Страшно идти к психологу — вдруг осудят или не поймут",
    category: "general",
    weight: 2,
  },
  {
    id: "relationship-patterns",
    text: "Отношения разваливаются по одному и тому же сценарию",
    category: "relationships",
    weight: 3,
  },
  {
    id: "money-drain",
    text: "Деньги утекают, а откуда и почему — непонятно",
    category: "money",
    weight: 3,
  },
  {
    id: "children-distance",
    text: "Дети отдаляются, а как вернуть близость — неясно",
    category: "relationships",
    weight: 3,
  },
  {
    id: "chronic-fatigue",
    text: "Хроническая усталость, нет сил даже на простые дела",
    category: "health",
    weight: 2,
  },
  {
    id: "empty-inside",
    text: "Чувство пустоты внутри, потеря смысла жизни",
    category: "general",
    weight: 3,
  },
  {
    id: "anger-outbursts",
    text: "Срываюсь на близких, а потом мучаюсь чувством вины",
    category: "relationships",
    weight: 2,
  },
  {
    id: "fear-changes",
    text: "Хочу изменений, но боюсь сделать первый шаг",
    category: "general",
    weight: 2,
  },
  {
    id: "work-dissatisfaction",
    text: "Работа не приносит радости, но не знаю, что делать дальше",
    category: "general",
    weight: 2,
  },
  {
    id: "self-doubt",
    text: "Постоянно сомневаюсь в себе, боюсь принимать решения",
    category: "general",
    weight: 2,
  },
  {
    id: "isolation",
    text: "Чувствую себя одиноко даже среди людей",
    category: "relationships",
    weight: 3,
  },
];

// Сообщения в зависимости от количества выбранных пунктов
export const CHECKLIST_RESULTS = {
  low: {
    range: [0, 2],
    message:
      "У вас есть отдельные вызовы, с которыми можно справиться. Одна игра поможет найти корень проблемы и способы решения.",
    recommendation: "Рекомендую экспресс-формат 2-3 часа",
  },
  medium: {
    range: [3, 5],
    message:
      "Проблемы накапливаются и начинают влиять на качество жизни. Пора действовать, пока ситуация не усугубилась.",
    recommendation:
      "Рекомендую основной формат 4-6 часов для глубокой проработки",
  },
  high: {
    range: [6, 8],
    message:
      "Ситуация требует серьезного внимания. Проблемы переплетены и мешают полноценно жить. Но это решаемо!",
    recommendation: "Рекомендую интенсивный формат 8 часов или серию игр",
  },
  critical: {
    range: [9, 12],
    message:
      "Вы находитесь в кризисной точке. Именно сейчас психика наиболее готова к изменениям. Не откладывайте — начнем работать!",
    recommendation:
      "Рекомендую комплексный подход: несколько игр по разным направлениям",
  },
};

// Функция для определения результата
export function getChecklistResult(selectedCount: number) {
  for (const [key, result] of Object.entries(CHECKLIST_RESULTS)) {
    if (selectedCount >= result.range[0] && selectedCount <= result.range[1]) {
      return { level: key, ...result };
    }
  }
  return CHECKLIST_RESULTS.low;
}
