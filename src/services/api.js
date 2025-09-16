
const API_KEY = "SUA_CHAVE_TMDB_AQUI"; // substitua pela sua chave
const BASE_URL = "https://api.themoviedb.org/3";

// Buscar filmes por termo
export async function searchMovies(query, page = 1) {
  const res = await fetch(`${BASE_URL}/search/movie?api_key=${API_KEY}&query=${encodeURIComponent(query)}&page=${page}`);
  if (!res.ok) throw new Error("Erro ao buscar filmes");
  return res.json();
}

// Buscar detalhes completos do filme
export async function getMovieDetails(id) {
  const res = await fetch(`${BASE_URL}/movie/${id}?api_key=${API_KEY}&append_to_response=credits`);
  if (!res.ok) throw new Error("Erro ao carregar detalhes do filme");
  return res.json();
}
