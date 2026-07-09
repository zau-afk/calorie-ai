import { useState } from "react"

import Header from "./components/Header"
import CalorieCard from "./components/CalorieCard"
import NutritionSummary from "./components/NutritionSummary"
import MealHistory from "./components/MealHistory"
import AddMealButton from "./components/AddMealButton"
import MealForm from "./components/MealForm"


function App() {

  const [showForm, setShowForm] = useState(false)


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


        <CalorieCard />


        <button
          onClick={() => setShowForm(!showForm)}
          className="mt-8 w-full bg-green-600 text-white py-4 rounded-2xl font-semibold shadow-sm"
        >
          + Adicionar refeição
        </button>


        {showForm && <MealForm />}


        <NutritionSummary />


        <MealHistory />


      </main>


    </div>
  )
}

export default App