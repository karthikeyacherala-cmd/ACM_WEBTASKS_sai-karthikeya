import { useState, useEffect } from 'react'
import './App.css'

function App() {
  const [gifts, setGifts] = useState(() => JSON.parse(localStorage.getItem('myGifts') || '[]'))
  const [name, setName] = useState('')
  const [idea, setIdea] = useState('')
  const [editId, setEditId] = useState(null)

  useEffect(() => { localStorage.setItem('myGifts', JSON.stringify(gifts)) }, [gifts])

  function handleSubmit(e) {
    e.preventDefault()
    if (!name || !idea) return alert('Enter both fields')
    if (editId) {
      setGifts(gifts.map(g => g.id === editId ? { ...g, name, idea } : g))
      setEditId(null)
    } else {
      setGifts([{ id: Date.now(), name, idea }, ...gifts])
    }
    setName(''); setIdea('')
  }

  function handleDelete(id) {
    if (confirm('Delete?')) setGifts(gifts.filter(g => g.id !== id))
  }

  function handleEdit(g) { setName(g.name); setIdea(g.idea); setEditId(g.id) }

  return (
    <div className="container">
      <h1>My Gift List</h1>
      <form onSubmit={handleSubmit}>
        <input value={name} onChange={e => setName(e.target.value)} placeholder="Person name" />
        <input value={idea} onChange={e => setIdea(e.target.value)} placeholder="Gift idea" />
        <button type="submit">{editId ? 'Update' : 'Add'}</button>
        {editId && <button type="button" onClick={() => { setName(''); setIdea(''); setEditId(null) }}>Cancel</button>}
      </form>
      <ul>
        {gifts.map(g => (
          <li key={g.id}>
            <span><b>{g.name}</b> - {g.idea}</span>
            <div>
              <button onClick={() => handleEdit(g)}>Edit</button>
              <button onClick={() => handleDelete(g.id)}>Delete</button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  )
}

export default App
