

import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { getMovieDetails } from "../services/api";
import Loading from "../components/Loading";

export default function MovieDetails() {
  const { id } = useParams();
  const [movie, setMovie] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [favorites, setFavorites] = useState([]);

  useEffect(() => {
    
    const favs = JSON.parse(localStorage.getItem("favorites") || "[]");
    setFavorites(favs);
  }, []);

  useEffect(() => {
    getMovieDetails(id)
      .then((data) => setMovie(data))
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, [id]);

  const isFav = movie && favorites.some((f) => f.id === movie.id);

  const toggleFavorite = () => {
    if (!movie) return;
    let updated = [];
    if (isFav) {
      updated = favorites.filter((f) => f.id !== movie.id);
    } else {
      updated = [...favorites, movie];
    }
    setFavorites(updated);
    localStorage.setItem("favorites", JSON.stringify(updated));
  };

  if (loading) return <Loading />;
  if (error) return <p>{error}</p>;
  if (!movie) return null;

  return (
    <div className="movie-details">
      <h1>{movie.title} ({movie.release_date?.slice(0,4)})</h1>
      <img
        src={movie.poster_path ? `https://image.tmdb.org/t/p/w300${movie.poster_path}` : "https://via.placeholder.com/300x450"}
        alt={movie.title}
      />
      <p><strong>Sinopse:</strong> {movie.overview}</p>
      <p><strong>Diretor:</strong> {movie.credits.crew.find(c => c.job === "Director")?.name || "N/A"}</p>
      <p><strong>Elenco:</strong> {movie.credits.cast.slice(0,5).map(a => a.name).join(", ")}</p>
      <p><strong>Avaliação:</strong> {movie.vote_average}</p>
      <button onClick={toggleFavorite}>
        {isFav ? "Remover dos favoritos" : "Adicionar aos favoritos"}
      </button>
    </div>
  );
}
