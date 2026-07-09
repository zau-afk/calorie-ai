function NutritionSummary({ protein, carbs, fat }) {
  return (
    <section>

      <h3 className="mt-10 text-xl font-bold text-gray-800">
        Resumo nutricional
      </h3>


      <div className="mt-4 grid grid-cols-3 gap-3">


        <div className="bg-white rounded-2xl p-4 text-center shadow-sm">

          <p className="text-gray-500 text-sm">
            Proteína
          </p>

          <p className="text-xl font-bold text-gray-800 mt-2">
            {protein} g
          </p>

        </div>



        <div className="bg-white rounded-2xl p-4 text-center shadow-sm">

          <p className="text-gray-500 text-sm">
            Carboidratos
          </p>

          <p className="text-xl font-bold text-gray-800 mt-2">
            {carbs} g
          </p>

        </div>



        <div className="bg-white rounded-2xl p-4 text-center shadow-sm">

          <p className="text-gray-500 text-sm">
            Gorduras
          </p>

          <p className="text-xl font-bold text-gray-800 mt-2">
            {fat} g
          </p>

        </div>


      </div>

    </section>
  )
}

export default NutritionSummary