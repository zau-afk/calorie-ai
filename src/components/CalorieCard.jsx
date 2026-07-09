import { useState } from "react"

function CalorieCard({ calories, goal, setGoal }) {

  const [editingGoal, setEditingGoal] = useState(false)
  const [newGoal, setNewGoal] = useState(goal)

  const percentage = Math.min((calories / goal) * 100, 100)


  function saveGoal() {

    const value = Number(newGoal)

    if (value > 0) {
      setGoal(value)
    }

    setEditingGoal(false)

  }


  return (

    <div className="mt-8 bg-white rounded-2xl shadow-sm p-6">

      <h3 className="text-gray-500">
        Calorias consumidas
      </h3>


      <div className="mt-3 flex items-end gap-2">

        <span className="text-5xl font-bold text-green-600">
          {calories}
        </span>

        <span className="text-gray-500 mb-2">
          kcal
        </span>

      </div>


      <div className="mt-6 w-full bg-gray-200 rounded-full h-3">

        <div
          className="bg-green-600 h-3 rounded-full transition-all duration-300"
          style={{
            width: `${percentage}%`
          }}
        >
        </div>

      </div>


      <p className="mt-4 text-sm text-gray-500">
        {calories} / {goal} kcal
      </p>


      {editingGoal ? (

        <div className="mt-4 flex gap-2">

          <input
            type="number"
            value={newGoal}
            onChange={(e) => setNewGoal(e.target.value)}
            className="flex-1 border rounded-xl px-3 py-2"
          />

          <button
            onClick={saveGoal}
            className="bg-green-600 text-white px-4 rounded-xl"
          >
            Guardar
          </button>

        </div>

      ) : (

        <button
          onClick={() => {
            setNewGoal(goal)
            setEditingGoal(true)
          }}
          className="mt-4 text-green-600 font-semibold"
        >
          Alterar meta
        </button>

      )}

    </div>

  )
}

export default CalorieCard