import { useState } from 'react'
import './App.css'
import { registerUser } from './api/userApi'
import AppointmentPage from './pages/AppointmentPage'
import AuthPage from './pages/AuthPage'
import HomePage from './pages/HomePage'
import PetPage from './pages/PetPage'

const loginInitialState = {
  email: '',
  password: '',
}

const registerInitialState = {
  fullName: '',
  email: '',
  password: '',
  confirmPassword: '',
}

const appointmentInitialState = {
  petName: '',
  doctorName: '',
  date: '',
  time: '',
  notes: '',
}

function App() {
  const [view, setView] = useState('home')
  const [loginForm, setLoginForm] = useState(loginInitialState)
  const [registerForm, setRegisterForm] = useState(registerInitialState)
  const [appointmentForm, setAppointmentForm] = useState(appointmentInitialState)
  const [registerStatus, setRegisterStatus] = useState({ type: '', message: '' })
  const [isRegistering, setIsRegistering] = useState(false)
  const [appointmentStatus, setAppointmentStatus] = useState('')

  const handleLoginChange = (event) => {
    const { name, value } = event.target
    setLoginForm((prev) => ({ ...prev, [name]: value }))
  }

  const handleRegisterChange = (event) => {
    const { name, value } = event.target
    setRegisterForm((prev) => ({ ...prev, [name]: value }))
    if (registerStatus.message) {
      setRegisterStatus({ type: '', message: '' })
    }
  }

  const handleAppointmentChange = (event) => {
    const { name, value } = event.target
    setAppointmentForm((prev) => ({ ...prev, [name]: value }))
    if (appointmentStatus) {
      setAppointmentStatus('')
    }
  }

  const handleLoginSubmit = (event) => {
    event.preventDefault()
    setView('pet')
  }

  const handleRegisterSubmit = async (event) => {
    event.preventDefault()

    if (registerForm.password !== registerForm.confirmPassword) {
      setRegisterStatus({ type: 'error', message: 'Password and confirm password must match.' })
      return
    }

    setIsRegistering(true)
    try {
      await registerUser({
        fullName: registerForm.fullName.trim(),
        email: registerForm.email.trim(),
        password: registerForm.password,
      })

      setRegisterStatus({
        type: 'success',
        message: 'Registration successful. Please log in.',
      })
      setRegisterForm(registerInitialState)
      setView('login')
    } catch (error) {
      setRegisterStatus({
        type: 'error',
        message: error.message || 'Registration failed. Please try again.',
      })
    } finally {
      setIsRegistering(false)
    }
  }

  const handleAppointmentSubmit = (event) => {
    event.preventDefault()
    setAppointmentStatus(
      `Appointment booked for ${appointmentForm.petName} on ${appointmentForm.date} at ${appointmentForm.time}.`,
    )
    setAppointmentForm(appointmentInitialState)
  }

  if (view === 'home') {
    return <HomePage onLogin={() => setView('login')} onRegister={() => setView('register')} />
  }

  if (view === 'pet') {
    return (
      <PetPage
        email={loginForm.email}
        onBookAppointment={() => setView('appointment')}
        onHome={() => setView('home')}
        onLogout={() => setView('login')}
      />
    )
  }

  if (view === 'appointment') {
    return (
      <AppointmentPage
        appointmentForm={appointmentForm}
        appointmentStatus={appointmentStatus}
        onChange={handleAppointmentChange}
        onSubmit={handleAppointmentSubmit}
        onBackToPet={() => setView('pet')}
        onHome={() => setView('home')}
      />
    )
  }

  return (
    <AuthPage
      view={view}
      loginForm={loginForm}
      registerForm={registerForm}
      registerStatus={registerStatus}
      isRegistering={isRegistering}
      onBackHome={() => setView('home')}
      onSwitchLogin={() => setView('login')}
      onSwitchRegister={() => setView('register')}
      onLoginChange={handleLoginChange}
      onRegisterChange={handleRegisterChange}
      onLoginSubmit={handleLoginSubmit}
      onRegisterSubmit={handleRegisterSubmit}
    />
  )
}

export default App
