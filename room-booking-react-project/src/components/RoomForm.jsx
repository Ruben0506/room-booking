import { useEffect, useState } from "react";

const empty = { name: "", capacity: "", location: "", description: "", equipment: "" };

export default function RoomForm({ initial, onSave, onCancel }) {
  const [form, setForm] = useState(initial || empty);
  const [errors, setErrors] = useState({});
  useEffect(() => setForm(initial || empty), [initial]);
  function change(e) { setForm((old) => ({ ...old, [e.target.name]: e.target.value })); }
  async function submit(e) {
    e.preventDefault();
    const next = {};
    if (!form.name.trim()) next.name = "Մուտքագրեք սենյակի անունը։";
    if (!form.capacity || Number(form.capacity) < 1 || !Number.isInteger(Number(form.capacity))) next.capacity = "Տարողությունը պետք է լինի դրական ամբողջ թիվ։";
    if (!form.location.trim()) next.location = "Մուտքագրեք տեղադրությունը։";
    setErrors(next);
    if (Object.keys(next).length) return;
    await onSave({ ...form, capacity: Number(form.capacity) });
  }
  return <form className="form-grid" onSubmit={submit}>
    <label>Սենյակի անուն<input name="name" value={form.name} onChange={change} placeholder="Օր.՝ Արարատ" />{errors.name && <small className="field-error">{errors.name}</small>}</label>
    <label>Տարողություն<input name="capacity" type="number" min="1" value={form.capacity} onChange={change} placeholder="Մարդկանց քանակ" />{errors.capacity && <small className="field-error">{errors.capacity}</small>}</label>
    <label>Տեղադրություն<input name="location" value={form.location} onChange={change} placeholder="Օր.՝ 2-րդ հարկ" />{errors.location && <small className="field-error">{errors.location}</small>}</label>
    <label>Սարքավորումներ<input name="equipment" value={form.equipment} onChange={change} placeholder="Wi-Fi, պրոյեկտոր…" /></label>
    <label className="full">Նկարագրություն<textarea name="description" rows="3" value={form.description} onChange={change} placeholder="Կարճ նկարագրություն"/></label>
    <div className="form-actions full"><button type="button" className="btn ghost" onClick={onCancel}>Չեղարկել</button><button className="btn primary" type="submit">Պահպանել</button></div>
  </form>;
}