function EmptyState() {
  return (
    <div className="bg-white rounded-2xl p-10 text-center shadow-sm border border-gray-200">
      <h3 className="text-xl font-semibold text-gray-700 mb-2">
        No hay reservas registradas
      </h3>

      <p className="text-gray-500">
        Crea una nueva reserva para comenzar.
      </p>
    </div>
  )
}

export default EmptyState