import { useEffect, useState } from 'react'

import Navbar from '../components/layout/Navbar'

import Loader from '../components/ui/Loader'
import EmptyState from '../components/ui/EmptyState'

import ReservationForm from '../components/reservations/ReservationForm'
import ReservationList from '../components/reservations/ReservationList'
import ReservationFilters from '../components/reservations/ReservationFilters'

import {
  getReservations,
  createReservation,
  updateReservation,
  deleteReservation,
} from '../services/reservationsService'

function Panel() {
  const [reservations, setReservations] = useState([])

  const [loading, setLoading] = useState(true)

  const [error, setError] = useState('')

  const [editingReservation, setEditingReservation] =
    useState(null)

  const [currentFilter, setCurrentFilter] =
    useState('Todas')

  // GET
  const fetchReservations = async () => {
    try {
      setLoading(true)

      const data = await getReservations()

      setReservations(data)

      setError('')
    } catch (err) {
      setError(
        'No se pudieron cargar las reservas'
      )
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchReservations()
  }, [])

  // CREATE & UPDATE
  const handleSubmitReservation = async (
    reservationData
  ) => {
    try {
      if (editingReservation) {
        const updatedReservation =
          await updateReservation(
            editingReservation.id,
            reservationData
          )

        setReservations((prev) =>
          prev.map((reservation) =>
            reservation.id === updatedReservation.id
              ? updatedReservation
              : reservation
          )
        )

        setEditingReservation(null)
      } else {
        const newReservation =
          await createReservation(reservationData)

        setReservations((prev) => [
          newReservation,
          ...prev,
        ])
      }
    } catch (error) {
      console.log(error)
    }
  }

  // DELETE
  const handleDeleteReservation = async (id) => {
    try {
      await deleteReservation(id)

      setReservations((prev) =>
        prev.filter(
          (reservation) => reservation.id !== id
        )
      )
    } catch (error) {
      console.log(error)
    }
  }

  // FINALIZE
  const handleFinalizeReservation = async (
    reservation
  ) => {
    try {
      const updatedReservation =
        await updateReservation(reservation.id, {
          ...reservation,
          estado: 'Finalizada',
        })

      setReservations((prev) =>
        prev.map((item) =>
          item.id === updatedReservation.id
            ? updatedReservation
            : item
        )
      )
    } catch (error) {
      console.log(error)
    }
  }

  // EDIT
  const handleEditReservation = (
    reservation
  ) => {
    setEditingReservation(reservation)
  }

  // FILTERS
  const filteredReservations =
    currentFilter === 'Todas'
      ? reservations
      : reservations.filter(
          (reservation) =>
            reservation.estado === currentFilter
        )

  return (
    <div className="min-h-screen bg-gray-100">

      <Navbar />

      <main className="max-w-7xl mx-auto p-4 md:p-6">

        <ReservationForm
          onSubmit={handleSubmitReservation}
          editingReservation={editingReservation}
          clearEdit={() =>
            setEditingReservation(null)
          }
        />

        <ReservationFilters
          currentFilter={currentFilter}
          setCurrentFilter={setCurrentFilter}
        />

        {loading && <Loader />}

        {error && (
          <div className="bg-red-100 text-red-700 p-4 rounded-xl mb-5">
            {error}
          </div>
        )}

        {!loading &&
          filteredReservations.length === 0 && (
            <EmptyState />
          )}

        {!loading &&
          filteredReservations.length > 0 && (
            <ReservationList
              reservations={filteredReservations}
              onDelete={handleDeleteReservation}
              onFinalize={
                handleFinalizeReservation
              }
              onEdit={handleEditReservation}
            />
          )}

      </main>
    </div>
  )
}

export default Panel