function MealForm() {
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
          placeholder="Ex: 500"
          className="mt-2 w-full border rounded-xl px-4 py-3"
        />

      </div>


      <button className="mt-6 w-full bg-green-600 text-white py-3 rounded-xl font-semibold">
        Guardar refeição
      </button>


    </div>
  )
}

export default MealForm