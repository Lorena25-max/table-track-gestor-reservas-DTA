import { useEffect, useState } from 'react'
import Swal from 'sweetalert2'

function ReservationForm({
  onSubmit,
  editingReservation,
  clearEdit,
}) {
  const initialState = {
    nombreCliente: '',
    fechaHora: '',
    cantidadPersonas: '',
    estado: 'En Espera',
  }

  const [formData, setFormData] = useState(initialState)
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    if (editingReservation) {
      setFormData({
        nombreCliente: editingReservation.nombreCliente || '',
        fechaHora: editingReservation.fechaHora || '',
        cantidadPersonas:
          editingReservation.cantidadPersonas || '',
        estado: editingReservation.estado || 'En Espera',
      })
    } else {
      setFormData(initialState)
    }
  }, [editingReservation])

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()

    if (!formData.nombreCliente.trim()) {
      return Swal.fire({
        icon: 'warning',
        title: 'Nombre requerido',
      })
    }

    if (!formData.fechaHora) {
      return Swal.fire({
        icon: 'warning',
        title: 'Fecha requerida',
      })
    }

    if (Number(formData.cantidadPersonas) <= 0) {
      return Swal.fire({
        icon: 'warning',
        title: 'Cantidad inválida',
      })
    }

    setLoading(true)

    await onSubmit({
      ...formData,
      cantidadPersonas: Number(formData.cantidadPersonas),
    })

    setFormData(initialState)

    if (clearEdit) clearEdit()

    setLoading(false)

    Swal.fire({
      icon: 'success',
      title: editingReservation
        ? 'Reserva actualizada'
        : 'Reserva creada',
      timer: 1200,
      showConfirmButton: false,
    })
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6 mb-6"
    >
      <h2 className="text-2xl font-bold mb-5 text-gray-800">
        {editingReservation
          ? 'Editar Reserva'
          : 'Nueva Reserva'}
      </h2>

      <div className="grid md:grid-cols-2 gap-5">
        <input
          type="text"
          name="nombreCliente"
          placeholder="Nombre cliente"
          value={formData.nombreCliente}
          onChange={handleChange}
          className="border border-gray-300 rounded-xl px-4 py-3 focus:ring-2 focus:ring-blue-500 outline-none"
        />

        <input
          type="datetime-local"
          name="fechaHora"
          value={formData.fechaHora}
          onChange={handleChange}
          className="border border-gray-300 rounded-xl px-4 py-3 focus:ring-2 focus:ring-blue-500 outline-none"
        />

        <input
          type="number"
          name="cantidadPersonas"
          placeholder="Cantidad personas"
          value={formData.cantidadPersonas}
          onChange={handleChange}
          className="border border-gray-300 rounded-xl px-4 py-3 focus:ring-2 focus:ring-blue-500 outline-none"
        />

        <select
          name="estado"
          value={formData.estado}
          onChange={handleChange}
          className="border border-gray-300 rounded-xl px-4 py-3 focus:ring-2 focus:ring-blue-500 outline-none"
        >
          <option value="En Espera">En Espera</option>
          <option value="Confirmada">Confirmada</option>
          <option value="Finalizada">Finalizada</option>
        </select>
      </div>

      <button
        type="submit"
        disabled={loading}
        className={`mt-5 px-6 py-3 rounded-xl text-white font-medium transition
          ${
            loading
              ? 'bg-blue-400'
              : 'bg-blue-600 hover:bg-blue-700'
          }`}
      >
        {loading
          ? 'Procesando...'
          : editingReservation
          ? 'Actualizar Reserva'
          : 'Crear Reserva'}
      </button>
    </form>
  )
}

export default ReservationForm