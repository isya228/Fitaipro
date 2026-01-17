import React, { useState, useEffect } from 'react';
import { Zap, Sun, Moon, Settings, Home, Utensils, Dumbbell, TrendingUp, Plus, MessageCircle, Award, Calculator, Camera, X, Send, Search, Target, Droplet, Flame, Activity, Timer, Check, Coffee, Apple, Brain, Heart, Users, BookOpen, ChevronRight, Edit, Trash2, BarChart3, Calendar } from 'lucide-react';

const FitAIPro = () => {
  const [activeTab, setActiveTab] = useState('home');
  const [darkMode, setDarkMode] = useState(true);
  const [loading, setLoading] = useState(true);
  
  const [showAIChat, setShowAIChat] = useState(false);
  const [showFoodSearch, setShowFoodSearch] = useState(false);
  const [showSportProfile, setShowSportProfile] = useState(false);
  const [showSettings, setShowSettings] = useState(false);
  const [showTDEECalc, setShowTDEECalc] = useState(false);
  const [showAddWorkout, setShowAddWorkout] = useState(false);
  
  const [userProfile, setUserProfile] = useState({
    name: 'Атлет',
    age: 25,
    height: 175,
    weight: 75,
    gender: 'male',
    activityLevel: 'moderate',
    goal: 'maintain'
  });

  const [userStats, setUserStats] = useState({
    calories: 0,
    caloriesGoal: 2200,
    protein: 0,
    proteinGoal: 150,
    carbs: 0,
    carbsGoal: 250,
    fat: 0,
    fatGoal: 70,
    water: 0,
    waterGoal: 8,
    steps: 0,
    stepsGoal: 10000
  });

  const [meals, setMeals] = useState([]);
  const [workouts, setWorkouts] = useState([]);
  
  const [apiProvider, setApiProvider] = useState('openrouter');
  const [apiKey, setApiKey] = useState('');
  const [selectedModel, setSelectedModel] = useState('anthropic/claude-3.5-sonnet');
  
  const [chatMessages, setChatMessages] = useState([]);
  const [chatInput, setChatInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [uploadedImage, setUploadedImage] = useState(null);
  
  const [foodSearch, setFoodSearch] = useState('');
  const [selectedFood, setSelectedFood] = useState(null);
  const [foodAmount, setFoodAmount] = useState(100);
  const [mealType, setMealType] = useState('breakfast');
  const [mealTime, setMealTime] = useState('');

  const [sportProfile, setSportProfile] = useState({
    sport: 'football',
    position: 'Нападающий',
    height: 180,
    weight: 75,
    age: 25,
    experience: 'intermediate',
    trainingDays: 5
  });

  const [progressData, setProgressData] = useState({
    weight: [75.5, 75.3, 75.1, 75.0, 74.8, 74.7, 75.0],
    calories: [2100, 2250, 2050, 2200, 2150, 2100, 1450],
    protein: [140, 155, 145, 150, 148, 142, 85],
    workouts: [1, 1, 0, 1, 1, 1, 0]
  });

  const [weeklyGoals, setWeeklyGoals] = useState({
    workouts: 5,
    calories: 15400,
    protein: 1050,
    water: 56
  });

  const FOOD_DATABASE = [
    { name: 'Куриная грудка', calories: 165, protein: 31, carbs: 0, fat: 3.6, per: '100г', category: 'Мясо' },
    { name: 'Рис белый', calories: 130, protein: 2.7, carbs: 28, fat: 0.3, per: '100г', category: 'Крупы' },
    { name: 'Овсянка', calories: 68, protein: 2.4, carbs: 12, fat: 1.4, per: '100г', category: 'Крупы' },
    { name: 'Яйца', calories: 155, protein: 13, carbs: 1.1, fat: 11, per: '100г', category: 'Яйца' },
    { name: 'Банан', calories: 89, protein: 1.1, carbs: 23, fat: 0.3, per: '100г', category: 'Фрукты' },
    { name: 'Греческий йогурт', calories: 59, protein: 10, carbs: 3.6, fat: 0.4, per: '100г', category: 'Молочное' },
    { name: 'Лосось', calories: 208, protein: 20, carbs: 0, fat: 13, per: '100г', category: 'Рыба' },
    { name: 'Брокколи', calories: 34, protein: 2.8, carbs: 7, fat: 0.4, per: '100г', category: 'Овощи' },
    { name: 'Говядина', calories: 250, protein: 26, carbs: 0, fat: 15, per: '100г', category: 'Мясо' },
    { name: 'Макароны', calories: 131, protein: 5, carbs: 25, fat: 1.1, per: '100г', category: 'Крупы' },
    { name: 'Творог', calories: 98, protein: 11, carbs: 3.4, fat: 4.3, per: '100г', category: 'Молочное' },
    { name: 'Орехи миндаль', calories: 607, protein: 15, carbs: 27, fat: 49, per: '100г', category: 'Орехи' },
    { name: 'Авокадо', calories: 160, protein: 2, carbs: 9, fat: 15, per: '100г', category: 'Фрукты' },
    { name: 'Гречка', calories: 92, protein: 3.4, carbs: 18, fat: 0.6, per: '100г', category: 'Крупы' },
    { name: 'Тунец', calories: 132, protein: 28, carbs: 0, fat: 1.3, per: '100г', category: 'Рыба' },
    { name: 'Сладкий картофель', calories: 86, protein: 1.6, carbs: 20, fat: 0.1, per: '100г', category: 'Овощи' }
  ];

  const WORKOUT_TEMPLATES = [
    { name: 'Бег', type: 'cardio', duration: 30, calories: 300, exercises: [] },
    { name: 'HIIT тренировка', type: 'cardio', duration: 20, calories: 280, exercises: [] },
    { name: 'Велосипед', type: 'cardio', duration: 45, calories: 350, exercises: [] },
    { name: 'Плавание', type: 'cardio', duration: 40, calories: 400, exercises: [] },
    { name: 'Верхняя часть тела', type: 'strength', duration: 50, calories: 220, exercises: [
      'Жим лёжа 4x10',
      'Подтягивания 3x8',
      'Жим гантелей 3x12',
      'Тяга штанги 4x10'
    ]},
    { name: 'Нижняя часть тела', type: 'strength', duration: 55, calories: 250, exercises: [
      'Приседания 4x12',
      'Становая тяга 4x8',
      'Выпады 3x15',
      'Жим ногами 4x12'
    ]},
    { name: 'Йога', type: 'flexibility', duration: 40, calories: 120, exercises: [] },
    { name: 'Растяжка', type: 'flexibility', duration: 20, calories: 50, exercises: [] }
  ];

  const SPORTS = [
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

  const AI_MODELS = {
    openrouter: [
      'anthropic/claude-3.5-sonnet',
      'anthropic/claude-3-opus',
      'openai/gpt-4-turbo',
      'openai/gpt-4o',
      'google/gemini-pro-1.5',
      'meta-llama/llama-3.1-70b-instruct'
    ],
    openai: ['gpt-4-turbo', 'gpt-4o', 'gpt-4o-mini', 'gpt-3.5-turbo'],
    anthropic: ['claude-3-5-sonnet-20241022', 'claude-3-opus-20240229', 'claude-3-haiku-20240307']
  };

  useEffect(() => {
    const loadData = () => {
      try {
        const profile = localStorage.getItem('userProfile');
        const stats = localStorage.getItem('userStats');
        const savedMeals = localStorage.getItem('meals');
        const savedWorkouts = localStorage.getItem('workouts');
        const progress = localStorage.getItem('progressData');
        const api = localStorage.getItem('apiSettings');

        if (profile) setUserProfile(JSON.parse(profile));
        if (stats) setUserStats(JSON.parse(stats));
        if (savedMeals) {
          const parsedMeals = JSON.parse(savedMeals);
          setMeals(parsedMeals);
          updateDailyStats(parsedMeals);
        } else {
          const sampleMeals = [
            { id: Date.now(), name: 'Овсянка с бананом', calories: 350, protein: 12, carbs: 60, fat: 8, time: '08:30', type: 'breakfast', date: new Date().toISOString() },
            { id: Date.now() + 1, name: 'Куриная грудка с рисом', calories: 550, protein: 45, carbs: 65, fat: 12, time: '13:00', type: 'lunch', date: new Date().toISOString() }
          ];
          setMeals(sampleMeals);
          updateDailyStats(sampleMeals);
        }
        
        if (savedWorkouts) {
          setWorkouts(JSON.parse(savedWorkouts));
        } else {
          setWorkouts([
            { id: Date.now(), name: 'Утренняя пробежка', duration: 30, calories: 300, type: 'cardio', completed: true, date: new Date().toISOString() },
            { id: Date.now() + 1, name: 'Силовая тренировка', duration: 45, calories: 250, type: 'strength', completed: false, date: new Date().toISOString() }
          ]);
        }

        if (progress) setProgressData(JSON.parse(progress));
        if (api) {
          const apiData = JSON.parse(api);
          setApiProvider(apiData.provider);
          setApiKey(apiData.key);
          setSelectedModel(apiData.model);
        }
      } catch (error) {
        console.error('Error loading data:', error);
      } finally {
        setLoading(false);
      }
    };

    loadData();
  }, []);

  useEffect(() => {
    if (!loading) {
      try {
        localStorage.setItem('userProfile', JSON.stringify(userProfile));
        localStorage.setItem('userStats', JSON.stringify(userStats));
        localStorage.setItem('meals', JSON.stringify(meals));
        localStorage.setItem('workouts', JSON.stringify(workouts));
        localStorage.setItem('progressData', JSON.stringify(progressData));
        localStorage.setItem('apiSettings', JSON.stringify({ provider: apiProvider, key: apiKey, model: selectedModel }));
      } catch (error) {
        console.error('Error saving data:', error);
      }
    }
  }, [userProfile, userStats, meals, workouts, progressData, apiProvider, apiKey, selectedModel, loading]);

  const updateDailyStats = (currentMeals) => {
    const today = new Date().toDateString();
    const todayMeals = currentMeals.filter(m => new Date(m.date).toDateString() === today);
    
    const totals = todayMeals.reduce((acc, meal) => ({
      calories: acc.calories + meal.calories,
      protein: acc.protein + meal.protein,
      carbs: acc.carbs + meal.carbs,
      fat: acc.fat + meal.fat
    }), { calories: 0, protein: 0, carbs: 0, fat: 0 });

    setUserStats(prev => ({ ...prev, ...totals }));
  };

  const calculateTDEE = () => {
    const { weight, height, age, gender, activityLevel, goal } = userProfile;
    
    let bmr;
    if (gender === 'male') {
      bmr = 10 * weight + 6.25 * height - 5 * age + 5;
    } else {
      bmr = 10 * weight + 6.25 * height - 5 * age - 161;
    }

    const multipliers = {
      sedentary: 1.2,
      light: 1.375,
      moderate: 1.55,
      active: 1.725,
      veryActive: 1.9
    };

    const tdee = Math.round(bmr * multipliers[activityLevel]);
    
    let goalCalories = tdee;
    if (goal === 'lose') goalCalories = tdee - 500;
    if (goal === 'gain') goalCalories = tdee + 500;

    return {
      bmr: Math.round(bmr),
      tdee: tdee,
      goalCalories: goalCalories,
      protein: Math.round(weight * 2.2),
      carbs: Math.round(goalCalories * 0.4 / 4),
      fat: Math.round(goalCalories * 0.25 / 9)
    };
  };

  const addMealFromFood = () => {
    if (!selectedFood) return;

    const multiplier = foodAmount / 100;
    const newMeal = {
      id: Date.now(),
      name: `${selectedFood.name} (${foodAmount}г)`,
      calories: Math.round(selectedFood.calories * multiplier),
      protein: Math.round(selectedFood.protein * multiplier),
      carbs: Math.round(selectedFood.carbs * multiplier),
      fat: Math.round(selectedFood.fat * multiplier),
      time: mealTime || new Date().toLocaleTimeString('ru-RU', { hour: '2-digit', minute: '2-digit' }),
      type: mealType,
      date: new Date().toISOString()
    };

    const updatedMeals = [...meals, newMeal];
    setMeals(updatedMeals);
    updateDailyStats(updatedMeals);
    
    setShowFoodSearch(false);
    setSelectedFood(null);
    setFoodAmount(100);
  };

  const deleteMeal = (id) => {
    const updatedMeals = meals.filter(m => m.id !== id);
    setMeals(updatedMeals);
    updateDailyStats(updatedMeals);
  };

  const addWorkout = (template) => {
    const newWorkout = {
      id: Date.now(),
      ...template,
      completed: false,
      date: new Date().toISOString()
    };
    setWorkouts([...workouts, newWorkout]);
    setShowAddWorkout(false);
  };

  const toggleWorkout = (id) => {
    const updated = workouts.map(w => 
      w.id === id ? { ...w, completed: !w.completed } : w
    );
    setWorkouts(updated);
  };

  const deleteWorkout = (id) => {
    setWorkouts(workouts.filter(w => w.id !== id));
  };

  const sendMessageToAI = async (message, imageData = null) => {
    if (!apiKey) {
      setChatMessages(prev => [...prev, {
        role: 'assistant',
        content: '⚠️ Пожалуйста, добавьте API ключ в настройках.\n\n• OpenRouter: openrouter.ai\n• OpenAI: platform.openai.com\n• Anthropic: console.anthropic.com'
      }]);
      setIsTyping(false);
      return;
    }

    try {
      let apiUrl, headers = { 'Content-Type': 'application/json' }, body = {};

      const systemPrompt = `Ты профессиональный фитнес-тренер и диетолог с 15-летним опытом. 
      
Профиль пользователя:
- Возраст: ${userProfile.age} лет
- Рост: ${userProfile.height} см
- Вес: ${userProfile.weight} кг
- Пол: ${userProfile.gender === 'male' ? 'мужской' : 'женский'}
- Цель: ${userProfile.goal === 'lose' ? 'похудение' : userProfile.goal === 'gain' ? 'набор массы' : 'поддержание формы'}

Сегодняшняя статистика:
- Калории: ${userStats.calories}/${userStats.caloriesGoal} ккал
- Белки: ${userStats.protein}/${userStats.proteinGoal}г
- Углеводы: ${userStats.carbs}/${userStats.carbsGoal}г
- Жиры: ${userStats.fat}/${userStats.fatGoal}г

Отвечай на русском языке конкретно и практично. Давай точные цифры и рекомендации.`;

      if (apiProvider === 'openrouter') {
        apiUrl = 'https://openrouter.ai/api/v1/chat/completions';
        headers['Authorization'] = `Bearer ${apiKey}`;
        headers['HTTP-Referer'] = window.location.origin;
        
        body = {
          model: selectedModel,
          messages: [
            { role: 'system', content: systemPrompt },
            { role: 'user', content: imageData 
                ? [{ type: 'text', text: message }, { type: 'image_url', image_url: { url: imageData } }]
                : message
            }
          ]
        };
      } else if (apiProvider === 'openai') {
        apiUrl = 'https://api.openai.com/v1/chat/completions';
        headers['Authorization'] = `Bearer ${apiKey}`;
        body = {
          model: selectedModel,
          messages: [
            { role: 'system', content: systemPrompt },
            { role: 'user', content: message }
          ]
        };
      } else if (apiProvider === 'anthropic') {
        apiUrl = 'https://api.anthropic.com/v1/messages';
        headers['x-api-key'] = apiKey;
        headers['anthropic-version'] = '2023-06-01';
        body = {
          model: selectedModel,
          max_tokens: 2048,
          system: systemPrompt,
          messages: [{ role: 'user', content: message }]
        };
      }

      const response = await fetch(apiUrl, {
        method: 'POST',
        headers,
        body: JSON.stringify(body)
      });

      if (!response.ok) throw new Error(`API Error: ${response.status}`);

      const data = await response.json();
      let aiResponse = '';
      
      if (apiProvider === 'openrouter' || apiProvider === 'openai') {
        aiResponse = data.choices?.[0]?.message?.content || 'Ошибка ответа';
      } else if (apiProvider === 'anthropic') {
        aiResponse = data.content?.[0]?.text || 'Ошибка ответа';
      }

      setChatMessages(prev => [...prev, { role: 'assistant', content: aiResponse }]);
    } catch (error) {
      setChatMessages(prev => [...prev, {
        role: 'assistant',
        content: `❌ Ошибка: ${error.message}\n\nПроверьте:\n✓ API ключ\n✓ Баланс\n✓ Интернет`
      }]);
    } finally {
      setIsTyping(false);
    }
  };

  const handleSendMessage = async () => {
    if (!chatInput.trim() && !uploadedImage) return;

    const userMessage = {
      role: 'user',
      content: chatInput || 'Проанализируй эту еду',
      image: uploadedImage
    };

    setChatMessages(prev => [...prev, userMessage]);
    setIsTyping(true);
    
    const prompt = uploadedImage 
      ? `${chatInput || 'Проанализируй это блюдо'}. Укажи: название, калории, БЖУ (в граммах), полезные свойства, рекомендации.`
      : chatInput;
    
    await sendMessageToAI(prompt, uploadedImage);
    
    setChatInput('');
    setUploadedImage(null);
  };

  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => setUploadedImage(reader.result);
      reader.readAsDataURL(file);
    }
  };

  const getSportAdvice = async () => {
    const sport = SPORTS.find(s => s.id === sportProfile.sport);
    const prompt = `Я занимаюсь ${sport?.name}, позиция: ${sportProfile.position}.\n\nПараметры: рост ${sportProfile.height}см, вес ${sportProfile.weight}кг, возраст ${sportProfile.age}, уровень ${sportProfile.experience}, тренировок ${sportProfile.trainingDays}/нед.\n\nСоставь детальный план:\n1. **Питание** для позиции (калории, БЖУ, режим, ключевые продукты)\n2. **Специфические упражнения** (5-7 шт с подходами и повторениями)\n3. **Примеры профи** с похожими параметрами и их методы\n4. **Недельный план** тренировок с балансом нагрузки\n\nБудь максимально конкретным!`;

    setChatMessages([{ role: 'user', content: `План для ${sport?.name} (${sportProfile.position})` }]);
    setIsTyping(true);
    setShowAIChat(true);
    setShowSportProfile(false);
    
    await sendMessageToAI(prompt);
  };

  const filteredFoods = FOOD_DATABASE.filter(food => 
    food.name.toLowerCase().includes(foodSearch.toLowerCase())
  );

  const ProgressRing = ({ progress, size = 120, strokeWidth = 8, color = '#10b981' }) => {
    const radius = (size - strokeWidth) / 2;
    const circumference = radius * 2 * Math.PI;
    const offset = circumference - (progress / 100) * circumference;

    return (
      <svg width={size} height={size} className="transform -rotate-90">
        <circle cx={size / 2} cy={size / 2} r={radius} stroke="#374151" strokeWidth={strokeWidth} fill="none" />
        <circle cx={size / 2} cy={size / 2} r={radius} stroke={color} strokeWidth={strokeWidth} fill="none" strokeDasharray={circumference} strokeDashoffset={offset} strokeLinecap="round" style={{ transition: 'stroke-dashoffset 0.5s ease' }} />
      </svg>
    );
  };

  const MacroBar = ({ label, value, goal, color, icon: Icon }) => {
    const percentage = Math.min((value / goal) * 100, 100);
    
    return (
      <div className="mb-4">
        <div className="flex justify-between items-center mb-2">
          <div className="flex items-center gap-2">
            <Icon size={16} style={{ color }} />
            <span className="text-sm font-medium">{label}</span>
          </div>
          <span className="text-sm font-bold">{value}г / {goal}г</span>
        </div>
        <div className="h-2 rounded-full bg-gray-700 overflow-hidden">
          <div className="h-full rounded-full transition-all duration-500" style={{ width: `${percentage}%`, background: `linear-gradient(90deg, ${color}, ${color}dd)` }} />
        </div>
      </div>
    );
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-900 text-white flex items-center justify-center">
        <div className="text-center">
          <Zap className="w-16 h-16 mx-auto mb-4 text-purple-500 animate-pulse" />
          <p className="text-xl font-semibold">Загрузка FitAI Pro...</p>
        </div>
      </div>
    );
  }

  return (
    <div className={`min-h-screen ${darkMode ? 'bg-gray-900 text-white' : 'bg-gray-50 text-gray-900'}`}>
      <div className="bg-gradient-to-r from-purple-900 to-indigo-900 p-6 shadow-lg">
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-2xl font-bold flex items-center gap-2">
              <Zap className="text-yellow-400" />
              FitAI Pro
            </h1>
            <p className="text-sm opacity-80">Привет, {userProfile.name}! 💪</p>
          </div>
          <div className="flex gap-2">
            <button onClick={() => setDarkMode(!darkMode)} className="p-2 rounded-full bg-white/10 hover:bg-white/20 transition">
              {darkMode ? <Sun size={20} /> : <Moon size={20} />}
            </button>
            <button onClick={() => setShowSettings(true)} className="p-2 rounded-full bg-white/10 hover:bg-white/20 transition">
              <Settings size={20} />
            </button>
          </div>
        </div>
      </div>

      <div className="p-4 pb-24">
        {activeTab === 'home' && (
          <div className="space-y-4 animate-fade-in">
            <div className="bg-gray-800 rounded-2xl p-6 shadow-xl">
              <div className="flex justify-between items-start mb-6">
                <div>
                  <h3 className="text-lg font-semibold mb-1">Сегодня</h3>
                  <p className="text-4xl font-bold bg-gradient-to-r from-green-400 to-emerald-400 bg-clip-text text-transparent">{userStats.calories}</p>
                  <p className="text-sm opacity-60">из {userStats.caloriesGoal} ккал</p>
                  <p className="text-xs opacity-50 mt-1">Осталось: {Math.max(0, userStats.caloriesGoal - userStats.calories)} ккал</p>
                </div>
                <div className="relative">
                  <ProgressRing progress={(userStats.calories / userStats.caloriesGoal) * 100} color="#10b981" />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="text-center">
                      <Flame className="mx-auto mb-1 text-orange-400" size={24} />
                      <p className="text-xs font-bold">{Math.round((userStats.calories / userStats.caloriesGoal) * 100)}%</p>
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="pt-4 border-t border-gray-700">
                <MacroBar label="Белки" value={userStats.protein} goal={userStats.proteinGoal} color="#3b82f6" icon={Target} />
                <MacroBar label="Углеводы" value={userStats.carbs} goal={userStats.carbsGoal} color="#eab308" icon={Zap} />
                <MacroBar label="Жиры" value={userStats.fat} goal={userStats.fatGoal} color="#ec4899" icon={Droplet} />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="bg-gradient-to-br from-blue-900 to-cyan-900 rounded-2xl p-4 shadow-xl">
                <Droplet className="mb-2" size={24} />
                <p className="text-sm font-semibold mb-1">Вода</p>
                <p className="text-2xl font-bold">{userStats.water}/{userStats.waterGoal}</p>
                <button onClick={() => setUserStats(prev => ({ ...prev, water: Math.min(prev.water + 1, prev.waterGoal) }))} className="mt-2 w-full bg-white/20 hover:bg-white/30 rounded-lg py-1 text-sm font-semibold transition">+</button>
              </div>

              <div className="bg-gradient-to-br from-orange-900 to-red-900 rounded-2xl p-4 shadow-xl">
                <Activity className="mb-2" size={24} />
                <p className="text-sm font-semibold mb-1">Шаги</p>
                <p className="text-2xl font-bold">{userStats.steps}</p>
                <div className="mt-2 h-1 bg-white/20 rounded-full overflow-hidden">
                  <div className="h-full bg-white/60" style={{ width: `${(userStats.steps / userStats.stepsGoal) * 100}%` }} />
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <button onClick={() => setShowFoodSearch(true)} className="bg-gradient-to-br from-green-600 to-emerald-600 rounded-2xl p-6 shadow-xl hover:scale-105 transition-transform text-left">
                <Plus className="mb-2" size={32} />
                <p className="font-semibold">Добавить еду</p>
                <p className="text-xs opacity-80">Из базы продуктов</p>
              </button>
              
              <button onClick={() => setShowAIChat(true)} className="bg-gradient-to-br from-purple-600 to-pink-600 rounded-2xl p-6 shadow-xl hover:scale-105 transition-transform text-left">
                <MessageCircle className="mb-2" size={32} />
                <p className="font-semibold">AI Ассистент</p>
                <p className="text-xs opacity-80">Сфотируй еду</p>
              </button>
              
              <button onClick={() => setShowSportProfile(true)} className="bg-gradient-to-br from-orange-600 to-red-600 rounded-2xl p-6 shadow-xl hover:scale-105 transition-transform text-left">
                <Award className="mb-2" size={32} />
                <p className="font-semibold">Спорт план</p>
                <p className="text-xs opacity-80">Индивидуально</p>
              </button>
              
              <button onClick={() => setShowTDEECalc(true)} className="bg-gradient-to-br from-indigo-600 to-blue-600 rounded-2xl p-6 shadow-xl hover:scale-105 transition-transform text-left">
                <Calculator className="mb-2" size={32} />
                <p className="font-semibold">Калькулятор</p>
                <p className="text-xs opacity-80">TDEE и макросы</p>
              </button>
            </div>

            <div className="bg-gray-800 rounded-2xl p-6 shadow-xl">
              <div className="flex justify-between items-center mb-4">
                <h3 className="text-lg font-semibold">Сегодняшние приёмы пищи</h3>
                <Coffee size={20} className="opacity-60" />
              </div>
              {meals.filter(m => new Date(m.date).toDateString() === new Date().toDateString()).length === 0 ? (
                <div className="text-center py-8 opacity-60">
                  <Apple size={48} className="mx-auto mb-2" />
                  <p>Пока нет приёмов пищи</p>
                  <p className="text-sm">Добавьте первый!</p>
                </div>
              ) : (
                <div className="space-y-3">
                  {meals.filter(m => new Date(m.date).toDateString() === new Date().toDateString()).sort((a, b) => a.time.localeCompare(b.time)).map(meal => (
                    <div key={meal.id} className="bg-gray-700 rounded-xl p-4">
                      <div className="flex justify-between items-start">
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-1">
                            <span className={`text-xs px-2 py-1 rounded-full ${
                              meal.type === 'breakfast' ? 'bg-yellow-500/20 text-yellow-400' :
                              meal.type === 'lunch' ? 'bg-orange-500/20 text-orange-400' :
                              meal.type === 'dinner' ? 'bg-purple-500/20 text-purple-400' :
                              'bg-green-500/20 text-green-400'
                            }`}>
                              {meal.type === 'breakfast' ? '🌅' : meal.type === 'lunch' ? '🌞' : meal.type === 'dinner' ? '🌙' : '🍎'}
                            </span>
                            <span className="text-xs opacity-60">{meal.time}</span>
                          </div>
                          <p className="font-semibold mb-1">{meal.name}</p>
                          <div className="flex gap-3 text-xs">
                            <span style={{ color: '#3b82f6' }}>Б: {meal.protein}г</span>
                            <span style={{ color: '#eab308' }}>У: {meal.carbs}г</span>
                            <span style={{ color: '#ec4899' }}>Ж: {meal.fat}г</span>
                          </div>
                        </div>
                        <div className="flex items-center gap-2">
                          <div className="text-right">
                            <p className="text-xl font-bold text-green-400">{meal.calories}</p>
                            <p className="text-xs opacity-60">ккал</p>
                          </div>
                          <button onClick={() => deleteMeal(meal.id)} className="p-2 hover:bg-red-500/20 rounded-lg transition">
                            <Trash2 size={16} className="text-red-400" />
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}

        {activeTab === 'nutrition' && (
          <div className="space-y-4 animate-fade-in">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-2xl font-bold">Питание</h2>
              <button onClick={() => setShowFoodSearch(true)} className="px-4 py-2 bg-purple-600 rounded-xl hover:bg-purple-700 transition flex items-center gap-2">
                <Plus size={20} />
                Добавить
              </button>
            </div>

            <div className="bg-gray-800 rounded-2xl p-6 shadow-xl">
              <h3 className="font-semibold mb-4">Сводка за сегодня</h3>
              <div className="grid grid-cols-4 gap-4 text-center">
                <div>
                  <p className="text-2xl font-bold text-green-400">{userStats.calories}</p>
                  <p className="text-xs opacity-60">Калории</p>
                </div>
                <div>
                  <p className="text-2xl font-bold" style={{ color: '#3b82f6' }}>{userStats.protein}</p>
                  <p className="text-xs opacity-60">Белки</p>
                </div>
                <div>
                  <p className="text-2xl font-bold" style={{ color: '#eab308' }}>{userStats.carbs}</p>
                  <p className="text-xs opacity-60">Углеводы</p>
                </div>
                <div>
                  <p className="text-2xl font-bold" style={{ color: '#ec4899' }}>{userStats.fat}</p>
                  <p className="text-xs opacity-60">Жиры</p>
                </div>
              </div>
            </div>

            {['breakfast', 'lunch', 'snack', 'dinner'].map(type => {
              const typeMeals = meals.filter(m => m.type === type && new Date(m.date).toDateString() === new Date().toDateString());
              if (typeMeals.length === 0) return null;

              return (
                <div key={type} className="bg-gray-800 rounded-2xl p-6 shadow-xl">
                  <h3 className="font-semibold mb-4 flex items-center gap-2">
                    {type === 'breakfast' && '🌅 Завтрак'}
                    {type === 'lunch' && '🌞 Обед'}
                    {type === 'snack' && '🍎 Перекус'}
                    {type === 'dinner' && '🌙 Ужин'}
                  </h3>
                  <div className="space-y-3">
                    {typeMeals.map(meal => (
                      <div key={meal.id} className="bg-gray-700 rounded-xl p-4">
                        <div className="flex justify-between items-start">
                          <div className="flex-1">
                            <p className="font-semibold mb-2">{meal.name}</p>
                            <div className="flex gap-4 text-sm">
                              <span style={{ color: '#3b82f6' }}>Б: {meal.protein}г</span>
                              <span style={{ color: '#eab308' }}>У: {meal.carbs}г</span>
                              <span style={{ color: '#ec4899' }}>Ж: {meal.fat}г</span>
                            </div>
                          </div>
                          <div className="flex items-center gap-2">
                            <div className="text-right">
                              <p className="text-xl font-bold text-green-400">{meal.calories}</p>
                              <p className="text-xs opacity-60">{meal.time}</p>
                            </div>
                            <button onClick={() => deleteMeal(meal.id)} className="p-2 hover:bg-red-500/20 rounded-lg transition">
                              <Trash2 size={16} className="text-red-400" />
                            </button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {activeTab === 'workouts' && (
          <div className="space-y-4 animate-fade-in">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-2xl font-bold">Тренировки</h2>
              <button onClick={() => setShowAddWorkout(true)} className="px-4 py-2 bg-purple-600 rounded-xl hover:bg-purple-700 transition flex items-center gap-2">
                <Plus size={20} />
                Добавить
              </button>
            </div>
            
            <div className="grid grid-cols-3 gap-4">
              <div className="bg-gray-800 rounded-2xl p-4 text-center shadow-xl">
                <Flame className="mx-auto mb-2 text-orange-400" size={32} />
                <p className="text-2xl font-bold">{workouts.reduce((sum, w) => w.completed ? sum + w.calories : sum, 0)}</p>
                <p className="text-xs opacity-60">Сожжено ккал</p>
              </div>
              <div className="bg-gray-800 rounded-2xl p-4 text-center shadow-xl">
                <Timer className="mx-auto mb-2 text-blue-400" size={32} />
                <p className="text-2xl font-bold">{workouts.reduce((sum, w) => w.completed ? sum + w.duration : sum, 0)}</p>
                <p className="text-xs opacity-60">Минут</p>
              </div>
              <div className="bg-gray-800 rounded-2xl p-4 text-center shadow-xl">
                <Check className="mx-auto mb-2 text-green-400" size={32} />
                <p className="text-2xl font-bold">{workouts.filter(w => w.completed).length}</p>
                <p className="text-xs opacity-60">Завершено</p>
              </div>
            </div>

            <div className="bg-gray-800 rounded-2xl p-6 shadow-xl">
              <h3 className="font-semibold mb-4">Сегодняшние тренировки</h3>
              {workouts.filter(w => new Date(w.date).toDateString() === new Date().toDateString()).length === 0 ? (
                <div className="text-center py-8 opacity-60">
                  <Dumbbell size={48} className="mx-auto mb-2" />
                  <p>Нет запланированных тренировок</p>
                  <button onClick={() => setShowAddWorkout(true)} className="mt-4 px-4 py-2 bg-purple-600 rounded-xl hover:bg-purple-700 transition">
                    Добавить тренировку
                  </button>
                </div>
              ) : (
                <div className="space-y-3">
                  {workouts.filter(w => new Date(w.date).toDateString() === new Date().toDateString()).map(workout => (
                    <div key={workout.id} className="bg-gray-700 rounded-xl p-4">
                      <div className="flex justify-between items-start">
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-2">
                            <div className={`p-2 rounded-lg ${
                              workout.type === 'cardio' ? 'bg-red-500/20 text-red-400' :
                              workout.type === 'strength' ? 'bg-blue-500/20 text-blue-400' :
                              'bg-green-500/20 text-green-400'
                            }`}>
                              {workout.type === 'cardio' ? <Activity size={20} /> :
                               workout.type === 'strength' ? <Dumbbell size={20} /> :
                               <Target size={20} />}
                            </div>
                            <div>
                              <p className="font-semibold">{workout.name}</p>
                              <p className="text-sm opacity-60">{workout.duration} мин • {workout.calories} ккал</p>
                            </div>
                          </div>
                          {workout.exercises && workout.exercises.length > 0 && (
                            <div className="ml-12 mt-2 text-sm opacity-80">
                              {workout.exercises.map((ex, i) => (
                                <p key={i} className="mb-1">• {ex}</p>
                              ))}
                            </div>
                          )}
                        </div>
                        <div className="flex items-center gap-2">
                          <button onClick={() => toggleWorkout(workout.id)} className={`p-2 rounded-full transition ${workout.completed ? 'bg-green-500/20 text-green-400' : 'bg-gray-600 hover:bg-gray-500'}`}>
                            {workout.completed ? <Check size={20} /> : <div className="w-5 h-5 border-2 border-gray-400 rounded-full"></div>}
                          </button>
                          <button onClick={() => deleteWorkout(workout.id)} className="p-2 hover:bg-red-500/20 rounded-lg transition">
                            <Trash2 size={16} className="text-red-400" />
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}

        {activeTab === 'progress' && (
          <div className="space-y-4 animate-fade-in">
            <h2 className="text-2xl font-bold mb-4">Прогресс</h2>
            
            <div className="bg-gray-800 rounded-2xl p-6 shadow-xl">
              <div className="flex justify-between items-center mb-6">
                <div>
                  <h3 className="font-semibold mb-1">Вес</h3>
                  <p className="text-3xl font-bold text-purple-400">{progressData.weight[6]} кг</p>
                  <p className="text-sm opacity-60">
                    {progressData.weight[6] < progressData.weight[0] ? '↓' : '↑'} 
                    {Math.abs(progressData.weight[6] - progressData.weight[0]).toFixed(1)} кг за неделю
                  </p>
                </div>
                <TrendingUp className="text-purple-400" size={32} />
              </div>
              
              <div className="flex items-end justify-around h-48 gap-2">
                {progressData.weight.map((weight, i) => (
                  <div key={i} className="flex flex-col items-center gap-2 flex-1">
                    <div className="bg-gradient-to-t from-purple-600 to-pink-600 rounded-t w-full" style={{ height: `${(weight / Math.max(...progressData.weight)) * 100}%` }}></div>
                    <span className="text-xs opacity-60">{weight.toFixed(1)}</span>
                  </div>
                ))}
              </div>
              <div className="flex justify-around mt-4 text-xs opacity-60">
                <span>Пн</span><span>Вт</span><span>Ср</span><span>Чт</span><span>Пт</span><span>Сб</span><span>Вс</span>
              </div>
            </div>

            <div className="bg-gray-800 rounded-2xl p-6 shadow-xl">
              <h3 className="font-semibold mb-4">Калории за неделю</h3>
              <div className="flex items-end justify-around h-32 gap-2">
                {progressData.calories.map((cal, i) => (
                  <div key={i} className="flex flex-col items-center gap-2 flex-1">
                    <div className="bg-gradient-to-t from-green-600 to-emerald-600 rounded-t w-full" style={{ height: `${(cal / Math.max(...progressData.calories)) * 100}%` }}></div>
                    <span className="text-xs opacity-60">{cal}</span>
                  </div>
                ))}
              </div>
              <div className="flex justify-around mt-4 text-xs opacity-60">
                <span>Пн</span><span>Вт</span><span>Ср</span><span>Чт</span><span>Пт</span><span>Сб</span><span>Вс</span>
              </div>
            </div>

            <div className="bg-gradient-to-br from-blue-900 to-indigo-900 rounded-2xl p-6 shadow-xl">
              <h3 className="font-semibold mb-4">Активность за неделю</h3>
              <div className="flex gap-2 justify-around">
                {progressData.workouts.map((completed, i) => (
                  <div key={i} className="flex flex-col items-center gap-2">
                    <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${completed ? 'bg-green-500' : 'bg-gray-600'}`}>
                      {completed ? <Check size={20} /> : <X size={20} />}
                    </div>
                    <span className="text-xs opacity-60">{['Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб', 'Вс'][i]}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-gray-800 rounded-2xl p-6 shadow-xl">
              <h3 className="font-semibold mb-4">Статистика</h3>
              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <span className="opacity-60">Средние калории/день</span>
                  <span className="font-bold">{Math.round(progressData.calories.reduce((a, b) => a + b, 0) / 7)} ккал</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="opacity-60">Средний белок/день</span>
                  <span className="font-bold">{Math.round(progressData.protein.reduce((a, b) => a + b, 0) / 7)}г</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="opacity-60">Тренировок за неделю</span>
                  <span className="font-bold">{progressData.workouts.reduce((a, b) => a + b, 0)}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="opacity-60">Текущий вес</span>
                  <span className="font-bold text-purple-400">{progressData.weight[6]} кг</span>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      {showFoodSearch && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-end">
          <div className="bg-gray-800 w-full rounded-t-3xl max-h-[90vh] flex flex-col">
            <div className="p-4 border-b border-gray-700 flex justify-between items-center">
              <h3 className="font-bold text-lg">Добавить еду</h3>
              <button onClick={() => { setShowFoodSearch(false); setSelectedFood(null); }} className="p-2 hover:bg-gray-700 rounded-full">
                <X size={24} />
              </button>
            </div>
            
            <div className="flex-1 overflow-y-auto p-4">
              {!selectedFood ? (
                <>
                  <div className="mb-4">
                    <div className="relative">
                      <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 opacity-50" size={20} />
                      <input type="text" value={foodSearch} onChange={(e) => setFoodSearch(e.target.value)} placeholder="Поиск продуктов..." className="w-full pl-10 pr-4 py-3 rounded-xl bg-gray-700 outline-none" />
                    </div>
                  </div>
                  <div className="space-y-2">
                    {filteredFoods.map(food => (
                      <button key={food.name} onClick={() => setSelectedFood(food)} className="w-full text-left p-4 rounded-xl bg-gray-700 hover:bg-gray-600 transition">
                        <div className="flex justify-between items-start mb-1">
                          <p className="font-semibold">{food.name}</p>
                          <span className="text-xs bg-gray-600 px-2 py-1 rounded">{food.category}</span>
                        </div>
                        <div className="flex gap-4 text-sm opacity-80">
                          <span>{food.calories} ккал</span>
                          <span>Б:{food.protein}г</span>
                          <span>Ж:{food.fat}г</span>
                          <span>У:{food.carbs}г</span>
                        </div>
                        <p className="text-xs opacity-60 mt-1">на {food.per}</p>
                      </button>
                    ))}
                  </div>
                </>
              ) : (
                <div className="space-y-4">
                  <div className="bg-gray-700 rounded-xl p-4">
                    <h4 className="font-semibold mb-2">{selectedFood.name}</h4>
                    <div className="grid grid-cols-4 gap-2 text-center text-sm">
                      <div>
                        <p className="font-bold text-green-400">{Math.round(selectedFood.calories * foodAmount / 100)}</p>
                        <p className="text-xs opacity-60">ккал</p>
                      </div>
                      <div>
                        <p className="font-bold" style={{ color: '#3b82f6' }}>{Math.round(selectedFood.protein * foodAmount / 100)}</p>
                        <p className="text-xs opacity-60">белки</p>
                      </div>
                      <div>
                        <p className="font-bold" style={{ color: '#eab308' }}>{Math.round(selectedFood.carbs * foodAmount / 100)}</p>
                        <p className="text-xs opacity-60">углев.</p>
                      </div>
                      <div>
                        <p className="font-bold" style={{ color: '#ec4899' }}>{Math.round(selectedFood.fat * foodAmount / 100)}</p>
                        <p className="text-xs opacity-60">жиры</p>
                      </div>
                    </div>
                  </div>

                  <div>
                    <label className="block mb-2 text-sm font-semibold">Количество (грамм)</label>
                    <input type="number" value={foodAmount} onChange={(e) => setFoodAmount(parseInt(e.target.value) || 0)} className="w-full p-3 rounded-xl bg-gray-700 outline-none" />
                  </div>

                  <div>
                    <label className="block mb-2 text-sm font-semibold">Тип приёма пищи</label>
                    <select value={mealType} onChange={(e) => setMealType(e.target.value)} className="w-full p-3 rounded-xl bg-gray-700 outline-none">
                      <option value="breakfast">🌅 Завтрак</option>
                      <option value="lunch">🌞 Обед</option>
                      <option value="snack">🍎 Перекус</option>
                      <option value="dinner">🌙 Ужин</option>
                    </select>
                  </div>

                  <div>
                    <label className="block mb-2 text-sm font-semibold">Время</label>
                    <input type="time" value={mealTime} onChange={(e) => setMealTime(e.target.value)} className="w-full p-3 rounded-xl bg-gray-700 outline-none" />
                  </div>

                  <div className="flex gap-2">
                    <button onClick={() => setSelectedFood(null)} className="flex-1 py-3 bg-gray-600 hover:bg-gray-500 rounded-xl font-semibold transition">Назад</button>
                    <button onClick={addMealFromFood} className="flex-1 py-3 bg-purple-600 hover:bg-purple-700 rounded-xl font-semibold transition">Добавить</button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {showAddWorkout && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-end">
          <div className="bg-gray-800 w-full rounded-t-3xl max-h-[90vh] overflow-y-auto">
            <div className="p-4 border-b border-gray-700 flex justify-between items-center">
              <h3 className="font-bold text-lg">Выберите тренировку</h3>
              <button onClick={() => setShowAddWorkout(false)} className="p-2 hover:bg-gray-700 rounded-full">
                <X size={24} />
              </button>
            </div>
            
            <div className="p-4 space-y-2">
              {WORKOUT_TEMPLATES.map(template => (
                <button key={template.name} onClick={() => addWorkout(template)} className="w-full text-left p-4 rounded-xl bg-gray-700 hover:bg-gray-600 transition">
                  <div className="flex items-center gap-3 mb-2">
                    <div className={`p-2 rounded-lg ${
                      template.type === 'cardio' ? 'bg-red-500/20 text-red-400' :
                      template.type === 'strength' ? 'bg-blue-500/20 text-blue-400' :
                      'bg-green-500/20 text-green-400'
                    }`}>
                      {template.type === 'cardio' ? <Activity size={20} /> :
                       template.type === 'strength' ? <Dumbbell size={20} /> :
                       <Target size={20} />}
                    </div>
                    <div className="flex-1">
                      <p className="font-semibold">{template.name}</p>
                      <p className="text-sm opacity-60">{template.duration} мин • {template.calories} ккал</p>
                    </div>
                  </div>
                  {template.exercises && template.exercises.length > 0 && (
                    <div className="ml-11 mt-2 text-xs opacity-70">
                      {template.exercises.slice(0, 2).map((ex, i) => (
                        <p key={i}>• {ex}</p>
                      ))}
                      {template.exercises.length > 2 && <p>• +{template.exercises.length - 2} упражнений</p>}
                    </div>
                  )}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {showAIChat && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-end">
          <div className="bg-gray-800 w-full rounded-t-3xl max-h-[90vh] flex flex-col">
            <div className="p-4 border-b border-gray-700 flex justify-between items-center">
              <div>
                <h3 className="font-bold text-lg flex items-center gap-2">
                  <Brain className="text-purple-400" />
                  AI Ассистент
                </h3>
                <p className="text-xs opacity-60">{selectedModel}</p>
              </div>
              <button onClick={() => setShowAIChat(false)} className="p-2 hover:bg-gray-700 rounded-full">
                <X size={24} />
              </button>
            </div>
            
            <div className="flex-1 overflow-y-auto p-4 space-y-4">
              {chatMessages.length === 0 && (
                <div className="text-center py-12 opacity-60">
                  <MessageCircle size={48} className="mx-auto mb-4" />
                  <p className="mb-2">Привет! Я ваш AI фитнес-тренер 💪</p>
                  <p className="text-sm mb-6">Сфотографируйте еду или задайте вопрос!</p>
                  <div className="space-y-2">
                    <button onClick={() => { setChatInput('Составь мне план питания на день для набора мышечной массы'); handleSendMessage(); }} className="block w-full text-left p-3 bg-gray-700 rounded-xl hover:bg-gray-600 transition">
                      💪 План питания для набора массы
                    </button>
                    <button onClick={() => { setChatInput('Какие упражнения лучше для похудения?'); handleSendMessage(); }} className="block w-full text-left p-3 bg-gray-700 rounded-xl hover:bg-gray-600 transition">
                      🏃 Упражнения для похудения
                    </button>
                    <button onClick={() => { setChatInput('Проанализируй мой сегодняшний прогресс'); handleSendMessage(); }} className="block w-full text-left p-3 bg-gray-700 rounded-xl hover:bg-gray-600 transition">
                      📊 Анализ прогресса
                    </button>
                  </div>
                </div>
              )}
              
              {chatMessages.map((msg, i) => (
                <div key={i} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                  <div className={`max-w-[85%] p-4 rounded-2xl ${msg.role === 'user' ? 'bg-gradient-to-r from-purple-600 to-pink-600' : 'bg-gray-700'}`}>
                    {msg.image && <img src={msg.image} alt="Uploaded" className="rounded-xl mb-2 max-w-full" />}
                    <p className="whitespace-pre-wrap text-sm leading-relaxed">{msg.content}</p>
                  </div>
                </div>
              ))}
              
              {isTyping && (
                <div className="flex justify-start">
                  <div className="p-4 rounded-2xl bg-gray-700">
                    <div className="flex gap-1">
                      <div className="w-2 h-2 bg-gray-400 rounded-full dot-bounce"></div>
                      <div className="w-2 h-2 bg-gray-400 rounded-full dot-bounce" style={{ animationDelay: '0.1s' }}></div>
                      <div className="w-2 h-2 bg-gray-400 rounded-full dot-bounce" style={{ animationDelay: '0.2s' }}></div>
                    </div>
                  </div>
                </div>
              )}
            </div>
            
            {uploadedImage && (
              <div className="px-4 py-2 border-t border-gray-700">
                <div className="relative inline-block">
                  <img src={uploadedImage} alt="Preview" className="h-20 rounded-lg" />
                  <button onClick={() => setUploadedImage(null)} className="absolute -top-2 -right-2 bg-red-500 rounded-full p-1">
                    <X size={16} />
                  </button>
                </div>
              </div>
            )}
            
            <div className="p-4 border-t border-gray-700">
              <div className="flex gap-2">
                <label className="p-3 bg-gray-700 rounded-xl hover:bg-gray-600 transition cursor-pointer">
                  <Camera size={24} />
                  <input type="file" accept="image/*" onChange={handleImageUpload} className="hidden" />
                </label>
                <input type="text" value={chatInput} onChange={(e) => setChatInput(e.target.value)} onKeyPress={(e) => e.key === 'Enter' && !isTyping && handleSendMessage()} placeholder="Спросите что-нибудь..." disabled={isTyping} className="flex-1 px-4 py-3 rounded-xl bg-gray-700 outline-none" />
                <button onClick={handleSendMessage} disabled={isTyping} className="p-3 bg-gradient-to-r from-purple-600 to-pink-600 rounded-xl hover:opacity-90 transition disabled:opacity-50">
                  <Send size={24} />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

{showSportProfile && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-end">
          <div className="bg-gray-800 w-full rounded-t-3xl max-h-[90vh] overflow-y-auto">
            <div className="p-4 border-b border-gray-700 flex justify-between items-center sticky top-0 bg-gray-800">
              <h3 className="font-bold text-lg">Спортивный профиль</h3>
              <button onClick={() => setShowSportProfile(false)} className="p-2 hover:bg-gray-700 rounded-full">
                <X size={24} />
              </button>
            </div>
            
            <div className="p-6 space-y-4">
              <div>
                <label className="block mb-2 text-sm font-semibold">Вид спорта</label>
                <select value={sportProfile.sport} onChange={(e) => { const sport = SPORTS.find(s => s.id === e.target.value); setSportProfile({...sportProfile, sport: e.target.value, position: sport?.positions[0] || ''}); }} className="w-full p-3 rounded-xl bg-gray-700 outline-none">
                  {SPORTS.map(sport => (
                    <option key={sport.id} value={sport.id}>{sport.icon} {sport.name}</option>
                  ))}
                </select>
              </div>
              
              <div>
                <label className="block mb-2 text-sm font-semibold">Позиция</label>
                <select value={sportProfile.position} onChange={(e) => setSportProfile({...sportProfile, position: e.target.value})} className="w-full p-3 rounded-xl bg-gray-700 outline-none">
                  {SPORTS.find(s => s.id === sportProfile.sport)?.positions.map(pos => (
                    <option key={pos} value={pos}>{pos}</option>
                  ))}
                </select>
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block mb-2 text-sm font-semibold">Рост (см)</label>
                  <input type="number" value={sportProfile.height} onChange={(e) => setSportProfile({...sportProfile, height: parseInt(e.target.value)})} className="w-full p-3 rounded-xl bg-gray-700 outline-none" />
                </div>
                <div>
                  <label className="block mb-2 text-sm font-semibold">Вес (кг)</label>
                  <input type="number" value={sportProfile.weight} onChange={(e) => setSportProfile({...sportProfile, weight: parseInt(e.target.value)})} className="w-full p-3 rounded-xl bg-gray-700 outline-none" />
                </div>
              </div>

              <div>
                <label className="block mb-2 text-sm font-semibold">Возраст</label>
                <input type="number" value={sportProfile.age} onChange={(e) => setSportProfile({...sportProfile, age: parseInt(e.target.value)})} className="w-full p-3 rounded-xl bg-gray-700 outline-none" />
              </div>

              <div>
                <label className="block mb-2 text-sm font-semibold">Тренировок в неделю</label>
                <input type="number" value={sportProfile.trainingDays} onChange={(e) => setSportProfile({...sportProfile, trainingDays: parseInt(e.target.value)})} min="1" max="7" className="w-full p-3 rounded-xl bg-gray-700 outline-none" />
              </div>
              
              <div>
                <label className="block mb-2 text-sm font-semibold">Уровень</label>
                <select value={sportProfile.experience} onChange={(e) => setSportProfile({...sportProfile, experience: e.target.value})} className="w-full p-3 rounded-xl bg-gray-700 outline-none">
                  <option value="beginner">🌱 Начинающий</option>
                  <option value="intermediate">💪 Средний</option>
                  <option value="advanced">🔥 Продвинутый</option>
                  <option value="professional">⭐ Профессионал</option>
                </select>
              </div>

              <div className="bg-blue-900/30 border border-blue-500 rounded-xl p-4">
                <p className="text-sm mb-2"><strong>Примеры профи:</strong></p>
                <p className="text-sm opacity-80">{SPORTS.find(s => s.id === sportProfile.sport)?.pros.join(', ')}</p>
              </div>
              
              <button onClick={getSportAdvice} className="w-full bg-gradient-to-r from-orange-600 to-red-600 rounded-xl py-4 font-bold text-lg hover:opacity-90 transition flex items-center justify-center gap-2">
                <Brain size={24} />
                Получить план от AI
              </button>
            </div>
          </div>
        </div>
      )}

      {showTDEECalc && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-end">
          <div className="bg-gray-800 w-full rounded-t-3xl max-h-[90vh] overflow-y-auto">
            <div className="p-4 border-b border-gray-700 flex justify-between items-center sticky top-0 bg-gray-800">
              <h3 className="font-bold text-lg">Калькулятор TDEE</h3>
              <button onClick={() => setShowTDEECalc(false)} className="p-2 hover:bg-gray-700 rounded-full">
                <X size={24} />
              </button>
            </div>
            
            <div className="p-6 space-y-6">
              {(() => {
                const calc = calculateTDEE();
                return (
                  <>
                    <div className="bg-gradient-to-br from-purple-900 to-pink-900 rounded-2xl p-6">
                      <h4 className="font-semibold mb-4">Ваши показатели</h4>
                      <div className="grid grid-cols-2 gap-4 text-center">
                        <div>
                          <p className="text-3xl font-bold">{calc.bmr}</p>
                          <p className="text-sm opacity-80">BMR (базовый метаболизм)</p>
                        </div>
                        <div>
                          <p className="text-3xl font-bold">{calc.tdee}</p>
                          <p className="text-sm opacity-80">TDEE (расход калорий)</p>
                        </div>
                      </div>
                    </div>

                    <div className="bg-gray-700 rounded-2xl p-6">
                      <h4 className="font-semibold mb-4">Рекомендации</h4>
                      <div className="space-y-3">
                        <div className="flex justify-between">
                          <span>Калории для цели</span>
                          <span className="font-bold text-green-400">{calc.goalCalories} ккал</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Белки</span>
                          <span className="font-bold" style={{ color: '#3b82f6' }}>{calc.protein}г</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Углеводы</span>
                          <span className="font-bold" style={{ color: '#eab308' }}>{calc.carbs}г</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Жиры</span>
                          <span className="font-bold" style={{ color: '#ec4899' }}>{calc.fat}г</span>
                        </div>
                      </div>
                    </div>

                    <button onClick={() => { setUserStats(prev => ({ ...prev, caloriesGoal: calc.goalCalories, proteinGoal: calc.protein, carbsGoal: calc.carbs, fatGoal: calc.fat })); setShowTDEECalc(false); }} className="w-full bg-purple-600 hover:bg-purple-700 rounded-xl py-4 font-bold text-lg transition">
                      Применить настройки
                    </button>

                    <div className="bg-blue-900/30 border border-blue-500 rounded-xl p-4">
                      <p className="text-sm">💡 Эти показатели рассчитаны на основе формулы Миффлина-Сан Жеора для вашей цели: {userProfile.goal === 'lose' ? 'похудение' : userProfile.goal === 'gain' ? 'набор массы' : 'поддержание формы'}</p>
                    </div>
                  </>
                );
              })()}
            </div>
          </div>
        </div>
      )}

      {showSettings && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-end">
          <div className="bg-gray-800 w-full rounded-t-3xl max-h-[90vh] overflow-y-auto">
            <div className="p-4 border-b border-gray-700 flex justify-between items-center sticky top-0 bg-gray-800">
              <h3 className="font-bold text-lg">Настройки</h3>
              <button onClick={() => setShowSettings(false)} className="p-2 hover:bg-gray-700 rounded-full">
                <X size={24} />
              </button>
            </div>
            
            <div className="p-6 space-y-6">
              <div>
                <h4 className="font-semibold mb-4">Профиль</h4>
                <div className="space-y-3">
                  <input type="text" value={userProfile.name} onChange={(e) => setUserProfile({...userProfile, name: e.target.value})} placeholder="Имя" className="w-full p-3 rounded-xl bg-gray-700 outline-none" />
                  <div className="grid grid-cols-2 gap-3">
                    <input type="number" value={userProfile.age} onChange={(e) => setUserProfile({...userProfile, age: parseInt(e.target.value)})} placeholder="Возраст" className="w-full p-3 rounded-xl bg-gray-700 outline-none" />
                    <select value={userProfile.gender} onChange={(e) => setUserProfile({...userProfile, gender: e.target.value})} className="w-full p-3 rounded-xl bg-gray-700 outline-none">
                      <option value="male">Мужской</option>
                      <option value="female">Женский</option>
                    </select>
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <input type="number" value={userProfile.height} onChange={(e) => setUserProfile({...userProfile, height: parseInt(e.target.value)})} placeholder="Рост (см)" className="w-full p-3 rounded-xl bg-gray-700 outline-none" />
                    <input type="number" value={userProfile.weight} onChange={(e) => setUserProfile({...userProfile, weight: parseInt(e.target.value)})} placeholder="Вес (кг)" className="w-full p-3 rounded-xl bg-gray-700 outline-none" />
                  </div>
                  <select value={userProfile.activityLevel} onChange={(e) => setUserProfile({...userProfile, activityLevel: e.target.value})} className="w-full p-3 rounded-xl bg-gray-700 outline-none">
                    <option value="sedentary">Сидячий образ</option>
                    <option value="light">Легкая активность</option>
                    <option value="moderate">Умеренная</option>
                    <option value="active">Активная</option>
                    <option value="veryActive">Очень активная</option>
                  </select>
                  <select value={userProfile.goal} onChange={(e) => setUserProfile({...userProfile, goal: e.target.value})} className="w-full p-3 rounded-xl bg-gray-700 outline-none">
                    <option value="lose">Похудение</option>
                    <option value="maintain">Поддержание</option>
                    <option value="gain">Набор массы</option>
                  </select>
                </div>
              </div>

              <div className="border-t border-gray-700 pt-6">
                <h4 className="font-semibold mb-4">API Настройки</h4>
                <div className="bg-blue-900/30 border border-blue-500 rounded-xl p-4 mb-4">
                  <p className="text-sm">💡 Для AI чата нужен API ключ</p>
                </div>
                
                <div className="space-y-3">
                  <select value={apiProvider} onChange={(e) => { setApiProvider(e.target.value); setSelectedModel(AI_MODELS[e.target.value][0]); }} className="w-full p-3 rounded-xl bg-gray-700 outline-none">
                    <option value="openrouter">OpenRouter</option>
                    <option value="openai">OpenAI</option>
                    <option value="anthropic">Anthropic</option>
                  </select>
                  
                  <input type="password" value={apiKey} onChange={(e) => setApiKey(e.target.value)} placeholder="API ключ" className="w-full p-3 rounded-xl bg-gray-700 outline-none" />
                  <p className="text-xs opacity-60">
                    {apiProvider === 'openrouter' && '🔗 Получите на openrouter.ai/keys'}
                    {apiProvider === 'openai' && '🔗 Получите на platform.openai.com/api-keys'}
                    {apiProvider === 'anthropic' && '🔗 Получите на console.anthropic.com/settings/keys'}
                  </p>
                  
                  <select value={selectedModel} onChange={(e) => setSelectedModel(e.target.value)} className="w-full p-3 rounded-xl bg-gray-700 outline-none">
                    {AI_MODELS[apiProvider].map(model => (
                      <option key={model} value={model}>{model}</option>
                    ))}
                  </select>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      <div className="fixed bottom-0 left-0 right-0 bg-gray-800 border-t border-gray-700 shadow-2xl">
        <div className="flex justify-around p-2">
          <button onClick={() => setActiveTab('home')} className={`flex flex-col items-center p-3 rounded-xl transition ${activeTab === 'home' ? 'bg-purple-600' : 'opacity-60'}`}>
            <Home size={24} />
            <span className="text-xs mt-1">Главная</span>
          </button>
          <button onClick={() => setActiveTab('nutrition')} className={`flex flex-col items-center p-3 rounded-xl transition ${activeTab === 'nutrition' ? 'bg-purple-600' : 'opacity-60'}`}>
            <Utensils size={24} />
            <span className="text-xs mt-1">Питание</span>
          </button>
          <button onClick={() => setActiveTab('workouts')} className={`flex flex-col items-center p-3 rounded-xl transition ${activeTab === 'workouts' ? 'bg-purple-600' : 'opacity-60'}`}>
            <Dumbbell size={24} />
            <span className="text-xs mt-1">Тренировки</span>
          </button>
          <button onClick={() => setActiveTab('progress')} className={`flex flex-col items-center p-3 rounded-xl transition ${activeTab === 'progress' ? 'bg-purple-600' : 'opacity-60'}`}>
            <TrendingUp size={24} />
            <span className="text-xs mt-1">Прогресс</span>
          </button>
        </div>
      </div>

      <style>{`
        @keyframes fade-in { from { opacity: 0; transform: translateY(10px); } to { opacity: 1; transform: translateY(0); } }
        .animate-fade-in { animation: fade-in 0.3s ease-out; }
        @keyframes bounce { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(-5px); } }
        .dot-bounce { animation: bounce 0.6s infinite; }
      `}</style>
    </div>
  );
};

export default FitAIPro;