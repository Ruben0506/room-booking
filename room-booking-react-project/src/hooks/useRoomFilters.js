import { useMemo } from "react";

export function useRoomFilters(rooms, bookings, search, minCapacity, date, startTime, endTime) {
  return useMemo(() => rooms.filter((room) => {
    const matchesName = room.name.toLowerCase().includes(search.toLowerCase());
    const matchesCapacity = room.capacity >= Number(minCapacity || 0);
    const hasConflict = date && startTime && endTime && bookings.some((booking) =>
      booking.roomId === room.id && booking.date === date && booking.status === "active" &&
      startTime < booking.endTime && endTime > booking.startTime
    );
    return matchesName && matchesCapacity && !hasConflict;
  }), [rooms, bookings, search, minCapacity, date, startTime, endTime]);
}