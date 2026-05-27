function Panel() {
  const user = JSON.parse(localStorage.getItem('host'))

  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <div className="bg-white p-6 rounded-2xl shadow">
        <h1 className="text-2xl font-bold mb-2">
          Bienvenido {user.nombre}
        </h1>

        <p className="text-gray-600">
          Turno: {user.turno}
        </p>
      </div>
    </div>
  )
}

export default Panel