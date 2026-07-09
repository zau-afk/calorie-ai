function MealHistory({ meals }) {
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

              <h4 className="font-bold text-gray-800">
                {meal.name}
              </h4>


              <p className="text-gray-500 mt-1">
                {meal.calories} kcal
              </p>


            </div>

          ))

        )}


      </div>


    </section>
  )
}


export default MealHistory