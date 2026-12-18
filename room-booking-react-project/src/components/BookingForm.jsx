import { useState } from "react";

export default function BookingForm({ rooms, initial, onSave, onCancel }) {
  const [form, setForm] = useState(initial || { roomId: rooms[0]?.id || "", date: "", startTime: "10:00", endTime: "11:00", booker: "" });
  const [error, setError] = useState("");
  function change(e) { setForm((old) => ({ ...old, [e.target.name]: e.target.value })); }
  async function submit(e) {
    e.preventDefault(); setError("");
    if (!form.roomId || !form.date || !form.booker.trim() || !form.startTime || !form.endTime) return setError("Լրացրեք բոլոր պարտադիր դաշտերը։");
    if (form.startTime >= form.endTime) return setError("Ավարտի ժամը պետք է ուշ լինի սկզբի ժամից։");
    try {
      await onSave({ ...form, roomId: Number(form.roomId), status: "active" });
    } catch (err) {
      setError(err.message || "Ամրագրումը չհաջողվեց։");
    }
  }
  return <form className="form-grid" onSubmit={submit}>
    <label>Սենյակ<select name="roomId" value={form.roomId} onChange={change}>{rooms.map(r => <option key={r.id} value={r.id}>{r.name} · {r.capacity} տեղ</option>)}</select></label>
    <label>Ամսաթիվ<input type="date" name="date" value={form.date} onChange={change}/></label>
    <label>Սկիզբ<input type="time" name="startTime" value={form.startTime} onChange={change}/></label>
    <label>Ավարտ<input type="time" name="endTime" value={form.endTime} onChange={change}/></label>
    <label className="full">Ամրագրողի անուն<input name="booker" value={form.booker} onChange={change} placeholder="Անուն Ազգանուն"/></label>
    {error && <p className="field-error full">{error}</p>}
    <div className="form-actions full"><button type="button" className="btn ghost" onClick={onCancel}>Չեղարկել</button><button className="btn primary">Ամրագրել</button></div>
  </form>;
}