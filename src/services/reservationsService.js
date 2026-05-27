import axios from 'axios'

const API_URL = 'https://6a166ba31b90031f81b1038d.mockapi.io/reservations/reservations'

export const getReservations = async () => {
  const response = await axios.get(API_URL)
  return response.data
}

export const createReservation = async (reservationData) => {
  const response = await axios.post(API_URL, reservationData)
  return response.data
}

export const updateReservation = async (id, updatedData) => {
  const response = await axios.put(`${API_URL}/${id}`, updatedData)
  return response.data
}

export const deleteReservation = async (id) => {
  const response = await axios.delete(`${API_URL}/${id}`)
  return response.data
}