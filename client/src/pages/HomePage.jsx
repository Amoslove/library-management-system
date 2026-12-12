import { useState, useEffect } from "react";
import BookGrid from "../components/BookGrid";
import SearchBar from "../components/SearchBar";

function HomePage() {
  const [search, setSearch] = useState("");
  const [genreId, setGenreId] = useState("");
  const [genres, setGenres] = useState([]);

  useEffect(() => {
    fetch(`${import.meta.env.VITE_API_URL}/genres`)
      .then((response) => {
        if (!response.ok) throw new Error("Failed to load genres");
        return response.json();
      })
      .then((data) => setGenres(Array.isArray(data) ? data : data.data || []))
      .catch((error) => console.error(error));
  }, []);

  return (
    <div>
      <h1>Library Book Catalog</h1>

      <SearchBar onSearch={setSearch} />

      <select value={genreId} onChange={(e) => setGenreId(e.target.value)}>
        <option value="">All Genres</option>

        {genres.map((genre) => (
          <option key={genre.id} value={genre.id}>
            {genre.name}
          </option>
        ))}
      </select>

      <BookGrid genreId={genreId} search={search} />
    </div>
  );
}

export default HomePage;
