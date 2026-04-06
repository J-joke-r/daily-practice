function UserCard({name='Guest',email='guest@gmail.com',city='Bangaore'}){
    return(
        <div className="user-card">
            <h2>{name}</h2>
            <h2>{email}</h2>
            <h2>{city}</h2>
        </div>

    );
}



function Badge({ label, color }) {
    return (
      <span style={{ backgroundColor: color, color: 'white', padding: '4px 10px', borderRadius: '12px' }}>
        {label}
      </span>
    );
  }


  function Badge({ label, color }) {
    return (
      <span style={{ backgroundColor: color, color: 'white', padding: '4px 10px', borderRadius: '12px' }}>
        {label}
      </span>
    );
  }
  
  // UserCard receives name, email, city, role
  // renders the card AND a Badge inside it using the role prop
  function UserCard({ name, email, city, role }) {
    // what color should each role get?
    const roleColors = {
      Admin:  'red',   // pick a color
      Editor: 'blue',
      Viewer: 'white',
    };
  
    return (
      <div className="user-card">
        <h2>{name}</h2>
        <p>{city}</p>
        <p>{email}</p>
        <Badge label={role} color={roleColors[role]} />
      </div>
    );
  }
  
  // App renders 3 UserCards with different data
  function App() {
    return (
      <div>
        <UserCard name="Manish" email="manish@gmail.com" city="Bengaluru" role="Viewer" />
        <UserCard name="ram"   email="ram@gmail.com"             city="Mysore"      role="Admin" />
        <UserCard name="tom"   email="tom@gmail.com"             city="Bangalore"      role="Editor" />
      </div>
    );
  }

  import { useState } from 'react';

  function TodoApp() {
    const [todos, setTodos] = useState([]);
    const [input, setInput] = useState('');
  
    const addTodo = () => {
      // hint: don't add empty todos
      // hint: each todo needs an id — use Date.now() as a quick unique id
      // hint: setTodos([...todos, newTodo])
      if(!input.trim()) return;

      const newTodo={
        id: Date.now(),
        text:input
      };
      setTodos([...todos,newTodo]);
      setInput('');
    };
  
    const deleteTodo = (id) => {
      // hint: filter out the todo whose id matches
      // hint: setTodos(todos.filter(...))
      setTodos(todos.filter(todo=>todo.id!=id));
    };
  
    const clearAll = () => {
      // hint: one line
      setTodos([]);
    };
  
    return (
      <div>
        <h1>Todos ({todos.length})</h1>   {/* show count */}
  
        <input
          value={input}
          onChange={(e)=>setInput(e.target.value)}          {/* update input state on every keystroke */}
          placeholder="Add a todo"
        />
        <button onClick={addTodo}>Add</button>
        <button onClick={clearAll}>Clear All</button>
  
        <ul>
          {todos.map(todo => (
            <li key={todo.id}>
              {todo.text}
              <button onClick={()=>deleteTodo(todo.id)}>Delete</button>  {/* call deleteTodo with this todo's id */}
            </li>
          ))}
        </ul>
      </div>
    );
  }

import { useState,useEffect } from 'react';
function UserList(){
  const [users, setUsers]     = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError]     = useState(null);
  const [search, setSearch]   = useState('');

  useEffect(() => {
    // fetch here

    fetch('https://jsonplaceholder.typicode.com/users')
    .then(res=>{
        if(!res.ok)throw new Error('Failed to fetch')
          return res.json();
      });
    .then(data=>{setUsers(data), setLoading(false); })
    .catch(err=>{setError(err.message),setLoading(false)})
  }, []);

  const filteredUsers=users.filter(user=>user.name.toLowerCase().includes(search.toLowerCase()))


  if(loading) return <p>Loading...</p>
  if(error) return<p>Error:{error}</p>
  return(
      <input value={search} onChange={e =>setSearch{e.target.value}} placeholder="Search Users..."/>
      <ul>
          {filtered.map(user => (
          <li key={user.id}>
            <strong>{user.name}</strong>
            <p>{user.email}</p>
            <p>{user.address.city}</p>
          </li>
        ))}
      </ul>
  )

}
