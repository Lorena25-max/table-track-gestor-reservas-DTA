import ReservationCard from './ReservationCard'

function ReservationList({
  reservations,
  onDelete,
  onFinalize,
  onEdit,
}) {
  return (
    <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-5">
      {reservations.map((reservation) => (
        <ReservationCard
          key={reservation.id}
          reservation={reservation}
          onDelete={onDelete}
          onFinalize={onFinalize}
          onEdit={onEdit}
        />
      ))}
    </div>
  )
}

export default ReservationList