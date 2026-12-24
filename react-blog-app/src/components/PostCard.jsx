import { Link } from "react-router";
import { useEffect, useState } from "react";
import { getMedia } from "../utils/mediaStorage";

function PostCard({ post }) {
  const [mediaSource, setMediaSource] = useState(
    post.image || post.mediaUrl || "",
  );

  const [mediaError, setMediaError] = useState(false);

  const myPosts = JSON.parse(localStorage.getItem("my-posts") || "[]");

  const canEdit = myPosts.includes(Number(post.id));

  useEffect(() => {
    let objectUrl = "";

    async function loadMedia() {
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
        console.error("Could not load post media:", error);
      }
    }

    loadMedia();

    return () => {
      if (objectUrl) {
        URL.revokeObjectURL(objectUrl);
      }
    };
  }, [post.mediaId, post.mediaUrl, post.image]);

  const isVideo =
    post.mediaType === "video" ||
    (post.mediaType === "url" && /\.(mp4|webm|ogg)(\?.*)?$/i.test(mediaSource));

  return (
    <article className="post-card">
      {mediaSource &&
        !mediaError &&
        (isVideo ? (
          <video
            src={mediaSource}
            className="post-card-image"
            controls
            onError={() => setMediaError(true)}
          />
        ) : (
          <img
            src={mediaSource}
            alt={post.title}
            className="post-card-image"
            onError={() => setMediaError(true)}
          />
        ))}

      <div className="post-card-content">
        <span className="post-category">{post.category}</span>

        <h2>{post.title}</h2>

        <p>{post.excerpt}</p>

        <div className="post-card-footer">
          <span>By {post.author}</span>

          <div className="post-card-actions">
            <Link to={`/posts/${post.id}`}>Read Full Story →</Link>

            {canEdit && (
              <Link to={`/edit/${post.id}`} className="edit-link">
                Edit Post
              </Link>
            )}
          </div>
        </div>
      </div>
    </article>
  );
}

export default PostCard;
