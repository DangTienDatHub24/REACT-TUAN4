import { use, useEffect, useState } from 'react'


function App() {
  const [data, setData] = useState([]);
  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/users")
      .then((res) => res.json())
      .then((json) => {
        console.log(json)
        setData(json)
      })
  }, [])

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
