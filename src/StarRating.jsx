const StarRating = ({ rating }) => {
  const stars = Math.round(rating / 2);

  return (
    <div style={{ display: "flex", alignItems: "center", gap: 4 }}>
      {[1, 2, 3, 4, 5].map((s) => (
        <svg
          key={s}
          width="13"
          height="13"
          viewBox="0 0 24 24"
          fill={s <= stars ? "#f5c518" : "none"}
          stroke="#f5c518"
          strokeWidth="2"
        >
          <polygon points="12,2 15.09,8.26 22,9.27 17,14.14 18.18,21.02 12,17.77 5.82,21.02 7,14.14 2,9.27 8.91,8.26" />
        </svg>
      ))}
      <span
        style={{
          fontSize: 12,
          color: "#f5c518",
          marginLeft: 2,
          fontWeight: 600,
        }}
      >
        {rating}
      </span>
    </div>
  );
};

export default StarRating;
