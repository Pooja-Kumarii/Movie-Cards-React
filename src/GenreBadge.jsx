const GenreBadge = ({ genre }) => (
  <span
    style={{
      fontSize: 11,
      padding: "3px 8px",
      borderRadius: 4,
      background: "rgba(255,255,255,0.1)",
      color: "rgba(255,255,255,0.75)",
      border: "0.5px solid rgba(255,255,255,0.2)",
      whiteSpace: "nowrap",
    }}
  >
    {genre}
  </span>
);

export default GenreBadge;
