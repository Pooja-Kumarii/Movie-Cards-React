import MovieCard from "./MovieCard";
import moviesData from "./moviesData";

const App = () => {
  return (
    <div
      style={{
        minHeight: "100vh",
        background: "#0d0d1a",
        padding: "32px 16px",
        fontFamily: "'Segoe UI', system-ui, sans-serif",
      }}
    >
      <div style={{ maxWidth: 680, margin: "0 auto" }}>
        {/* Header */}
        <div style={{ marginBottom: 32 }}>
          <h1
            style={{
              margin: 0,
              fontSize: 28,
              fontWeight: 800,
              color: "#fff",
              letterSpacing: -0.5,
            }}
          >
            🎬 Movie Picks
          </h1>
          <p
            style={{
              margin: "6px 0 0",
              fontSize: 14,
              color: "rgba(255,255,255,0.35)",
            }}
          >
            {moviesData.length} films · React Props Practice
          </p>
        </div>

        {/* Render each movie card using props */}
        {moviesData.map((movie) => (
          <MovieCard
            key={movie.id}
            title={movie.title}
            year={movie.year}
            director={movie.director}
            duration={movie.duration}
            genres={movie.genres}
            description={movie.description}
            image={movie.image}
            backdrop={movie.backdrop}
            rating={movie.rating}
          />
        ))}
      </div>
    </div>
  );
};

export default App;
