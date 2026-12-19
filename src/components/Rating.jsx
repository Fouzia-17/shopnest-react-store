export default function Rating({ rate, count }) {
  const full = Math.round(rate);
  return (
    <span className="rating" aria-label={`Rated ${rate} out of 5 from ${count} reviews`}>
      <span className="stars">{'★'.repeat(full)}{'☆'.repeat(5 - full)}</span>
      <span className="rating-count"> {rate} ({count})</span>
    </span>
  );
}
