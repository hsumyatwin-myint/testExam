function PetPage({ email, onBookAppointment, onHome, onLogout }) {
  return (
    <main className="pet-page">
      <section className="pet-card">
        <p className="home-badge">Pet Page</p>
        <h1>Welcome to your pet dashboard</h1>
        <p className="home-subtitle">
          You are logged in as <strong>{email}</strong>.
        </p>

        <div className="pet-grid">
          <article>
            <h2>My Pets</h2>
            <p>View your pets and keep their profiles up to date.</p>
          </article>
          <article>
            <h2>Health Records</h2>
            <p>Track vaccination dates and upcoming vet reminders.</p>
          </article>
          <article>
            <h2>Food Schedule</h2>
            <p>Manage feeding times and nutrition plans for each pet.</p>
          </article>
        </div>

        <div className="home-actions">
          <button type="button" className="primary-btn" onClick={onBookAppointment}>
            Book Appointment
          </button>
          <button type="button" className="primary-btn" onClick={onHome}>
            Go Home
          </button>
          <button type="button" className="secondary-btn" onClick={onLogout}>
            Log Out
          </button>
        </div>
      </section>
    </main>
  )
}

export default PetPage
