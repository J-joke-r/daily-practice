// basic component
function Card({ title, description }) {
    return (
      <div className="card">       {/* class → className in JSX */}
        <h2>{title}</h2>           {/* {} renders JS expressions */}
        <p>{description}</p>
      </div>
    );
  }
// using it
<Card title="Learning React" description="Day 4 of sprint" />

  
// parent passes data down
function App() {
    return <UserCard name="Manish" role="Developer" isActive={true} />;
  }
  
  // child receives via props object — destructure it
  function UserCard({ name, role, isActive }) {
    return (
      <div>
        <h2>{name}</h2>
        <p>{role}</p>
        <span>{isActive ? 'Active' : 'Inactive'}</span>
      </div>
    );
  }
  
  // default props
  function UserCard({ name = 'Guest', role = 'Viewer' }) { ... }

// Badge receives label and color props
// renders a small pill like this:
// ┌─────────┐
// │  Admin  │   ← colored background, white text
// └─────────┘

function Badge({ label, color }) {
    return (
      <span style={{ backgroundColor: ____, color: 'white', padding: '4px 10px', borderRadius: '12px' }}>
        {____}
      </span>
    );
  }
//usestate
  import { useState } from 'react';

  function Counter() {
    const [count, setCount] = useState(0);  // [value, setter]
  
    return (
      <div>
        <p>Count: {count}</p>
        <button onClick={() => setCount(count + 1)}>Increment</button>
        <button onClick={() => setCount(0)}>Reset</button>
      </div>
    );
  }
//useEffect
  import { useState, useEffect } from 'react';

  function UserList() {
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(true);
  
    useEffect(() => {
      // runs after first render
      fetch('https://jsonplaceholder.typicode.com/users')
        .then(res => res.json())
        .then(data => {
          setUsers(data);
          setLoading(false);
        });
    }, []);  // [] = run once on mount only
  
    if (loading) return <p>Loading...</p>;
  
    return (
      <ul>
        {users.map(user => (
          <li key={user.id}>{user.name}</li>   // key is required on lists
        ))}
      </ul>
    );
  }

// API - the standard pattern you'll use at every job
function useFetch(url) {
    const [data, setData]       = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError]     = useState(null);
  
    useEffect(() => {
      fetch(url)
        .then(res => {
          if (!res.ok) throw new Error('Request failed');
          return res.json();
        })
        .then(data => setData(data))
        .catch(err => setError(err.message))
        .finally(() => setLoading(false));
    }, [url]);
  
    return { data, loading, error };
  }
  
  // using it
  function App() {
    const { data, loading, error } = useFetch('https://api.example.com/users');
  
    if (loading) return <p>Loading...</p>;
    if (error)   return <p>Error: {error}</p>;
    return <ul>{data.map(u => <li key={u.id}>{u.name}</li>)}</ul>;
  }