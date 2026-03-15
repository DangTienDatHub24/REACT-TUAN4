import { useEffect, useState } from 'react'


function App() {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  useEffect(() => {
    setTimeout(() => {
      fetch("https://jsonplaceholder.typicode.com/usersdsadsa")
        .then((res) => {
          if (!res.ok) {
            setError(new Error("Data not found"));
          }
          return res.json()
        })

        .then((json) => {

          setData(json)

          setLoading(false);
        })
        .catch((error) => {
          setError(error);
          setLoading(false);

        })
    }, 4000);
  }, [])

  if (loading) return <p>Loading....</p>
  if (error) return <p>Error: {error.message}</p>;
  return (
    <>
      <div className='data'>
        {data.map(user => (
          <div key={user.id} className='data-user'>
            <p>Name: {user.name}</p>
            <p>Email: {user.email}</p>
          </div>
        ))}
      </div>
    </>
  )
}

export default App
