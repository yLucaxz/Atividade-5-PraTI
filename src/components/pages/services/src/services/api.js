
const API_KEY = "SUA_CHAVE_TMDB";
const BASE_URL = "https://api.themoviedb.org/3";

export async function searchMovies(query, page = 1) {
  const res = await fetch(`${BASE_URL}/search/movie?api_key=${API_KEY}&query=${query}&page=${page}`);
  if (!res.ok) throw new Error("Erro ao buscar filmes");
  return res.json();
}

export async function getMovieDetails(id) {
  const res = await fetch(`${BASE_URL}/movie/${id}?api_key=${API_KEY}&append_to_response=credits`);
  if (!res.ok) throw new Error("Erro ao carregar detalhes do filme");
  return res.json();
}
