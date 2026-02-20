import { create } from 'zustand'
import type { Database } from '@/types/database'

type Meal = Database['public']['Tables']['meals']['Row']

interface MealState {
  todaysMeals: Meal[]
  isAnalyzing: boolean
  setTodaysMeals: (meals: Meal[]) => void
  addMeal: (meal: Meal) => void
  setAnalyzing: (analyzing: boolean) => void
}

export const useMealStore = create<MealState>((set) => ({
  todaysMeals: [],
  isAnalyzing: false,
  setTodaysMeals: (todaysMeals) => set({ todaysMeals }),
  addMeal: (meal) => set((state) => ({ todaysMeals: [...state.todaysMeals, meal] })),
  setAnalyzing: (isAnalyzing) => set({ isAnalyzing }),
}))
