import { useMemo, useState } from "react";
import { CalendarDays, Search, Trash2 } from "lucide-react";
import { useBookingData } from "../state/BookingContext";
import { formatDate, hoursBetween } from "../utils";

export default function BookingsPage() {
  const { bookings, rooms, deleteBooking, updateBooking } = useBookingData();
  const [search,setSearch]=useState(""); const [status,setStatus]=useState("all"); const [date,setDate]=useState("");
  const rows=useMemo(()=>bookings.filter(b=>{
    const room=rooms.find(r=>r.id===b.roomId);
    return (b.booker.toLowerCase().includes(search.toLowerCase()) || room?.name.toLowerCase().includes(search.toLowerCase())) &&
      (status==="all" || b.status===status) && (!date || b.date===date);
  }).sort((a,b)=>(a.date+a.startTime).localeCompare(b.date+b.startTime)),[bookings,rooms,search,status,date]);
  const total=rows.filter(b=>b.status==="active").reduce((sum,b)=>sum+hoursBetween(b.startTime,b.endTime),0);
  return <div className="page-content"><section className="stats-grid"><div className="stat-card"><span>Բոլոր գրառումները</span><strong>{bookings.length}</strong><div className="stat-icon purple"><CalendarDays/></div></div><div className="stat-card"><span>Ակտիվ ամրագրումներ</span><strong>{bookings.filter(b=>b.status==="active").length}</strong><div className="stat-icon green"><CalendarDays/></div></div><div className="stat-card"><span>Ընդհանուր ժամեր՝ զտված</span><strong>{total}</strong><div className="stat-icon blue"><CalendarDays/></div></div></section>
    <section className="panel"><div className="panel-heading"><div><h2>Ամրագրումների ցանկ</h2><p>Դիտեք, փակեք կամ ջնջեք ամրագրումները։</p></div></div>
      <div className="filters"><div className="search-box"><Search size={17}/><input value={search} onChange={e=>setSearch(e.target.value)} placeholder="Անուն կամ սենյակ…"/></div><label className="filter-label">Կարգավիճակ<select value={status} onChange={e=>setStatus(e.target.value)}><option value="all">Բոլորը</option><option value="active">Ակտիվ</option><option value="closed">Փակված</option></select></label><label className="filter-label">Ամսաթիվ<input type="date" value={date} onChange={e=>setDate(e.target.value)}/></label></div>
      {rows.length===0 ? <div className="empty-state"><h3>Ամրագրումներ չկան</h3><p>Փորձեք փոխել զտիչները կամ ստեղծել նոր ամրագրում։</p></div> :
      <div className="table-wrap"><table><thead><tr><th>Սենյակ</th><th>Ամսաթիվ</th><th>Ժամ</th><th>Ամրագրող</th><th>Տևողություն</th><th>Կարգավիճակ</th><th>Գործողություն</th></tr></thead><tbody>{rows.map(b=><tr key={b.id}><td><strong>{rooms.find(r=>r.id===b.roomId)?.name || "Ջնջված սենյակ"}</strong></td><td>{formatDate(b.date)}</td><td>{b.startTime}–{b.endTime}</td><td>{b.booker}</td><td>{hoursBetween(b.startTime,b.endTime)} ժ.</td><td><span className={`status-tag ${b.status==="closed"?"closed":""}`}>{b.status==="active"?"Ակտիվ":"Փակված"}</span></td><td><div className="table-actions">{b.status==="active" && <button className="btn tiny" onClick={()=>updateBooking({...b,status:"closed"})}>Փակել</button>}<button className="icon-btn danger" title="Ջնջել" onClick={()=>{if(confirm("Ջնջե՞լ այս ամրագրումը։"))deleteBooking(b.id);}}><Trash2 size={16}/></button></div></td></tr>)}</tbody></table></div>}
    </section></div>;
}