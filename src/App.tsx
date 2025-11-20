import { useState } from "react";
import Films from "./Films";
import "./App.css";

function App() {
  const [search, setSearch] = useState("");
  const [checkedFilms, setCheckedFilms] = useState<{ [key: number]: boolean }>(
    {}
  );

  interface Film {
    id: number;
    name: string;
    gender: string;
    image: string;
  }

  const filteredFilms = Films.filter(
    (film: Film) =>
      film.name.toLowerCase().includes(search.toLowerCase()) ||
      film.gender.toLowerCase().includes(search.toLowerCase())
  );

  function handleCheck(film: Film) {
    setCheckedFilms((prev) => ({
      ...prev,
      [film.id]: !prev[film.id],
    }));

    alert(`Você selecionou: ${film.name}`);
  }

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
            <th>Selecionar</th>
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

              <td>
                <input
                  type="checkbox"
                  checked={!!checkedFilms[film.id]}
                  onChange={() => handleCheck(film)}
                />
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
