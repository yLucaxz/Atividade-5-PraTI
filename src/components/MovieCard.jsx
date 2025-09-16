
import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";

export default function MovieCard({ movie }) {
  const [favorites, setFavorites] = useState([]);

  
  useEffect(() => {
    const favs = JSON.parse(localStorage.getItem("favorites") || "[]");
    setFavorites(favs);
  }, []);

  const isFav = favorites.some(f => f.id === movie.id);

  const toggleFavorite = () => {
    let updated = [];
    if (isFav) {
      updated = favorites.filter(f => f.id !== movie.id);
    } else {
      updated = [...favorites, movie];
    }
    setFavorites(updated);
    localStorage.setItem("favorites", JSON.stringify(updated));
  };

  return (
    <div className="movie-card">
      <img
        src={movie.poster_path ? `https://image.tmdb.org/t/p/w200${movie.poster_path}` : "https://via.placeholder.com/200x300"}
        alt={movie.title}
      />
      <h3>{movie.title} ({movie.release_date?.slice(0,4) || "N/A"})</h3>
      <div className="movie-actions">
        <Link to={`/movie/${movie.id}`}>
          <button>Detalhes</button>
        </Link>
        <button onClick={toggleFavorite}>
          {isFav ? "Remover dos favoritos" : "Adicionar aos favoritos"}
        </button>
      </div>
    </div>
  );
}
