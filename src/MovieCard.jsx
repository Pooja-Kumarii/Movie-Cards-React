import { useState } from "react";
import StarRating from "./StarRating";
import GenreBadge from "./GenreBadge";

const MovieCard = ({
  title,
  year,
  director,
  duration,
  genres,
  description,
  image,
  backdrop,
  rating,
}) => {
  const [liked, setLiked] = useState(false);

  return (
    <div
      style={{
        position: "relative",
        borderRadius: 16,
        overflow: "hidden",
        background: "#1a1a2e",
        border: "0.5px solid rgba(255,255,255,0.1)",
        marginBottom: 20,
        minHeight: 220,
        display: "flex",
        flexDirection: "column",
        boxShadow: "0 8px 32px rgba(0,0,0,0.4)",
      }}
    >
      {/* Backdrop image */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage: `url(${backdrop})`,
          backgroundSize: "cover",
          backgroundPosition: "center top",
          opacity: 0.18,
        }}
      />

      {/* Dark gradient overlay */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "linear-gradient(90deg, rgba(15,15,30,0.97) 0%, rgba(15,15,30,0.8) 55%, rgba(15,15,30,0.3) 100%)",
        }}
      />

      {/* Top content row: poster + info */}
      <div
        style={{
          position: "relative",
          display: "flex",
          padding: "20px 24px",
          gap: 18,
          alignItems: "flex-start",
        }}
      >
        {/* Movie poster */}
        <img
          src={image}
          alt={title}
          style={{
            width: 72,
            height: 100,
            objectFit: "cover",
            borderRadius: 8,
            border: "1px solid rgba(255,255,255,0.15)",
            flexShrink: 0,
            boxShadow: "0 4px 16px rgba(0,0,0,0.5)",
          }}
        />

        {/* Movie details */}
        <div style={{ flex: 1, minWidth: 0 }}>
          <h2
            style={{
              margin: 0,
              fontSize: 22,
              fontWeight: 700,
              color: "#fff",
              lineHeight: 1.2,
            }}
          >
            {title}
          </h2>

          <p
            style={{
              margin: "4px 0 8px",
              fontSize: 13,
              color: "rgba(255,255,255,0.45)",
            }}
          >
            {year}, {director}
          </p>

          <div
            style={{
              display: "flex",
              alignItems: "center",
              flexWrap: "wrap",
              gap: 8,
              marginBottom: 10,
            }}
          >
            <span style={{ fontSize: 12, color: "rgba(255,255,255,0.5)" }}>
              {duration} min
            </span>
            <span style={{ color: "rgba(255,255,255,0.2)", fontSize: 11 }}>
              •
            </span>
            <div style={{ display: "flex", gap: 5, flexWrap: "wrap" }}>
              {genres.map((g) => (
                <GenreBadge key={g} genre={g} />
              ))}
            </div>
          </div>

          <StarRating rating={rating} />
        </div>
      </div>

      {/* Description */}
      <div style={{ position: "relative", padding: "0 24px 16px" }}>
        <p
          style={{
            margin: 0,
            fontSize: 13,
            color: "rgba(255,255,255,0.55)",
            lineHeight: 1.65,
            maxWidth: 520,
          }}
        >
          {description}
        </p>
      </div>

      {/* Action buttons */}
      <div
        style={{
          position: "relative",
          display: "flex",
          gap: 8,
          padding: "12px 24px 18px",
          borderTop: "0.5px solid rgba(255,255,255,0.07)",
        }}
      >
        {/* Share */}
        <button
          title="Share"
          style={{
            background: "rgba(255,255,255,0.08)",
            border: "0.5px solid rgba(255,255,255,0.15)",
            borderRadius: 8,
            width: 34,
            height: 34,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            cursor: "pointer",
            color: "rgba(255,255,255,0.6)",
          }}
        >
          <svg
            width="14"
            height="14"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          >
            <circle cx="18" cy="5" r="3" />
            <circle cx="6" cy="12" r="3" />
            <circle cx="18" cy="19" r="3" />
            <line x1="8.59" y1="13.51" x2="15.42" y2="17.49" />
            <line x1="15.41" y1="6.51" x2="8.59" y2="10.49" />
          </svg>
        </button>

        {/* Like */}
        <button
          title="Like"
          onClick={() => setLiked((l) => !l)}
          style={{
            background: liked
              ? "rgba(229,57,53,0.2)"
              : "rgba(255,255,255,0.08)",
            border: liked
              ? "0.5px solid rgba(229,57,53,0.5)"
              : "0.5px solid rgba(255,255,255,0.15)",
            borderRadius: 8,
            width: 34,
            height: 34,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            cursor: "pointer",
            color: liked ? "#ef5350" : "rgba(255,255,255,0.6)",
          }}
        >
          <svg
            width="14"
            height="14"
            viewBox="0 0 24 24"
            fill={liked ? "currentColor" : "none"}
            stroke="currentColor"
            strokeWidth="2"
          >
            <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
          </svg>
        </button>

        {/* Comment */}
        <button
          title="Comment"
          style={{
            background: "rgba(255,255,255,0.08)",
            border: "0.5px solid rgba(255,255,255,0.15)",
            borderRadius: 8,
            width: 34,
            height: 34,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            cursor: "pointer",
            color: "rgba(255,255,255,0.6)",
          }}
        >
          <svg
            width="14"
            height="14"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          >
            <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
          </svg>
        </button>
      </div>
    </div>
  );
};

export default MovieCard;
