import { useState } from 'react';

function App() {
  const [userId, setUserId] = useState("");
  const [data, setData] = useState(null);
  const [error, setError] = useState(null);

  const submitForm = (e) => {
    e.preventDefault();

    const id = Number(userId);
    if (isNaN(id) || id < 1 || id > 10) {
      setError("User not found");
      setData(null);
      return;
    }

    setError(null);

    fetch(`https://jsonplaceholder.typicode.com/users/${id}`)
      .then((res) => {
        if (!res.ok) throw new Error("User not found");
        return res.json();
      })
      .then((json) => {
        setData(json);
      })
      .catch((err) => {
        setError(err.message);
        setData(null);
      });
  };

  return (
    <div className="container">
      <form onSubmit={submitForm}>
        <label>User Id: </label>
        <input
          type="text"
          value={userId}
          onChange={(e) => setUserId(e.target.value)}
        />
        <button type="submit">Fetch</button>
      </form>

      {error && <p style={{ color: "red" }}>{error}</p>}
      {data && (
        <div className="data-user">
          <p>Name: {data.name}</p>
          <p>Phone: {data.phone}</p>
          <p>Website: {data.website}</p>
        </div>
      )}
    </div>
  );
}

export default App;