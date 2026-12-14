import { useState, useEffect } from 'react'
import './App.css'

function App() {
// State - like variables that trigger re-render
const [gifts, setGifts] = useState([])
const [name, setName] = useState('')
const [idea, setIdea] = useState('')
const [editId, setEditId] = useState(null)

// Run once on load - like window.onload
useEffect(() => {
const saved = localStorage.getItem('myGifts')
if (saved) setGifts(JSON.parse(saved))
}, [])

// Run whenever gifts changes - like auto-save
useEffect(() => {
localStorage.setItem('myGifts', JSON.stringify(gifts))
}, [gifts])

// Event handlers - like onclick functions
function handleSubmit(e) {
e.preventDefault() // Stop page reload
if (!name || !idea) return alert('Enter both fields')

if (editId) {
// Update existing
const updated = gifts.map(g => g.id === editId ? { ...g, name, idea } : g)
setGifts(updated)
setEditId(null)
} else {
// Add new
setGifts([{ id: Date.now(), name, idea }, ...gifts])
}
setName('')
setIdea('')
}

function handleDelete(id) {
if (confirm('Delete this gift?')) {
setGifts(gifts.filter(g => g.id !== id))
}
}

function handleEdit(gift) {
setName(gift.name)
setIdea(gift.idea)
setEditId(gift.id)
}

// Render - like HTML template
return (
<div className="container">
  <h1>My Gift List</h1>

  {/* Form - controlled inputs */}
  <form onSubmit={handleSubmit}>
    <input type="text" value={name} onChange={e=> setName(e.target.value)}
    placeholder="Person name"
    />
    <input type="text" value={idea} onChange={e=> setIdea(e.target.value)}
    placeholder="Gift idea"
    />
    <button type="submit">{editId ? 'Update' : 'Add'}</button>
    {editId && <button type="button" onClick={()=> { setName(''); setIdea(''); setEditId(null) }}>Cancel</button>}
  </form>

  {/* List - map over array */}
  <ul>
    {gifts.map(gift => (
    <li key={gift.id}>
      <span><b>{gift.name}</b> - {gift.idea}</span>
      <div>
        <button onClick={()=> handleEdit(gift)}>Edit</button>
        <button onClick={()=> handleDelete(gift.id)}>Delete</button>
      </div>
    </li>
    ))}
  </ul>
</div>
)
}

export default App