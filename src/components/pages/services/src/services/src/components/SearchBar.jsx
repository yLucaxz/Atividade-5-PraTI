
export default function SearchBar({ onSearch }) {
  return (
    <input
      type="text"
      placeholder="Buscar filmes..."
      onKeyDown={e => {
        if (e.key === "Enter") onSearch(e.target.value);
      }}
    />
  );
}
