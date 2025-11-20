import { useState } from "react";
import Films from "./Films";
import "./App.css";

function App() {
  const [search, setSearch] = useState("");

  const filteredFilms = Films.filter(
    (Films) =>
      Films.name.toLowerCase().includes(search.toLowerCase()) ||
      Films.gender.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="container">
      <h1>NightCine</h1>

      <input
        type="text"
        placeholder="Pesquisar filme..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <table>
        <thead>
          <tr>
            <th></th>
            <th>Nome</th>
            <th>Gênero</th>
          </tr>
        </thead>

        <tbody>
          {filteredFilms.map((film) => (
            <tr key={film.id}>
              <td>
                <img src={film.image} alt={film.name} />
              </td>
              <td>{film.name}</td>
              <td>{film.gender}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default App;
