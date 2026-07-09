import { useState, useEffect } from "react"

import Header from "./components/Header"
import CalorieCard from "./components/CalorieCard"
import NutritionSummary from "./components/NutritionSummary"
import MealHistory from "./components/MealHistory"
import MealForm from "./components/MealForm"

function App() {

  const [showForm, setShowForm] = useState(false)

  const [editingIndex, setEditingIndex] = useState(null)

  const [dailyGoal, setDailyGoal] = useState(() => {

    const savedGoal = localStorage.getItem("dailyGoal")

    return savedGoal ? Number(savedGoal) : 2000

  })

  const [meals, setMeals] = useState(() => {

    const savedMeals = localStorage.getItem("meals")

    return savedMeals ? JSON.parse(savedMeals) : []

  })


  useEffect(() => {

    localStorage.setItem(
      "meals",
      JSON.stringify(meals)
    )

  }, [meals])


  useEffect(() => {

    localStorage.setItem(
      "dailyGoal",
      dailyGoal
    )

  }, [dailyGoal])


  function addMeal(meal) {

    if (editingIndex !== null) {

      const updatedMeals = [...meals]

      updatedMeals[editingIndex] = meal

      setMeals(updatedMeals)

      setEditingIndex(null)

    } else {

      setMeals([...meals, meal])

    }

    setShowForm(false)

  }


  function removeMeal(index) {

    const updatedMeals = meals.filter(
      (_, i) => i !== index
    )

    setMeals(updatedMeals)

  }


  function editMeal(index) {

    setEditingIndex(index)

    setShowForm(true)

  }


  const totalCalories = meals.reduce(
    (total, meal) => total + Number(meal.calories || 0),
    0
  )

  const totalProtein = meals.reduce(
    (total, meal) => total + Number(meal.protein || 0),
    0
  )

  const totalCarbs = meals.reduce(
    (total, meal) => total + Number(meal.carbs || 0),
    0
  )

  const totalFat = meals.reduce(
    (total, meal) => total + Number(meal.fat || 0),
    0
  )


  return (
    <div className="min-h-screen bg-gray-100">

      <Header />

      <main className="px-6 py-8 max-w-md mx-auto">

        <h2 className="text-3xl font-bold text-gray-800">
          Olá, Zau 👋
        </h2>

        <p className="mt-2 text-gray-500">
          Vamos acompanhar a sua alimentação hoje.
        </p>

        <CalorieCard
          calories={totalCalories}
          goal={dailyGoal}
          setGoal={setDailyGoal}
        />

        <button
          onClick={() => {
            setEditingIndex(null)
            setShowForm(!showForm)
          }}
          className="mt-8 w-full bg-green-600 text-white py-4 rounded-2xl font-semibold shadow-sm"
        >
          + Adicionar refeição
        </button>

        {showForm && (
          <MealForm
            addMeal={addMeal}
            meal={editingIndex !== null ? meals[editingIndex] : null}
          />
        )}

        <NutritionSummary
          protein={totalProtein}
          carbs={totalCarbs}
          fat={totalFat}
        />

        <MealHistory
          meals={meals}
          removeMeal={removeMeal}
          editMeal={editMeal}
        />

      </main>

    </div>
  )
}

export default App