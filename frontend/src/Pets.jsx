import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import api, { errorText } from './api'

const auth = () => ({
  headers: { Authorization: `Bearer ${localStorage.getItem('token') || sessionStorage.getItem('token')}` },
})

export default function Pets() {
  const [pets, setPets] = useState([])
  const [error, setError] = useState('')
  const navigate = useNavigate()

  function fail(err) {
    if (err.response?.status === 401) return navigate('/login')
    setError(errorText(err))
  }

  function load() {
    api.get('/pets/', auth()).then((res) => setPets(res.data)).catch(fail)
  }

  useEffect(load, [])

  async function add(e) {
    e.preventDefault()
    const form = e.target
    try {
      await api.post('/pets/', Object.fromEntries(new FormData(form)), auth())
      form.reset()
      setError('')
      load()
    } catch (err) {
      fail(err)
    }
  }

  async function remove(id) {
    if (!window.confirm('Delete this pet?')) return
    try {
      await api.delete(`/pets/${id}/`, auth())
      load()
    } catch (err) {
      fail(err)
    }
  }

  function logout() {
    localStorage.removeItem('token')
    sessionStorage.removeItem('token')
    navigate('/login')
  }

  return (
    <main>
      <h1>My pets</h1>
      <form className="card" onSubmit={add}>
        <label>Name<input name="name" required /></label>
        <label>Species
          <select name="species">
            <option value="DOG">Dog</option>
            <option value="CAT">Cat</option>
            <option value="BIRD">Bird</option>
            <option value="RABBIT">Rabbit</option>
            <option value="OTHER">Other</option>
          </select>
        </label>
        <label>Breed<input name="breed" /></label>
        <button className="primary">Add pet</button>
      </form>
      {error && <p className="error">{error}</p>}
      {pets.map((pet) => (
        <p className="card" key={pet.id}>
          <b>{pet.name}</b> {pet.species} {pet.breed}
          <button onClick={() => remove(pet.id)}>Delete</button>
        </p>
      ))}
      <button onClick={logout}>Log out</button>
    </main>
  )
}