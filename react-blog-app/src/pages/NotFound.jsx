import { Link } from "react-router";

function NotFound() {
  return (
    <main className="not-found-page">
      <p className="eyebrow">404 — PAGE NOT FOUND</p>

      <h1>This page seems to be missing.</h1>

      <p>The page you're looking for doesn't exist or may have moved.</p>

      <Link to="/">Return to The Commonplace →</Link>
    </main>
  );
}

export default NotFound;
