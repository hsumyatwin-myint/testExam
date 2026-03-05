import { useState } from "react";
import { createAppointment } from "../api/appointmentApi";

export default function BookAppointment() {
  const [form, setForm] = useState({
    petName: "",
    ownerName: "",
    doctor: "",
    date: "",
    time: "",
    reason: "",
  });

  const onChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const onSubmit = async () => {
    try {
      const result = await createAppointment(form);
      alert("Booked ✅");
      console.log(result);
    } catch (err) {
      alert(err.message);
    }
  };

  return (
    <div style={{ padding: 20 }}>
      <h2>Book Appointment</h2>

      <input name="petName" placeholder="Pet Name" onChange={onChange} />
      <input name="ownerName" placeholder="Owner Name" onChange={onChange} />
      <input name="doctor" placeholder="Doctor" onChange={onChange} />
      <input name="date" placeholder="YYYY-MM-DD" onChange={onChange} />
      <input name="time" placeholder="10:00" onChange={onChange} />
      <input name="reason" placeholder="Reason" onChange={onChange} />

      <button onClick={onSubmit} style={{ marginTop: 10 }}>
        Book Appointment
      </button>
    </div>
  );
}