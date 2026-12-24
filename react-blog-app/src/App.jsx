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

  // Load selected theme
  const [theme, setTheme] = useState(() => {
    return localStorage.getItem("commonplace-theme") || "dark";
  });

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
        <Route path="/" element={<Home posts={posts} />} />

        <Route path="/new" element={<NewPost addPost={addPost} />} />

        <Route
          path="/edit/:id"
          element={<EditPost posts={posts} updatePost={updatePost} />}
        />

        <Route path="/about" element={<About />} />

        <Route path="/post/:id" element={<PostDetails posts={posts} />} />

        <Route path="*" element={<NotFound />} />
      </Routes>
    </>
  );
}

export default App;
