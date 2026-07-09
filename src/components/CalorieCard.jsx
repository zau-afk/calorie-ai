function CalorieCard({ calories }) {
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
          className="bg-green-600 h-3 rounded-full"
          style={{
            width: `${Math.min((calories / 2000) * 100, 100)}%`
          }}
        >
        </div>

      </div>


      <p className="mt-4 text-sm text-gray-500">
        Meta diária: 2000 kcal
      </p>


    </div>
  )
}


export default CalorieCard