import { useState, useEffect } from "react";
import { useParams, useNavigate, Link } from "react-router";
import { saveMedia, getMedia, deleteMedia } from "../utils/mediaStorage";

function EditPost({ posts, updatePost }) {
  const { id } = useParams();
  const navigate = useNavigate();

  const post = posts.find((item) => String(item.id) === id);

  const [title, setTitle] = useState(post?.title || "");
  const [author, setAuthor] = useState(post?.author || "");
  const [category, setCategory] = useState(post?.category || "");
  const [excerpt, setExcerpt] = useState(post?.excerpt || "");
  const [body, setBody] = useState(post?.body || "");

  const [mediaFile, setMediaFile] = useState(null);
  const [mediaUrl, setMediaUrl] = useState(post?.mediaUrl || post?.image || "");

  const [preview, setPreview] = useState("");
  const [mediaType, setMediaType] = useState("");
  const [removeExistingMedia, setRemoveExistingMedia] = useState(false);

  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);

  // Load existing media
  useEffect(() => {
    let objectUrl = false;

    async function loadExistingMedia() {
      if (!post) return;

      if (post.mediaId) {
        try {
          const file = await getMedia(post.mediaId);

          if (file) {
            const url = URL.createObjectURL(file);
            objectUrl = url;

            setPreview(url);
            setMediaType(post.mediaType || file.type.split("/")[0]);
          }
        } catch (err) {
          console.error("Could not load existing media:", err);
        }
      } else {
        const existingUrl = post.mediaUrl || post.image || "";

        setPreview(existingUrl);

        if (existingUrl) {
          setMediaType(
            /\.(mp4|webm|ogg)(\?.*)?$/i.test(existingUrl) ? "video" : "image",
          );
        }
      }
    }

    loadExistingMedia();

    return () => {
      if (objectUrl) {
        URL.revokeObjectURL(objectUrl);
      }
    };
  }, [post?.mediaId, post?.mediaUrl, post?.image, post?.mediaType]);

  if (!post) {
    return (
      <main className="edit-page">
        <div className="edit-container">
          <h1>Story not found</h1>

          <Link to="/" className="edit-back-link">
            ← Back to Home
          </Link>
        </div>
      </main>
    );
  }

  function handleFileChange(event) {
    const file = event.target.files[0];

    if (!file) return;

    setError("");

    const isImage = file.type.startsWith("image/");
    const isVideo = file.type.startsWith("video/");

    if (!isImage && !isVideo) {
      setError("Please choose an image or video.");
      event.target.value = "";
      return;
    }

    const maxSize = isImage ? 2 * 1024 * 1024 : 5 * 1024 * 1024;

    if (file.size > maxSize) {
      setError(
        isImage
          ? "Images must be 2 MB or smaller."
          : "Videos must be 5 MB or smaller.",
      );

      event.target.value = "";
      return;
    }

    setMediaFile(file);
    setMediaUrl("");
    setRemoveExistingMedia(false);
    setMediaType(isImage ? "image" : "video");
    setPreview(URL.createObjectURL(file));
  }

  function handleUrlChange(event) {
    const value = event.target.value.trim();

    setError("");
    setMediaFile(null);
    setMediaUrl(value);
    setRemoveExistingMedia(false);

    if (!value) {
      setPreview("");
      setMediaType("");
      return;
    }

    try {
      const url = new URL(value);

      if (!["http:", "https:"].includes(url.protocol)) {
        throw new Error("Invalid URL");
      }

      setPreview(value);

      setMediaType(/\.(mp4|webm|ogg)(\?.*)?$/i.test(value) ? "video" : "image");
    } catch {
      setPreview("");
      setMediaType("");
      setError("Please enter a valid HTTP or HTTPS URL.");
    }
  }

  function handleRemoveMedia() {
    setMediaFile(null);
    setMediaUrl("");
    setPreview("");
    setMediaType("");
    setRemoveExistingMedia(true);
    setError("");
  }

  async function handleSubmit(event) {
    event.preventDefault();

    if (
      !title.trim() ||
      !author.trim() ||
      !category ||
      !excerpt.trim() ||
      !body.trim()
    ) {
      setError("Please complete all required fields.");
      return;
    }

    if (mediaUrl && !preview) {
      setError("Please enter a valid media URL.");
      return;
    }

    setSaving(true);
    setError("");

    let newMediaId = "";

    try {
      const updatedPost = {
        ...post,
        title: title.trim(),
        author: author.trim(),
        category,
        excerpt: excerpt.trim(),
        body: body.trim(),
      };

      if (mediaFile) {
        newMediaId = await saveMedia(mediaFile);

        updatedPost.mediaId = newMediaId;
        updatedPost.mediaUrl = "";
        updatedPost.mediaType = mediaType;
        updatedPost.image = "";
      } else if (mediaUrl) {
        updatedPost.mediaId = "";
        updatedPost.mediaUrl = mediaUrl;
        updatedPost.mediaType = "url";
        updatedPost.image = "";
      } else if (removeExistingMedia) {
        updatedPost.mediaId = "";
        updatedPost.mediaUrl = "";
        updatedPost.mediaType = "";
        updatedPost.image = "";
      }

      updatePost(updatedPost);

      if (post.mediaId && (mediaFile || mediaUrl || removeExistingMedia)) {
        await deleteMedia(post.mediaId);
      }

      navigate(`/post/${post.id}`);
    } catch (err) {
      console.error("Could not update post:", err);

      if (newMediaId) {
        await deleteMedia(newMediaId).catch(console.error);
      }

      setError("Could not save your changes. Please try again.");
    } finally {
      setSaving(false);
    }
  }

  const previewIsVideo =
    mediaType === "video" ||
    (mediaType === "url" && /\.(mp4|webm|ogg)(\?.*)?$/i.test(preview));

  return (
    <main className="edit-page">
      <div className="edit-container">
        <Link to="/" className="edit-back-link">
          ← Back to Home
        </Link>

        <div className="edit-heading">
          <span className="edit-eyebrow">YOUR WRITING SPACE</span>

          <h1>Edit your story.</h1>

          <p>Make a few changes and give your story a fresh touch.</p>
        </div>

        <form className="edit-form" onSubmit={handleSubmit}>
          <div className="edit-field">
            <label htmlFor="title">Story Title</label>

            <input
              id="title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              required
            />
          </div>

          <div className="edit-field">
            <label htmlFor="author">Author</label>

            <input
              id="author"
              value={author}
              onChange={(e) => setAuthor(e.target.value)}
              required
            />
          </div>

          <div className="edit-field">
            <label htmlFor="category">Category</label>

            <select
              id="category"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              required
            >
              <option value="">Choose a category</option>
              <option value="Culture">Culture</option>
              <option value="Lifestyle">Lifestyle</option>
              <option value="Creativity">Creativity</option>
              <option value="Personal Stories">Personal Stories</option>
              <option value="Technology">Technology</option>
              <option value="Ideas">Ideas</option>
            </select>
          </div>

          <div className="edit-field">
            <label htmlFor="excerpt">Short Excerpt</label>

            <textarea
              id="excerpt"
              value={excerpt}
              onChange={(e) => setExcerpt(e.target.value)}
              rows="3"
              required
            />
          </div>

          <div className="edit-field">
            <label htmlFor="body">Story Content</label>

            <textarea
              id="body"
              value={body}
              onChange={(e) => setBody(e.target.value)}
              rows="9"
              required
            />
          </div>

          <div className="edit-field">
            <label htmlFor="mediaFile">
              Upload a replacement image or video
            </label>

            <input
              id="mediaFile"
              type="file"
              accept="image/*,video/*"
              onChange={handleFileChange}
            />

            <small>Images: up to 2 MB. Videos: up to 5 MB.</small>
          </div>

          <div className="edit-field">
            <label htmlFor="mediaUrl">Or use a media URL</label>

            <input
              id="mediaUrl"
              type="url"
              value={mediaUrl}
              onChange={handleUrlChange}
              placeholder="https://example.com/image.jpg"
            />
          </div>

          {preview && (
            <div className="media-preview">
              <p>Media preview</p>

              {previewIsVideo ? (
                <video
                  src={preview}
                  controls
                  style={{
                    maxWidth: "100%",
                    maxHeight: "350px",
                  }}
                />
              ) : (
                <img
                  src={preview}
                  alt="Media preview"
                  style={{
                    maxWidth: "100%",
                    maxHeight: "350px",
                  }}
                />
              )}

              <button type="button" onClick={handleRemoveMedia}>
                Remove media
              </button>
            </div>
          )}

          {error && <p role="alert">{error}</p>}

          <div className="edit-actions">
            <button type="submit" className="save-post-btn" disabled={saving}>
              {saving ? "Saving..." : "Save Changes →"}
            </button>

            <Link to={`/post/${post.id}`} className="cancel-edit-btn">
              Cancel
            </Link>
          </div>
        </form>
      </div>
    </main>
  );
}

export default EditPost;
