function AppointmentPage({
  appointmentForm,
  appointmentStatus,
  onChange,
  onSubmit,
  onBackToPet,
  onHome,
}) {
  return (
    <main className="appointment-page">
      <section className="appointment-card">
        <p className="home-badge">Appointment</p>
        <h1>Book a pet appointment</h1>
        <p className="home-subtitle">Schedule vet visits and keep your pet care organized.</p>

        <form className="appointment-form" onSubmit={onSubmit}>
          <label htmlFor="petName">Pet Name</label>
          <input
            id="petName"
            name="petName"
            type="text"
            value={appointmentForm.petName}
            onChange={onChange}
            placeholder="e.g. Milo"
            required
          />

          <label htmlFor="doctorName">Doctor Name</label>
          <input
            id="doctorName"
            name="doctorName"
            type="text"
            value={appointmentForm.doctorName}
            onChange={onChange}
            placeholder="e.g. Dr. Smith"
            required
          />

          <label htmlFor="date">Date</label>
          <input
            id="date"
            name="date"
            type="date"
            value={appointmentForm.date}
            onChange={onChange}
            required
          />

          <label htmlFor="time">Time</label>
          <input
            id="time"
            name="time"
            type="time"
            value={appointmentForm.time}
            onChange={onChange}
            required
          />

          <label htmlFor="notes">Notes</label>
          <textarea
            id="notes"
            name="notes"
            rows="3"
            value={appointmentForm.notes}
            onChange={onChange}
            placeholder="Symptoms or special instructions"
          />

          <button type="submit">Confirm Appointment</button>
          {appointmentStatus ? <p className="form-message success">{appointmentStatus}</p> : null}
        </form>

        <div className="home-actions">
          <button type="button" className="secondary-btn" onClick={onBackToPet}>
            Back to Pet Page
          </button>
          <button type="button" className="primary-btn" onClick={onHome}>
            Go Home
          </button>
        </div>
      </section>
    </main>
  )
}

export default AppointmentPage
