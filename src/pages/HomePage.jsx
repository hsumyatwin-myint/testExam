function HomePage({ onLogin, onRegister }) {
  return (
    <main className="home-page">
      <section className="home-card">
        <p className="home-badge">Exam App Platform</p>
        <h1>Practice smarter, score higher</h1>
        <p className="home-subtitle">
          Prepare for your exams with focused practice sets, timed quizzes, and clear progress
          tracking.
        </p>

        <div className="home-actions">
          <button type="button" className="primary-btn" onClick={onLogin}>
            Log In
          </button>
          <button type="button" className="secondary-btn" onClick={onRegister}>
            Register
          </button>
        </div>

        <div className="home-highlights">
          <article>
            <h2>Mock Tests</h2>
            <p>Run full-length exam simulations with instant score breakdowns.</p>
          </article>
          <article>
            <h2>Performance Stats</h2>
            <p>Track weak topics and monitor progress by subject and chapter.</p>
          </article>
          <article>
            <h2>Any Device</h2>
            <p>Continue learning on desktop, tablet, or mobile without losing progress.</p>
          </article>
        </div>
      </section>
    </main>
  )
}

export default HomePage
