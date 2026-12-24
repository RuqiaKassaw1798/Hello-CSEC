import { Link } from "react-router";
import PostCard from "../components/PostCard";

function Home({ posts, loading, error }) {
  // Loading state
  if (loading) {
    return (
      <main className="home-page">
        <p className="status-message">Loading stories...</p>
      </main>
    );
  }

  // Error state (only show if there are no saved stories)
  if (error && posts.length === 0) {
    return (
      <main className="home-page">
        <p className="status-message">{error}</p>
      </main>
    );
  }

  // Empty state
  if (posts.length === 0) {
    return (
      <main className="home-page">
        <p className="status-message">
          No stories available yet. Be the first to share one!
        </p>

        <Link to="/new" className="hero-link">
          Share your story →
        </Link>
      </main>
    );
  }

  const featuredPost = posts[0];
  const latestPosts = posts.slice(1);

  return (
    <main className="home-page">
      {/* Hero section */}
      <section className="hero-section">
        <p className="eyebrow">AN INDEPENDENT JOURNAL</p>

        <h1>
          A little more meaning
          <br />
          in the everyday.
        </h1>

        <p className="hero-description">
          Stories, perspectives, creativity and ideas worth spending time with.
        </p>

        <Link to="/new" className="hero-link">
          Share your story →
        </Link>
      </section>

      {/* Featured story */}
      <section className="featured-section">
        <div className="section-heading">
          <h2>Featured Story</h2>
        </div>

        <PostCard post={featuredPost} />
      </section>

      {/* Latest stories */}
      {latestPosts.length > 0 && (
        <section className="latest-section">
          <div className="section-heading">
            <h2>Latest Stories</h2>
          </div>

          <div className="posts-grid">
            {latestPosts.map((post) => (
              <PostCard key={post.id} post={post} />
            ))}
          </div>
        </section>
      )}

      {/* Share your story */}
      <section className="share-section">
        <p className="eyebrow">YOUR VOICE MATTERS</p>

        <h2>Every perspective has a place.</h2>

        <p>
          Have a story, an idea or an experience worth sharing? We'd love to
          read it.
        </p>

        <Link to="/new" className="share-link">
          Write a story →
        </Link>
      </section>
    </main>
  );
}

export default Home;
