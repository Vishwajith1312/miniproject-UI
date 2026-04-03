import { useState, useEffect } from 'react';

const STORAGE_KEY = 'nutrisnap-meals';

export function useMealHistory() {
  const [meals, setMeals] = useState([]);

  // Load from LocalStorage on mount
  useEffect(() => {
    const savedMeals = localStorage.getItem(STORAGE_KEY);
    if (savedMeals) {
      try {
        setMeals(JSON.parse(savedMeals));
      } catch (e) {
        console.error('Failed to parse previous meals', e);
      }
    }
  }, []);

  // Save to LocalStorage when meals array changes
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(meals));
  }, [meals]);

  const addMeal = (mealObj, multiplier = 1.0) => {
    const newMeal = {
      id: Date.now().toString(),
      timestamp: Date.now(),
      title: mealObj.title || 'Unknown Meal',
      calories: Math.round(mealObj.calories * multiplier),
      protein: Math.round((mealObj.protein || 0) * multiplier),
      carbs: Math.round((mealObj.carbs || 0) * multiplier),
      fat: Math.round((mealObj.fat || 0) * multiplier)
    };
    setMeals(prev => [newMeal, ...prev]);
  };

  const getTodayMeals = () => {
    const startOfToday = new Date();
    startOfToday.setHours(0, 0, 0, 0);
    
    return meals.filter(meal => meal.timestamp >= startOfToday.getTime());
  };

  const getTodayCalories = () => {
    return getTodayMeals().reduce((sum, meal) => sum + meal.calories, 0);
  };

  const getTodayMacros = () => {
    return getTodayMeals().reduce((acc, meal) => {
      acc.protein += meal.protein;
      acc.carbs += meal.carbs;
      acc.fat += meal.fat;
      return acc;
    }, { protein: 0, carbs: 0, fat: 0 });
  };

  const deleteMeal = (mealId) => {
    setMeals(prev => prev.filter(m => m.id !== mealId));
  };

  return {
    allMeals: meals,
    todayMeals: getTodayMeals(),
    todayCalories: getTodayCalories(),
    todayMacros: getTodayMacros(),
    addMeal,
    deleteMeal
  };
}
