import { useParams, Link } from "react-router";
import { useEffect, useState } from "react";
import { getMedia } from "../utils/mediaStorage";

function PostDetails({ posts }) {
  const { id } = useParams();

  const post = posts.find((item) => String(item.id) === id);

  const [mediaSource, setMediaSource] = useState("");
  const [mediaError, setMediaError] = useState(false);

  const myPosts = JSON.parse(localStorage.getItem("my-posts") || "[]");

  const canEdit = myPosts.includes(Number(id));

  useEffect(() => {
    let objectUrl = "";

    async function loadMedia() {
      setMediaError(false);

      if (!post) return;

      if (!post.mediaId) {
        setMediaSource(post.mediaUrl || post.image || "");
        return;
      }

      try {
        const file = await getMedia(post.mediaId);

        if (file) {
          objectUrl = URL.createObjectURL(file);
          setMediaSource(objectUrl);
        }
      } catch (error) {
        console.error("Could not load article media:", error);
        setMediaError(true);
      }
    }

    loadMedia();

    return () => {
      if (objectUrl) {
        URL.revokeObjectURL(objectUrl);
      }
    };
  }, [post]);

  if (!post) {
    return (
      <main className="status-message">
        <h2>Story not found</h2>
        <p>This story may no longer be available.</p>
        <Link to="/">Return Home →</Link>
      </main>
    );
  }

  const isVideo =
    post.mediaType === "video" ||
    (post.mediaType === "url" && /\.(mp4|webm|ogg)(\?.*)?$/i.test(mediaSource));

  return (
    <main className="post-details">
      <Link to="/" className="back-link">
        ← Back to Home
      </Link>

      <article className="article-content">
        <header className="article-header">
          <span className="post-category">{post.category}</span>

          <h1>{post.title}</h1>

          <div className="article-meta">
            <span>By {post.author}</span>
            <span>{post.date}</span>
          </div>
        </header>

        {mediaSource &&
          !mediaError &&
          (isVideo ? (
            <video
              src={mediaSource}
              className="article-cover-image"
              controls
              onError={() => setMediaError(true)}
            />
          ) : (
            <img
              src={mediaSource}
              alt={post.title}
              className="article-cover-image"
              onError={() => setMediaError(true)}
            />
          ))}

        <div className="article-body">
          <p>{post.body}</p>
        </div>

        <footer className="article-footer">
          <p>Thank you for reading.</p>

          {canEdit && (
            <Link to={`/edit/${post.id}`} className="edit-link">
              Edit Your Story →
            </Link>
          )}

          <Link to="/">Explore more stories →</Link>
        </footer>
      </article>
    </main>
  );
}

export default PostDetails;
