import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { api } from "../api";

const BookingContext = createContext(null);

export function BookingProvider({ children }) {
  const [rooms, setRooms] = useState([]);
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const refresh = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const [roomData, bookingData] = await Promise.all([api.getRooms(), api.getBookings()]);
      setRooms(roomData);
      setBookings(bookingData);
    } catch (err) {
      setError(err.message || "Տվյալները բեռնել չհաջողվեց։");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { refresh(); }, [refresh]);

  const value = useMemo(() => ({
    rooms, bookings, loading, error, refresh,
    addRoom: async (data) => { await api.addRoom(data); await refresh(); },
    updateRoom: async (data) => { await api.updateRoom(data); await refresh(); },
    deleteRoom: async (id) => {
      const related = bookings.filter((b) => b.roomId === Number(id));
      for (const booking of related) await api.deleteBooking(booking.id);
      await api.deleteRoom(id); await refresh();
    },
    addBooking: async (data) => { await api.addBooking(data); await refresh(); },
    updateBooking: async (data) => { await api.updateBooking(data); await refresh(); },
    deleteBooking: async (id) => { await api.deleteBooking(id); await refresh(); }
  }), [rooms, bookings, loading, error, refresh]);

  return <BookingContext.Provider value={value}>{children}</BookingContext.Provider>;
}

export function useBookingData() {
  const context = useContext(BookingContext);
  if (!context) throw new Error("useBookingData-ը պետք է օգտագործվի BookingProvider-ի ներսում։");
  return context;
}