export const formatDate = (date) => {
  return new Date(date).toLocaleString('es-CO', {
    dateStyle: 'medium',
    timeStyle: 'short',
  })
}