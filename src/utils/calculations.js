export const calculateTDEE = (profile) => {
  const { weight, height, age, gender, activityLevel, goal } = profile;
  
  // BMR calculation (Mifflin-St Jeor)
  let bmr;
  if (gender === 'male') {
    bmr = 10 * weight + 6.25 * height - 5 * age + 5;
  } else {
    bmr = 10 * weight + 6.25 * height - 5 * age - 161;
  }

  // Activity multipliers
  const multipliers = {
    sedentary: 1.2,
    light: 1.375,
    moderate: 1.55,
    active: 1.725,
    veryActive: 1.9
  };

  const tdee = Math.round(bmr * multipliers[activityLevel]);
  
  // Adjust for goal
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

export const updateDailyStats = (meals) => {
  const today = new Date().toDateString();
  const todayMeals = meals.filter(m => new Date(m.date).toDateString() === today);
  
  return todayMeals.reduce((acc, meal) => ({
    calories: acc.calories + meal.calories,
    protein: acc.protein + meal.protein,
    carbs: acc.carbs + meal.carbs,
    fat: acc.fat + meal.fat
  }), { calories: 0, protein: 0, carbs: 0, fat: 0 });
};