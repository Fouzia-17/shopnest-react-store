export default function ErrorMessage({ message }) {
  return (
    <div className="state-box error-box" role="alert">
      <p>😕 Oops! We couldn't load the data.</p>
      <p className="muted">{message}</p>
      <button className="btn" onClick={() => window.location.reload()}>Try again</button>
    </div>
  );
}
