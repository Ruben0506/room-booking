const API_URL = "http://localhost:3001";

async function request(path, options = {}) {
  const response = await fetch(`${API_URL}${path}`, {
    headers: { "Content-Type": "application/json" },
    ...options
  });
  if (!response.ok) throw new Error("Սերվերի հետ կապի սխալ։ Ստուգեք՝ API-ն աշխատո՞ւմ է։");
  if (response.status === 204) return null;
  return response.json();
}

export const api = {
  getRooms: () => request("/rooms"),
  getBookings: () => request("/bookings"),
  addRoom: (room) => request("/rooms", { method: "POST", body: JSON.stringify(room) }),
  updateRoom: (room) => request(`/rooms/${room.id}`, { method: "PUT", body: JSON.stringify(room) }),
  deleteRoom: (id) => request(`/rooms/${id}`, { method: "DELETE" }),
  addBooking: (booking) => request("/bookings", { method: "POST", body: JSON.stringify(booking) }),
  updateBooking: (booking) => request(`/bookings/${booking.id}`, { method: "PUT", body: JSON.stringify(booking) }),
  deleteBooking: (id) => request(`/bookings/${id}`, { method: "DELETE" })
};