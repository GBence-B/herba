import React, { useEffect, useState } from "react";

export default function HerbsList() {
  const [herbs, setHerbs] = useState([]);
  const [error, setError] = useState(null);

  useEffect(() => {
    // Ide írd a tényleges backend URL-t:
    const apiUrl = "http://localhost:3000/herbs";

    fetch(apiUrl)
      .then((res) => {
        if (!res.ok) {
          throw new Error("Hálózati hiba: " + res.status);
        }
        return res.json();
      })
      .then((data) => {
        setHerbs(data);
      })
      .catch((err) => {
        console.error("Hiba a lekérdezés során!", err);
        setError(err.toString());
      });
  }, []);

  return (
    <div>
      <h2>Növények listája</h2>
      {error && <p style={{ color: "red" }}>Hiba: {error}</p>}
      <table border="1">
        <thead>
          <tr>
            <th>ID</th>
            <th>Név</th>
          </tr>
        </thead>
        <tbody>
          {herbs.map((h) => (
            <tr key={h.id}>
              <td>{h.id}</td>
              <td>{h.name}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
