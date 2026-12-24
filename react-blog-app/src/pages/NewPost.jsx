import { useState, useEffect } from "react";
import { useNavigate } from "react-router";
import { saveMedia } from "../utils/mediaStorage";

function NewPost({ addPost }) {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    title: "",
    author: "",
    category: "",
    excerpt: "",
    body: "",
    mediaUrl: "",
  });

  const [mediaFile, setMediaFile] = useState(null);
  const [preview, setPreview] = useState("");
  const [mediaType, setMediaType] = useState("");
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);

  // Clean up temporary preview URLs
  useEffect(() => {
    return () => {
      if (preview.startsWith("blob:")) {
        URL.revokeObjectURL(preview);
      }
    };
  }, [preview]);

  // Detect video URLs
  function isVideoUrl(value) {
    try {
      const url = new URL(value);
      const pathname = url.pathname.toLowerCase();

      return /\.(mp4|webm|ogg|mov|m4v)$/.test(pathname);
    } catch {
      return false;
    }
  }

  // Handle text fields
  function handleChange(event) {
    const { name, value } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));
  }

  // Remove selected media
  function clearPreview() {
    if (preview.startsWith("blob:")) {
      URL.revokeObjectURL(preview);
    }

    setMediaFile(null);
    setPreview("");
    setMediaType("");

    setFormData((previous) => ({
      ...previous,
      mediaUrl: "",
    }));
  }

  // Handle image and video uploads
  function handleFileChange(event) {
    const file = event.target.files[0];

    if (!file) return;

    setError("");

    const isImage = file.type.startsWith("image/");
    const isVideo = file.type.startsWith("video/");

    if (!isImage && !isVideo) {
      setError("Please choose an image or video file.");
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

    if (preview.startsWith("blob:")) {
      URL.revokeObjectURL(preview);
    }

    const objectUrl = URL.createObjectURL(file);

    setMediaFile(file);
    setMediaType(isImage ? "image" : "video");
    setPreview(objectUrl);

    setFormData((previous) => ({
      ...previous,
      mediaUrl: "",
    }));
  }

  // Handle pasted media URLs
  function handleUrlChange(event) {
    const value = event.target.value.trim();

    if (preview.startsWith("blob:")) {
      URL.revokeObjectURL(preview);
    }

    setMediaFile(null);
    setPreview("");
    setMediaType("");
    setError("");

    setFormData((previous) => ({
      ...previous,
      mediaUrl: value,
    }));

    if (!value) return;

    try {
      const url = new URL(value);

      if (!["http:", "https:"].includes(url.protocol)) {
        throw new Error("Invalid URL");
      }

      const type = isVideoUrl(value) ? "video" : "image";

      setMediaType(type);
      setPreview(value);
    } catch {
      setError("Please enter a valid HTTP or HTTPS media URL.");
    }
  }

  // Publish the post
  async function handleSubmit(event) {
    event.preventDefault();

    if (
      !formData.title.trim() ||
      !formData.author.trim() ||
      !formData.category ||
      !formData.excerpt.trim() ||
      !formData.body.trim()
    ) {
      setError("Please complete all required fields.");
      return;
    }

    setSaving(true);
    setError("");

    try {
      let mediaId = "";
      let mediaUrl = "";
      let type = "";

      if (mediaFile) {
        mediaId = await saveMedia(mediaFile);
        type = mediaType;
      } else if (formData.mediaUrl.trim()) {
        mediaUrl = formData.mediaUrl.trim();
        type = isVideoUrl(mediaUrl) ? "video" : "image";
      }

      const newPost = {
        ...formData,
        id: Date.now(),
        date: new Date().toLocaleDateString(),
        mediaId,
        mediaUrl,
        mediaType: type,
      };

      addPost(newPost);

      const savedPosts = JSON.parse(localStorage.getItem("my-posts") || "[]");

      localStorage.setItem(
        "my-posts",
        JSON.stringify([...savedPosts, newPost.id]),
      );

      // Navigate to the correct post detail route
      navigate(`/posts/${newPost.id}`);
    } catch (err) {
      console.error("Could not publish post:", err);
      setError("Something went wrong while saving your post.");
    } finally {
      setSaving(false);
    }
  }

  return (
    <main className="new-post-page">
      <div className="form-heading">
        <p className="eyebrow">CONTRIBUTE</p>
        <h1>Share your story.</h1>
        <p>Every perspective has a place at The Commonplace.</p>
      </div>

      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="title">Article title</label>
          <input
            id="title"
            name="title"
            value={formData.title}
            onChange={handleChange}
            placeholder="Give your story a title"
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="author">Author name</label>
          <input
            id="author"
            name="author"
            value={formData.author}
            onChange={handleChange}
            placeholder="Your name"
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="category">Category</label>
          <select
            id="category"
            name="category"
            value={formData.category}
            onChange={handleChange}
            required
          >
            <option value="">Choose a category</option>
            <option value="Culture">Culture</option>
            <option value="Lifestyle">Lifestyle</option>
            <option value="Creativity">Creativity</option>
            <option value="Personal Stories">Personal Stories</option>
            <option value="Technology">Technology</option>
            <option value="Ideas">Ideas</option>
            <option value="Other">Other</option>
          </select>
        </div>

        <div className="form-group">
          <label htmlFor="excerpt">Short description</label>
          <textarea
            id="excerpt"
            name="excerpt"
            rows="3"
            value={formData.excerpt}
            onChange={handleChange}
            placeholder="Introduce your story"
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="body">Your story</label>
          <textarea
            id="body"
            name="body"
            rows="9"
            value={formData.body}
            onChange={handleChange}
            placeholder="Start writing..."
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="mediaFile">Upload an image or video (optional)</label>

          <input
            id="mediaFile"
            type="file"
            accept="image/*,video/*"
            onChange={handleFileChange}
          />

          <small>Images: up to 2 MB. Videos: up to 5 MB.</small>
        </div>

        <div className="form-group">
          <label htmlFor="mediaUrl">Or paste an image/video URL</label>

          <input
            id="mediaUrl"
            name="mediaUrl"
            type="url"
            value={formData.mediaUrl}
            onChange={handleUrlChange}
            placeholder="https://example.com/image.jpg"
          />
        </div>

        {preview && (
          <div className="media-preview">
            <p>Media preview</p>

            {mediaType === "video" ? (
              <video
                key={preview}
                src={preview}
                controls
                playsInline
                preload="metadata"
                style={{
                  maxWidth: "100%",
                  maxHeight: "350px",
                }}
                onError={() =>
                  setError(
                    "Video could not load. Check that the URL points directly to a video file.",
                  )
                }
              />
            ) : (
              <img
                key={preview}
                src={preview}
                alt="Media preview"
                style={{
                  maxWidth: "100%",
                  maxHeight: "350px",
                }}
                onError={() =>
                  setError(
                    "Image could not load. Check that the URL points directly to an image.",
                  )
                }
              />
            )}

            <button type="button" onClick={clearPreview}>
              Remove media
            </button>
          </div>
        )}

        {error && <p role="alert">{error}</p>}

        <button type="submit" disabled={saving}>
          {saving ? "Publishing..." : "Publish Story"}
        </button>
      </form>
    </main>
  );
}

export default NewPost;
