import { NavLink, Route, Routes, useLocation } from "react-router-dom";
import { CalendarDays, DoorOpen, LayoutDashboard } from "lucide-react";
import RoomsPage from "./pages/RoomsPage";
import RoomDetailsPage from "./pages/RoomDetailsPage";
import BookingsPage from "./pages/BookingsPage";
import { useBookingData } from "./state/BookingContext";

export default function App() {
  const { loading, error } = useBookingData();
  const location = useLocation();
  const title = location.pathname.startsWith("/rooms/") ? "Սենյակի մանրամասներ" :
    location.pathname === "/bookings" ? "Ամրագրումներ" : "Սենյակների ցանկ";

  return <div className="app-shell">
    <aside className="sidebar">
      <div className="brand"><div className="brand-icon"><DoorOpen size={22}/></div><span>Roomly</span></div>
      <p className="side-caption">ԿԱՌԱՎԱՐՄԱՆ ՀԱՄԱԿԱՐԳ</p>
      <nav>
        <NavLink to="/" end><LayoutDashboard size={18}/> Սենյակներ</NavLink>
        <NavLink to="/bookings"><CalendarDays size={18}/> Ամրագրումներ</NavLink>
      </nav>
      <div className="sidebar-bottom"><span className="status-dot"/> API կապի ստուգում</div>
    </aside>
    <main className="main-area">
      <header className="topbar"><div><p className="eyebrow">ROOM MANAGEMENT</p><h1>{title}</h1></div><div className="avatar">R</div></header>
      {loading ? <div className="state-card"><div className="spinner"/>Տվյալները բեռնվում են…</div> :
       error ? <div className="state-card error"><h3>Չհաջողվեց բեռնել տվյալները</h3><p>{error}</p><p>Գործարկեք API սերվերը՝ <code>npm run api</code>։</p></div> :
       <Routes>
         <Route path="/" element={<RoomsPage/>}/>
         <Route path="/rooms/:id" element={<RoomDetailsPage/>}/>
         <Route path="/bookings" element={<BookingsPage/>}/>
         <Route path="*" element={<RoomsPage/>}/>
       </Routes>}
      <footer>Roomly · Սենյակների ամրագրման համակարգ</footer>
    </main>
  </div>;
}