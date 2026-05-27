import { useNavigate } from 'react-router-dom'

function Navbar() {
  const navigate = useNavigate()

  const user = JSON.parse(localStorage.getItem('host'))

  const handleLogout = () => {
    localStorage.removeItem('host')
    navigate('/login')
  }

  return (
    <header className="bg-white shadow-sm border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 py-4 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        
        <div>
          <h1 className="text-2xl font-bold text-gray-800">
            TableTrack
          </h1>

          <p className="text-gray-500 text-sm">
            Host: {user.nombre} • Turno: {user.turno}
          </p>
        </div>

        <button
          onClick={handleLogout}
          className="bg-red-500 hover:bg-red-600 transition text-white px-5 py-2 rounded-xl font-medium"
        >
          Cerrar sesión
        </button>
      </div>
    </header>
  )
}

export default Navbar