import { useState, useEffect } from "react"
import { analyzeFood } from "../services/nutritionService"

function MealForm({ addMeal, meal }) {

  const [name, setName] = useState("")
  const [calories, setCalories] = useState("")
  const [protein, setProtein] = useState("")
  const [carbs, setCarbs] = useState("")
  const [fat, setFat] = useState("")


  useEffect(() => {

    if (meal) {

      setName(meal.name)
      setCalories(meal.calories)
      setProtein(meal.protein)
      setCarbs(meal.carbs)
      setFat(meal.fat)

    } else {

      setName("")
      setCalories("")
      setProtein("")
      setCarbs("")
      setFat("")

    }

  }, [meal])



  function handleAnalyze() {

    const result = analyzeFood(name)

    setCalories(result.calories)
    setProtein(result.protein)
    setCarbs(result.carbs)
    setFat(result.fat)

  }



  function handleSubmit() {

    const newMeal = {

      name,
      calories,
      protein,
      carbs,
      fat,
      date: meal?.date || new Date().toISOString()

    }

    addMeal(newMeal)

    setName("")
    setCalories("")
    setProtein("")
    setCarbs("")
    setFat("")

  }



  return (
    <div className="mt-6 bg-white rounded-2xl shadow-sm p-6">

      <h3 className="text-xl font-bold text-gray-800">
        {meal ? "Editar refeição" : "Adicionar refeição"}
      </h3>


      <div className="mt-4">

        <label className="text-sm text-gray-500">
          Nome do alimento
        </label>

        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Ex: Banana"
          className="mt-2 w-full border rounded-xl px-4 py-3"
        />

        <button
          onClick={handleAnalyze}
          className="mt-3 w-full bg-gray-200 py-3 rounded-xl font-semibold"
        >
          Analisar alimento
        </button>

      </div>


      <div className="mt-4">

        <label className="text-sm text-gray-500">
          Calorias
        </label>

        <input
          type="number"
          value={calories}
          onChange={(e) => setCalories(e.target.value)}
          className="mt-2 w-full border rounded-xl px-4 py-3"
        />

      </div>


      <div className="mt-4">

        <label className="text-sm text-gray-500">
          Proteína (g)
        </label>

        <input
          type="number"
          value={protein}
          onChange={(e) => setProtein(e.target.value)}
          className="mt-2 w-full border rounded-xl px-4 py-3"
        />

      </div>


      <div className="mt-4">

        <label className="text-sm text-gray-500">
          Carboidratos (g)
        </label>

        <input
          type="number"
          value={carbs}
          onChange={(e) => setCarbs(e.target.value)}
          className="mt-2 w-full border rounded-xl px-4 py-3"
        />

      </div>


      <div className="mt-4">

        <label className="text-sm text-gray-500">
          Gorduras (g)
        </label>

        <input
          type="number"
          value={fat}
          onChange={(e) => setFat(e.target.value)}
          className="mt-2 w-full border rounded-xl px-4 py-3"
        />

      </div>


      <button
        onClick={handleSubmit}
        className="mt-6 w-full bg-green-600 text-white py-3 rounded-xl font-semibold"
      >
        {meal ? "Guardar alterações" : "Guardar refeição"}
      </button>

    </div>
  )
}

export default MealForm