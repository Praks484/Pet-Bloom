import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import api, { errorText } from './api'

export default function Login() {
  const [error, setError] = useState('')
  const navigate = useNavigate()

  async function submit(e) {
    e.preventDefault()
    setError('')
    const form = new FormData(e.target)
    try {
      const res = await api.post('/login/', { email: form.get('email'), password: form.get('password') })
      localStorage.removeItem('token')
      sessionStorage.removeItem('token')
      const store = form.has('remember') ? localStorage : sessionStorage
      store.setItem('token', res.data.tokens.access_token)
      navigate('/dashboard')
    } catch (err) {
      setError(errorText(err))
    }
  }

  return (
    <main className="signin">
      <section>
        <small>WELCOME BACK</small>
        <h1>Every visit, vaccine and training session in one calm dashboard.</h1>
        <p>Sign in to manage your pets, bookings and records — or to run your clinic, salon or boarding home.</p>
        <div className="two">
          <div className="card"><b>♡ Pet owners</b><small>Track vaccinations, book providers and follow training progress.</small></div>
          <div className="card"><b>⌂ Providers</b><small>Manage requests, availability, capacity and pet health records.</small></div>
        </div>
        <div className="card demo">
          <small>DEMO SHORTCUTS</small>
          <div><button disabled>Owner demo</button> <button disabled>Provider demo</button> <button disabled>Admin demo</button></div>
        </div>
      </section>
      <form className="card" onSubmit={submit}>
        <span className="logo">✿</span>
        <h2>Sign in to Pet Bloom</h2>
        <small>Use your registered email address.</small>
        <label>Email address *<input name="email" type="email" required /></label>
        <label>Password *<input name="password" type="password" required /></label>
        <div className="row">
          <label className="check"><input type="checkbox" name="remember" defaultChecked /> Remember me</label>
          <small>Forgot password?</small>
        </div>
        {error && <p className="error">{error}</p>}
        <button className="primary">Sign in</button>
        <small>New to Pet Bloom? <Link to="/register">Create an account</Link></small>
      </form>
    </main>
  )
}