function AuthPage({
  view,
  loginForm,
  registerForm,
  registerStatus,
  isRegistering,
  onBackHome,
  onSwitchLogin,
  onSwitchRegister,
  onLoginChange,
  onRegisterChange,
  onLoginSubmit,
  onRegisterSubmit,
}) {
  return (
    <main className="auth-page">
      <section className="auth-card">
        <button type="button" className="back-link" onClick={onBackHome}>
          Back to Home
        </button>

        <header className="auth-header">
          <p className="auth-badge">Exam App</p>
          <h1>{view === 'login' ? 'Welcome back' : 'Create account'}</h1>
          <p className="auth-subtitle">
            {view === 'login'
              ? 'Log in to continue your exam journey.'
              : 'Register to start taking exams and track your progress.'}
          </p>
        </header>

        {view === 'login' ? (
          <form className="auth-form" onSubmit={onLoginSubmit}>
            <label htmlFor="login-email">Email</label>
            <input
              id="login-email"
              name="email"
              type="email"
              placeholder="you@example.com"
              value={loginForm.email}
              onChange={onLoginChange}
              required
            />

            <label htmlFor="login-password">Password</label>
            <input
              id="login-password"
              name="password"
              type="password"
              placeholder="Enter your password"
              value={loginForm.password}
              onChange={onLoginChange}
              required
            />

            <button type="submit">Log In</button>

            <p className="auth-switch">
              Don&apos;t have an account?{' '}
              <button type="button" className="text-button" onClick={onSwitchRegister}>
                Register
              </button>
            </p>
          </form>
        ) : (
          <form className="auth-form" onSubmit={onRegisterSubmit}>
            <label htmlFor="register-name">Full Name</label>
            <input
              id="register-name"
              name="fullName"
              type="text"
              placeholder="John Doe"
              value={registerForm.fullName}
              onChange={onRegisterChange}
              required
            />

            <label htmlFor="register-email">Email</label>
            <input
              id="register-email"
              name="email"
              type="email"
              placeholder="you@example.com"
              value={registerForm.email}
              onChange={onRegisterChange}
              required
            />

            <label htmlFor="register-password">Password</label>
            <input
              id="register-password"
              name="password"
              type="password"
              placeholder="Create password"
              value={registerForm.password}
              onChange={onRegisterChange}
              required
            />

            <label htmlFor="register-confirm-password">Confirm Password</label>
            <input
              id="register-confirm-password"
              name="confirmPassword"
              type="password"
              placeholder="Re-enter password"
              value={registerForm.confirmPassword}
              onChange={onRegisterChange}
              required
            />

            <button type="submit" disabled={isRegistering}>
              {isRegistering ? 'Creating Account...' : 'Create Account'}
            </button>
            {registerStatus.message ? (
              <p className={`form-message ${registerStatus.type}`}>{registerStatus.message}</p>
            ) : null}

            <p className="auth-switch">
              Already have an account?{' '}
              <button type="button" className="text-button" onClick={onSwitchLogin}>
                Log In
              </button>
            </p>
          </form>
        )}
      </section>
    </main>
  )
}

export default AuthPage
