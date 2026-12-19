import { Link } from 'react-router-dom';

export default function NotFound() {
  return (
    <div className="state-box">
      <p className="big-emoji">🧭</p>
      <h1>404 - Page Not Found</h1>
      <p className="muted">The page you're looking for doesn't exist.</p>
      <Link to="/" className="btn">Go Home</Link>
    </div>
  );
}
