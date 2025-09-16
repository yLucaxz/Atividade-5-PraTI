
import { useState } from "react";
import { Link } from "react-router-dom";

export default function MovieCard({ movie }) {
  const [favorites, setFavorites] = useState(JSON.parse(localStorage.getItem("favorites") || "[]"));

  const isFav = favorites.some(f => f.id === movie.id);

  const toggleFavorite = () => {
    let updated = [];
    if (isFav) updated = favorites.filter(f => f.id !== movie.id);
    else updated = [...favorites, movie];

    setFavorites(updated);
    localStorage.setItem("favorites", JSON.stringify(updated));
  };

  return (
    <div className="movie-card">
      <img src={`https://image.tmdb.org/t/p/w200${movie.poster_path}`} alt={movie.title} />
      <h3>{movie.title} ({movie.release_date?.slice(0,4)})</h3>
      <Link to={`/movie/${movie.id}`}>Detalhes</Link>
      <button onClick={toggleFavorite}>{isFav ? "Remover dos favoritos" : "Adicionar aos favoritos"}</button>
    </div>
  );
}
