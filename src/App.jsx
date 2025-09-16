// src/App.jsx
import React from "react";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import SearchPage from "./pages/SearchPage";
import MovieDetails from "./pages/MovieDetails";
import Favorites from "./pages/Favorites";

export default function App() {
  return (
    <Router>
      <header style={headerStyle}>
        <h1>Meu App de Filmes</h1>
        <nav>
          <Link style={linkStyle} to="/">Buscar</Link>
          <Link style={linkStyle} to="/favorites">Favoritos</Link>
        </nav>
      </header>

      <main style={{ padding: "1rem" }}>
        <Routes>
          <Route path="/" element={<SearchPage />} />
          <Route path="/movie/:id" element={<MovieDetails />} />
          <Route path="/favorites" element={<Favorites />} />
        </Routes>
      </main>

      <footer style={footerStyle}>
        <p>© 2025 Lusca. Todos os direitos reservados.</p>
      </footer>
    </Router>
  );
}

const headerStyle = {
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
  padding: "1rem",
  backgroundColor: "#0077cc",
  color: "white",
};

const linkStyle = {
  marginLeft: "1rem",
  color: "white",
  textDecoration: "none",
};

const footerStyle = {
  textAlign: "center",
  padding: "1rem",
  backgroundColor: "#f1f1f1",
  marginTop: "2rem",
};

