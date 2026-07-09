function Header() {
  return (
    <header className="w-full bg-white shadow-sm">
      <div className="max-w-md mx-auto flex items-center justify-between px-6 py-4">
        <h1 className="text-2xl font-bold text-green-600">
          CalorieAI
        </h1>

        <button className="w-10 h-10 rounded-full bg-green-100 text-green-700 font-bold">
          Z
        </button>
      </div>
    </header>
  )
}

export default Header