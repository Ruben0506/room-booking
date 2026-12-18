import { Link, useParams } from "react-router-dom";
import { ArrowLeft, CalendarDays, Clock3, MapPin, Users } from "lucide-react";
import { useBookingData } from "../state/BookingContext";
import { formatDate, hoursBetween } from "../utils";

export default function RoomDetailsPage() {
  const { id } = useParams(); const { rooms, bookings } = useBookingData();
  const room = rooms.find(r => r.id === Number(id));
  if (!room) return <div className="panel"><h2>Սենյակը չի գտնվել</h2><Link to="/" className="text-link">Վերադառնալ սենյակների ցանկ</Link></div>;
  const list = bookings.filter(b=>b.roomId===room.id).sort((a,b)=>(a.date+a.startTime).localeCompare(b.date+b.startTime));
  const totalHours = list.filter(b=>b.status==="active").reduce((sum,b)=>sum+hoursBetween(b.startTime,b.endTime),0);
  return <div className="page-content"><Link to="/" className="back-link"><ArrowLeft size={17}/> Վերադառնալ</Link>
    <section className="detail-hero"><div className="hero-mark"><MapPin size={32}/></div><div><span className="eyebrow">ROOM DETAILS</span><h2>{room.name}</h2><p>{room.description}</p></div><span className="hero-capacity"><Users size={16}/> {room.capacity} տեղ</span></section>
    <div className="detail-stats"><div className="mini-stat"><span>Տեղադրություն</span><strong>{room.location}</strong></div><div className="mini-stat"><span>Սարքավորումներ</span><strong>{room.equipment || "Նշված չէ"}</strong></div><div className="mini-stat"><span>Ամրագրված ժամեր</span><strong>{totalHours} ժ.</strong></div></div>
    <section className="panel"><div className="panel-heading"><div><h2>Ժամանակացույց</h2><p>Այս սենյակի բոլոր ամրագրումները։</p></div></div>
      {list.length===0 ? <div className="empty-state"><h3>Դեռ ամրագրումներ չկան</h3></div> :
      <div className="table-wrap"><table><thead><tr><th>Ամսաթիվ</th><th>Ժամ</th><th>Ամրագրող</th><th>Կարգավիճակ</th></tr></thead><tbody>{list.map(b=><tr key={b.id}><td>{formatDate(b.date)}</td><td><Clock3 size={14}/> {b.startTime}–{b.endTime}</td><td>{b.booker}</td><td><span className="status-tag">{b.status==="active"?"Ակտիվ":"Փակված"}</span></td></tr>)}</tbody></table></div>}
    </section>
  </div>;
}