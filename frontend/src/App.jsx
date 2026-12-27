import { BrowserRouter, Link, Navigate, Route, Routes } from 'react-router-dom'
import Register from './Register'
import Login from './Login'
import './App.css'

export default function App() {
  return (
    <BrowserRouter>
      <header>
        <strong><span className="logo">✿</span><span>Pet Bloom<small>CARE, IN NEPAL</small></span></strong>
        <div>Home &nbsp;&nbsp; Services</div>
        <div><Link to="/login">Login</Link> <Link to="/register" className="pill">Register</Link></div>
      </header>
      <Routes>
        <Route path="/register" element={<Register />} />
        <Route path="/login" element={<Login />} />
        <Route path="/dashboard" element={<p className="card single">You are signed in. Pet management comes next.</p>} />
        <Route path="*" element={<Navigate to="/register" />} />
      </Routes>
      <footer>
        <div><h3>Pet Bloom</h3><p>One place to find trusted vet care, grooming, training, boarding and daycare for pets across Nepal.</p></div>
        <div><h4>SERVICES</h4><p>Veterinary<br />Grooming<br />Pet Training<br />Boarding / Hostel<br />Daycare</p></div>
        <div><h4>PLATFORM</h4><p>Find a provider<br />Become a provider<br />Pet owner dashboard<br />Admin console</p></div>
        <div><h4>CONTACT</h4><p>Jhamsikhel, Lalitpur, Nepal<br />+977 01 555 0182<br />hello@petbloom.com.np<br />Sun – Sat, 8 AM – 8 PM</p></div>
        <p className="copy">© 2026 Pet Bloom. All rights reserved. · Privacy policy · Terms of service · Provider guidelines</p>
      </footer>
    </BrowserRouter>
  )
}