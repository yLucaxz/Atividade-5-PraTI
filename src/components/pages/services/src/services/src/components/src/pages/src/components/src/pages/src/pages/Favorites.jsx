
import MovieCard from "../components/MovieCard";

export default function Favorites() {
  const favorites = JSON.parse(localStorage.getItem("favorites") || "[]");
  return (
    <div>
      <h1>Filmes Favoritos</h1>
      <div className="movies-grid">
        {favorites.length === 0 && <p>Nenhum favorito ainda!</p>}
        {favorites.map(movie => <MovieCard key={movie.id} movie={movie} />)}
      </div>
    </div>
  );
}
