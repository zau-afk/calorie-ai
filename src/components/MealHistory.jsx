function MealHistory({ meals, removeMeal, editMeal }) {

  function formatDate(date) {

    if (!date) {
      return "Data não disponível"
    }

    return new Date(date).toLocaleString("pt-PT", {
      dateStyle: "short",
      timeStyle: "short"
    })

  }


  return (
    <section className="mt-10">

      <h3 className="text-xl font-bold text-gray-800">
        Histórico de refeições
      </h3>

      <div className="mt-4 space-y-4">

        {meals.length === 0 ? (

          <div className="bg-white rounded-2xl p-6 text-center shadow-sm">

            <p className="text-gray-500">
              Nenhuma refeição adicionada
            </p>

          </div>

        ) : (

          meals.map((meal, index) => (

            <div
              key={index}
              className="bg-white rounded-2xl p-5 shadow-sm"
            >

              <div className="flex justify-between items-start">

                <div>

                  <h4 className="font-bold text-gray-800">
                    {meal.name}
                  </h4>

                  <p className="text-green-600 font-semibold mt-1">
                    {meal.calories} kcal
                  </p>

                </div>

              </div>


              <div className="mt-4 text-sm text-gray-500 space-y-1">

                <p>
                  🥩 Proteína: {meal.protein || 0} g
                </p>

                <p>
                  🍚 Carboidratos: {meal.carbs || 0} g
                </p>

                <p>
                  🥑 Gorduras: {meal.fat || 0} g
                </p>

                <p className="mt-3 text-xs text-gray-400">
                  📅 {formatDate(meal.date)}
                </p>

              </div>


              <div className="mt-5 flex gap-3">

                <button
                  onClick={() => editMeal(index)}
                  className="flex-1 bg-blue-500 text-white py-2 rounded-xl font-semibold"
                >
                  ✏️ Editar
                </button>

                <button
                  onClick={() => removeMeal(index)}
                  className="flex-1 bg-red-500 text-white py-2 rounded-xl font-semibold"
                >
                  🗑️ Apagar
                </button>

              </div>

            </div>

          ))

        )}

      </div>

    </section>
  )
}

export default MealHistory