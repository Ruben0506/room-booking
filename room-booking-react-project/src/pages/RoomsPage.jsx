import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { CalendarPlus, Edit3, MapPin, Plus, Search, Users, Trash2, X } from "lucide-react";
import { useBookingData } from "../state/BookingContext";
import { useRoomFilters } from "../hooks/useRoomFilters";
import RoomForm from "../components/RoomForm";
import BookingForm from "../components/BookingForm";

export default function RoomsPage() {
  const { rooms, bookings, addRoom, updateRoom, deleteRoom, addBooking } = useBookingData();
  const [search, setSearch] = useState(""); const [capacity, setCapacity] = useState("0");
  const [date, setDate] = useState(""); const [start, setStart] = useState(""); const [end, setEnd] = useState("");
  const [modal, setModal] = useState(""); const [editing, setEditing] = useState(null); const [selectedRoom, setSelectedRoom] = useState(null);
  const filtered = useRoomFilters(rooms, bookings, search, capacity, date, start, end);
  const activeToday = bookings.filter(b => b.status === "active").length;
  async function saveRoom(data) {
    if (editing) await updateRoom({ ...data, id: editing.id }); else await addRoom(data);
    setModal(""); setEditing(null);
  }
  async function saveBooking(data) {
    const conflict = bookings.some(b => b.roomId === data.roomId && b.date === data.date && b.status === "active" &&
      (!data.id || b.id !== data.id) && data.startTime < b.endTime && data.endTime > b.startTime);
    if (conflict) throw new Error("Ժամային համընկնում կա։ Ընտրեք այլ ժամ։");
    await addBooking(data); setModal("");
  }
  return <div className="page-content">
    <section className="stats-grid">
      <div className="stat-card"><span>Բոլոր սենյակները</span><strong>{rooms.length}</strong><div className="stat-icon purple"><Users/></div></div>
      <div className="stat-card"><span>Ակտիվ ամրագրումներ</span><strong>{activeToday}</strong><div className="stat-icon blue"><CalendarPlus/></div></div>
      <div className="stat-card"><span>Ազատ սենյակներ</span><strong>{filtered.length}</strong><div className="stat-icon green"><MapPin/></div></div>
    </section>
    <section className="panel">
      <div className="panel-heading"><div><h2>Սենյակներ</h2><p>Կառավարեք տարածքները և գտեք ազատ ժամեր։</p></div><button className="btn primary" onClick={() => {setEditing(null);setModal("room");}}><Plus size={17}/> Ավելացնել սենյակ</button></div>
      <div className="filters">
        <div className="search-box"><Search size={17}/><input aria-label="Որոնել սենյակ" value={search} onChange={e=>setSearch(e.target.value)} placeholder="Որոնել անունով…"/></div>
        <label className="filter-label">Նվազագույն տեղեր<select value={capacity} onChange={e=>setCapacity(e.target.value)}><option value="0">Բոլորը</option><option value="4">4+</option><option value="6">6+</option><option value="8">8+</option><option value="10">10+</option></select></label>
        <label className="filter-label">Ամսաթիվ<input type="date" value={date} onChange={e=>setDate(e.target.value)}/></label>
        <label className="filter-label">Ժամեր <div className="time-pair"><input aria-label="Սկիզբ" type="time" value={start} onChange={e=>setStart(e.target.value)}/><input aria-label="Ավարտ" type="time" value={end} onChange={e=>setEnd(e.target.value)}/></div></label>
        {(date || start || end || search || capacity !== "0") && <button className="icon-btn" title="Մաքրել զտիչները" onClick={()=>{setDate("");setStart("");setEnd("");setSearch("");setCapacity("0");}}><X size={17}/></button>}
      </div>
      {filtered.length === 0 ? <div className="empty-state"><div className="empty-icon">⌕</div><h3>Սենյակներ չեն գտնվել</h3><p>Փոխեք որոնման կամ ազատ ժամերի պայմանները։</p></div> :
      <div className="room-grid">{filtered.map(room => <article className="room-card" key={room.id}>
        <div className="room-visual"><div className="room-symbol"><MapPin size={25}/></div><span className="room-capacity"><Users size={14}/> {room.capacity} տեղ</span></div>
        <div className="room-body"><div className="room-title-row"><h3>{room.name}</h3><span className="available-pill">Հասանելի</span></div><p className="room-location">{room.location}</p><p className="room-description">{room.description || "Նկարագրություն չկա։"}</p><div className="equipment">{room.equipment || "Սարքավորումներ նշված չեն"}</div>
          <div className="room-actions"><Link className="btn outline" to={`/rooms/${room.id}`}>Մանրամասներ</Link><button className="icon-btn" title="Ամրագրել" onClick={()=>{setSelectedRoom(room);setModal("booking");}}><CalendarPlus size={17}/></button><button className="icon-btn" title="Խմբագրել" onClick={()=>{setEditing(room);setModal("room");}}><Edit3 size={17}/></button><button className="icon-btn danger" title="Ջնջել" onClick={()=>{if(confirm("Ջնջե՞լ սենյակը և դրա ամրագրումները։")) deleteRoom(room.id);}}><Trash2 size={17}/></button></div>
        </div>
      </article>)}</div>}
    </section>
    {modal && <div className="modal-backdrop" onMouseDown={e=>{if(e.target===e.currentTarget)setModal("");}}><div className="modal"><div className="modal-head"><div><h2>{modal==="room" ? (editing?"Խմբագրել սենյակը":"Նոր սենյակ") : "Նոր ամրագրում"}</h2><p>Լրացրեք անհրաժեշտ տվյալները։</p></div><button className="icon-btn" onClick={()=>setModal("")}><X/></button></div>
      {modal==="room" ? <RoomForm initial={editing} onSave={saveRoom} onCancel={()=>setModal("")}/> : <BookingForm rooms={selectedRoom ? [selectedRoom] : rooms} onSave={saveBooking} onCancel={()=>setModal("")}/>}
    </div></div>}
  </div>;
}