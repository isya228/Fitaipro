export const FOOD_DATABASE = [
  { name: 'Куриная грудка', calories: 165, protein: 31, carbs: 0, fat: 3.6, per: '100г' },
  { name: 'Рис белый', calories: 130, protein: 2.7, carbs: 28, fat: 0.3, per: '100г' },
  { name: 'Овсянка', calories: 68, protein: 2.4, carbs: 12, fat: 1.4, per: '100г' },
  { name: 'Яйца', calories: 155, protein: 13, carbs: 1.1, fat: 11, per: '100г' },
  { name: 'Банан', calories: 89, protein: 1.1, carbs: 23, fat: 0.3, per: '100г' },
  { name: 'Греческий йогурт', calories: 59, protein: 10, carbs: 3.6, fat: 0.4, per: '100г' },
  { name: 'Лосось', calories: 208, protein: 20, carbs: 0, fat: 13, per: '100г' },
  { name: 'Брокколи', calories: 34, protein: 2.8, carbs: 7, fat: 0.4, per: '100г' },
  { name: 'Говядина', calories: 250, protein: 26, carbs: 0, fat: 15, per: '100г' },
  { name: 'Макароны', calories: 131, protein: 5, carbs: 25, fat: 1.1, per: '100г' },
  { name: 'Творог', calories: 98, protein: 11, carbs: 3.4, fat: 4.3, per: '100г' },
  { name: 'Орехи', calories: 607, protein: 15, carbs: 27, fat: 49, per: '100г' }
];

export const SPORTS = [
  { 
    id: 'football', 
    name: 'Футбол', 
    positions: ['Вратарь', 'Защитник', 'Полузащитник', 'Нападающий'],
    icon: '⚽',
    pros: ['Криштиану Роналду', 'Лионель Месси', 'Килиан Мбаппе']
  },
  { 
    id: 'basketball', 
    name: 'Баскетбол', 
    positions: ['Разыгрывающий', 'Атакующий защитник', 'Лёгкий форвард', 'Тяжёлый форвард', 'Центровой'],
    icon: '🏀',
    pros: ['Леброн Джеймс', 'Стефен Карри', 'Кевин Дюрант']
  },
  { 
    id: 'volleyball', 
    name: 'Волейбол', 
    positions: ['Связующий', 'Диагональный', 'Доигровщик', 'Центральный блокирующий', 'Либеро'],
    icon: '🏐',
    pros: ['Мэтт Андерсон', 'Уилфредо Леон']
  },
  { 
    id: 'tennis', 
    name: 'Теннис', 
    positions: ['Одиночный разряд', 'Парный разряд'],
    icon: '🎾',
    pros: ['Новак Джокович', 'Рафаэль Надаль']
  },
  { 
    id: 'swimming', 
    name: 'Плавание', 
    positions: ['Вольный стиль', 'Брасс', 'Баттерфляй', 'На спине'],
    icon: '🏊',
    pros: ['Майкл Фелпс', 'Кейти Ледеки']
  }
];

export const AI_MODELS = {
  openrouter: [
    'anthropic/claude-3.5-sonnet',
    'anthropic/claude-3-opus',
    'openai/gpt-4-turbo',
    'openai/gpt-4o',
    'google/gemini-pro-1.5',
    'meta-llama/llama-3.1-70b-instruct',
    'mistralai/mistral-large'
  ],
  openai: ['gpt-4-turbo', 'gpt-4o', 'gpt-4o-mini', 'gpt-3.5-turbo'],
  anthropic: ['claude-3-5-sonnet-20241022', 'claude-3-opus-20240229', 'claude-3-sonnet-20240229', 'claude-3-haiku-20240307']
};