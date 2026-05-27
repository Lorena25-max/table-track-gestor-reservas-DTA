import Navbar from '../components/layout/Navbar'

function Panel() {
  return (
    <div className="min-h-screen bg-gray-100">
      
      <Navbar />

      <main className="max-w-7xl mx-auto p-4 md:p-6">
        
        <section className="bg-white rounded-2xl shadow-sm p-6 border border-gray-200">
          
          <h2 className="text-2xl font-bold text-gray-800 mb-2">
            Panel de Reservas
          </h2>

          <p className="text-gray-500">
            Aquí podrás gestionar todas las reservas del restaurante.
          </p>

        </section>

      </main>
    </div>
  )
}

export default Panel