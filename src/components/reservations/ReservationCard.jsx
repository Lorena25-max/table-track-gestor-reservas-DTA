import Swal from 'sweetalert2'
import { formatDate } from '../../utils/formatDate'

function ReservationCard({
  reservation,
  onDelete,
  onFinalize,
  onEdit,
}) {
  const handleDelete = () => {
    Swal.fire({
      title: '¿Estás seguro?',
      text: 'Esta acción no se puede revertir',
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#ef4444',
      cancelButtonColor: '#6b7280',
      confirmButtonText: 'Sí, eliminar',
    }).then((result) => {
      if (result.isConfirmed) {
        onDelete(reservation.id)

        Swal.fire({
          icon: 'success',
          title: 'Eliminada',
          timer: 1200,
          showConfirmButton: false,
        })
      }
    })
  }

  return (
    <div className="bg-white rounded-2xl shadow-sm hover:shadow-xl transition-all duration-200 border border-gray-200 p-5">
      <div className="flex justify-between items-start mb-4">
        <div>
          <h3 className="text-xl font-bold text-gray-800">
            {reservation.nombreCliente}
          </h3>

          <p className="text-gray-500 text-sm">
            {formatDate(reservation.fechaHora)}
          </p>
        </div>

        <span
          className={`px-3 py-1 rounded-full text-sm font-medium ${
            reservation.estado === 'Confirmada'
              ? 'bg-green-100 text-green-700'
              : reservation.estado === 'En Espera'
              ? 'bg-yellow-100 text-yellow-700'
              : 'bg-gray-200 text-gray-700'
          }`}
        >
          {reservation.estado}
        </span>
      </div>

      <p className="text-gray-600 mb-5">
        Personas: {reservation.cantidadPersonas}
      </p>

      <div className="flex flex-wrap gap-3">
        <button
          onClick={() => onEdit(reservation)}
          className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-xl transition"
        >
          Editar
        </button>

        <button
          onClick={() => onFinalize(reservation)}
          className="bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded-xl transition"
        >
          Finalizar
        </button>

        <button
          onClick={handleDelete}
          className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-xl transition"
        >
          Eliminar
        </button>
      </div>
    </div>
  )
}

export default ReservationCard