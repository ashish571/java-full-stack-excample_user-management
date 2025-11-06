import React, { useEffect, useState } from 'react'


function App(){
const [users, setUsers] = useState([])
const [name, setName] = useState('')
const [email, setEmail] = useState('')


useEffect(()=>{ fetchUsers() }, [])


function fetchUsers(){
fetch('/api/users').then(r=>r.json()).then(setUsers)
}


function addUser(e){
e.preventDefault()
fetch('/api/users', {method:'POST', headers:{'Content-Type':'application/json'}, body:JSON.stringify({name,email})})
.then(()=>{ setName(''); setEmail(''); fetchUsers() })
}


function deleteUser(id){
fetch(`/api/users/${id}`, {method:'DELETE'}).then(()=>fetchUsers())
}


return (
<div style={{maxWidth:800, margin:'2rem auto', fontFamily:'Arial'}}>
<h1>Users</h1>
<form onSubmit={addUser} style={{marginBottom:20}}>
<input required placeholder="Name" value={name} onChange={e=>setName(e.target.value)} />
<input required placeholder="Email" value={email} onChange={e=>setEmail(e.target.value)} />
<button type="submit">Add</button>
</form>


<table border="1" cellPadding="8" style={{width:'100%', borderCollapse:'collapse'}}>
<thead><tr><th>ID</th><th>Name</th><th>Email</th><th>Action</th></tr></thead>
<tbody>
{users.map(u=> (
<tr key={u.id}>
<td>{u.id}</td>
<td>{u.name}</td>
<td>{u.email}</td>
<td><button onClick={()=>deleteUser(u.id)}>Delete</button></td>
</tr>
))}
</tbody>
</table>
</div>
)
}


export default App