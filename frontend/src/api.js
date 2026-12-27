import axios from 'axios'

const api = axios.create({ baseURL: 'http://127.0.0.1:8000' })

export function errorText(err) {
  if (!err.response) return 'Cannot reach the server. Is Django running?'
  const data = err.response.data
  return typeof data === 'object' ? Object.values(data).flat().join(' ') : 'Something went wrong.'
}

export default api