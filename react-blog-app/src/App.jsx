import { useState, useEffect } from "react";
import { Routes, Route } from "react-router";

import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import NewPost from "./pages/NewPost";
import EditPost from "./pages/EditPost";
import About from "./pages/About";
import PostDetails from "./pages/PostDetails";
import NotFound from "./pages/NotFound";

import initialPosts from "./data/posts";

function App() {
  // Load saved posts from localStorage
  const [posts, setPosts] = useState(() => {
    try {
      const savedPosts = localStorage.getItem("commonplace-posts");
      return savedPosts ? JSON.parse(savedPosts) : initialPosts;
    } catch (error) {
      console.error("Could not load saved posts:", error);
      return initialPosts;
    }
  });

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Load selected theme
  const [theme, setTheme] = useState(() => {
    return localStorage.getItem("commonplace-theme") || "dark";
  });

  // Fetch posts from the API
  useEffect(() => {
    let cancelled = false;

    async function fetchPosts() {
      try {
        setLoading(true);
        setError("");

        const response = await fetch("https://dummyjson.com/posts");

        if (!response.ok) {
          throw new Error("Could not load stories. Please try again.");
        }

        const data = await response.json();

        const apiPosts = data.posts.map((post) => ({
          id: `api-${post.id}`,
          title: post.title,
          author: "Community contributor",
          category: post.tags?.[0] || "Ideas",
          excerpt: post.body.slice(0, 120) + "...",
          body: post.body,
        }));

        if (!cancelled) {
          setPosts((currentPosts) => {
            const localPosts = currentPosts.filter(
              (post) => !String(post.id).startsWith("api-"),
            );

            return [...localPosts, ...apiPosts];
          });
        }
      } catch (err) {
        if (!cancelled) {
          setError(err.message || "Something went wrong.");
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    }

    fetchPosts();

    return () => {
      cancelled = true;
    };
  }, []);

  // Save posts whenever they change
  useEffect(() => {
    try {
      localStorage.setItem("commonplace-posts", JSON.stringify(posts));
    } catch (error) {
      console.error("Could not save posts:", error);
      alert("Storage is full. Try using a smaller image or video.");
    }
  }, [posts]);

  // Apply selected theme
  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem("commonplace-theme", theme);
  }, [theme]);

  // Switch between dark and light mode
  const toggleTheme = () => {
    setTheme((currentTheme) => (currentTheme === "dark" ? "light" : "dark"));
  };

  // Add a new post
  const addPost = (newPost) => {
    setPosts((currentPosts) => [newPost, ...currentPosts]);
  };

  // Update an existing post
  const updatePost = (updatedPost) => {
    setPosts((currentPosts) =>
      currentPosts.map((post) =>
        String(post.id) === String(updatedPost.id) ? updatedPost : post,
      ),
    );
  };

  return (
    <>
      <Navbar theme={theme} toggleTheme={toggleTheme} />

      <Routes>
        <Route
          path="/"
          element={<Home posts={posts} loading={loading} error={error} />}
        />

        <Route path="/new" element={<NewPost addPost={addPost} />} />

        <Route
          path="/edit/:id"
          element={<EditPost posts={posts} updatePost={updatePost} />}
        />

        <Route path="/about" element={<About />} />

        <Route path="/posts/:id" element={<PostDetails posts={posts} />} />

        <Route path="*" element={<NotFound />} />
      </Routes>
    </>
  );
}

export default App;
