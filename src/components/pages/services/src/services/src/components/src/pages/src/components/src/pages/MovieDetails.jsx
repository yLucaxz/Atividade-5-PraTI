
import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import { getMovieDetails } from "../services/api";
import Loading from "../components/Loading";

export default function MovieDetails() {
  const { id } = useParams();
  const [movie, setMovie] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    getMovieDetails(id)
      .then(setMovie)
      .catch(err => setError(err.message))
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) return <Loading />;
  if (error) return <p>{error}</p>;
  if (!movie) return null;

  return (
    <div>
      <h1>{movie.title}</h1>
      <p>{movie.overview}</p>
      <p>Diretor: {movie.credits.crew.find(c => c.job === "Director")?.name}</p>
      <p>Elenco: {movie.credits.cast.slice(0,5).map(a => a.name).join(", ")}</p>
      <p>Avaliação: {movie.vote_average}</p>
    </div>
  );
}
