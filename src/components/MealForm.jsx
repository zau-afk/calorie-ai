import { useState } from "react"


function MealForm({ addMeal }) {

  const [name, setName] = useState("")
  const [calories, setCalories] = useState("")
  const [protein, setProtein] = useState("")
  const [carbs, setCarbs] = useState("")
  const [fat, setFat] = useState("")


  function handleSubmit() {

    const meal = {
      name,
      calories,
      protein,
      carbs,
      fat
    }


    addMeal(meal)

    setName("")
    setCalories("")
    setProtein("")
    setCarbs("")
    setFat("")
  }


  return (
    <div className="mt-6 bg-white rounded-2xl shadow-sm p-6">


      <h3 className="text-xl font-bold text-gray-800">
        Adicionar refeição
      </h3>


      <div className="mt-4">

        <label className="text-sm text-gray-500">
          Nome do alimento
        </label>

        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Ex: Arroz com frango"
          className="mt-2 w-full border rounded-xl px-4 py-3"
        />

      </div>


      <div className="mt-4">

        <label className="text-sm text-gray-500">
          Calorias
        </label>

        <input
          type="number"
          value={calories}
          onChange={(e) => setCalories(e.target.value)}
          placeholder="Ex: 500"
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
          placeholder="Ex: 30"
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
          placeholder="Ex: 50"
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
          placeholder="Ex: 15"
          className="mt-2 w-full border rounded-xl px-4 py-3"
        />

      </div>


      <button
        onClick={handleSubmit}
        className="mt-6 w-full bg-green-600 text-white py-3 rounded-xl font-semibold"
      >
        Guardar refeição
      </button>


    </div>
  )
}


export default MealForm