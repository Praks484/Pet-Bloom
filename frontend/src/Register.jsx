import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import api, { errorText } from './api'

const roles = [
  ['PET_OWNER', 'Pet Owner', 'Book services and manage pet records'],
  ['SERVICE_PROVIDER', 'Service Provider', 'Offer services and manage bookings'],
]

export default function Register() {
  const [role, setRole] = useState('PET_OWNER')
  const [error, setError] = useState('')
  const navigate = useNavigate()

  async function submit(e) {
    e.preventDefault()
    setError('')
    const { confirm, ...data } = Object.fromEntries(new FormData(e.target))
    if (data.password !== confirm) return setError('Passwords do not match.')
    try {
      await api.post('/register/', { ...data, role })
      navigate('/login')
    } catch (err) {
      setError(errorText(err))
    }
  }

  return (
    <main>
      <h1>Create your account</h1>
      <p>Pet owners can book care in minutes. Providers can apply to list their clinic, salon,<br />training school or boarding home after a short licence check.</p>
      <div className="columns">
        <form className="card" onSubmit={submit}>
          <span>I am registering as</span>
          <div className="two">
            {roles.map(([value, title, text]) => (
              <button type="button" key={value} className={role === value ? 'role on' : 'role'} onClick={() => setRole(value)}>
                <b>{title}</b><small>{text}</small>
              </button>
            ))}
          </div>
          <div className="two">
            <label>Full name *<input name="full_name" placeholder="Anjali Rai" required /></label>
            <label>Phone number *<input name="phone_number" placeholder="+977 98XXXXXXXX" required /></label>
          </div>
          <label>Email address *<input name="email" type="email" placeholder="you@example.com" required /></label>
          <div className="two">
            <label>Password *<input name="password" type="password" placeholder="Create a password" minLength={8} required /></label>
            <label>Confirm password *<input name="confirm" type="password" placeholder="Repeat your password" required /></label>
          </div>
          <small>At least 8 characters</small>
          <label className="check"><input type="checkbox" required /> I agree to the Pet Bloom terms of service and privacy policy.</label>
          {error && <p className="error">{error}</p>}
          <button className="primary">Create {role === 'PET_OWNER' ? 'owner' : 'provider'} account</button>
          <small>Already have an account? <Link to="/login">Sign in</Link></small>
        </form>
        <aside>
          <div className="card tint">
            <small>WHY PET BLOOM</small>
            <span>✓ Licence-checked providers only</span>
            <span>✓ Transparent NPR pricing, no booking fee</span>
            <span>✓ Vaccination and medical records kept together</span>
            <span>✓ Free cancellation up to 24 hours before</span>
          </div>
          <div className="card">
            <b>Provider checklist</b>
            <small>Have these ready before you apply.</small>
            <small>✓ Business registration or veterinary licence</small>
            <small>✓ Service list with NPR prices</small>
            <small>✓ Weekly availability and capacity</small>
            <small>✓ A photo of your space or team</small>
          </div>
        </aside>
      </div>
    </main>
  )
}