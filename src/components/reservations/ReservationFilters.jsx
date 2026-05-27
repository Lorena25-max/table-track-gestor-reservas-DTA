function ReservationFilters({
  currentFilter,
  setCurrentFilter,
}) {
  const filters = [
    'Todas',
    'En Espera',
    'Confirmada',
    'Finalizada',
  ]

  return (
    <div className="flex flex-wrap gap-3 mb-6">
      {filters.map((filter) => (
        <button
          key={filter}
          onClick={() => setCurrentFilter(filter)}
          className={`px-5 py-2 rounded-xl font-medium transition
            ${
              currentFilter === filter
                ? 'bg-blue-600 text-white'
                : 'bg-white border border-gray-300 text-gray-700 hover:bg-gray-100'
            }
          `}
        >
          {filter}
        </button>
      ))}
    </div>
  )
}

export default ReservationFilters