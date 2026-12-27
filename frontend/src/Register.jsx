import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import api, { errorText } from './api'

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
    <form className="card" onSubmit={submit}>
      <h1>Create your account</h1>
      <div className="roles">
        {[['PET_OWNER', 'Pet Owner'], ['SERVICE_PROVIDER', 'Service Provider']].map(([value, label]) => (
          <button type="button" key={value} className={role === value ? 'role on' : 'role'} onClick={() => setRole(value)}>
            {label}
          </button>
        ))}
      </div>
      <label>Full name<input name="full_name" required /></label>
      <label>Phone number<input name="phone_number" required /></label>
      <label>Email address<input name="email" type="email" required /></label>
      <label>Password<input name="password" type="password" minLength={8} required /></label>
      <label>Confirm password<input name="confirm" type="password" required /></label>
      <label className="check"><input type="checkbox" required /> I agree to the terms of service and privacy policy</label>
      {error && <p className="error">{error}</p>}
      <button className="primary">Create account</button>
      <p>Already have an account? <Link to="/login">Sign in</Link></p>
    </form>
  )
}