
# The Commonplace

A simple, multi-author editorial blog where people can share stories, explore different perspectives, and discover ideas.

## About the Project

The Commonplace is a React-based blog application designed to give everyone a space to express themselves through writing.

Visitors can explore published stories, read individual articles, and contribute their own posts. Contributors can also edit posts they have created in their browser.

## Features

- **Homepage:** Browse published stories.
- **Read Stories:** Open individual posts and read their full content.
- **Create Posts:** Share stories with a title, author name, category, description, content, and image.
- **Edit Posts:** Edit posts created through the current browser.
- **Category Selection:** Organize stories using categories.
- **Responsive Design:** Designed to work on different screen sizes.
- **Dark and Light Themes:** Switch between two reading themes.
- **Navigation:** Move between the homepage, About page, and contribution page.

## Technologies Used

- React
- JavaScript
- HTML
- CSS
- Vite
- React Router

## Project Structure

```text
react-blog-app/
│
├── public/
│
├── src/
│   ├── components/
│   │   ├── Navbar.jsx
│   │   └── PostCard.jsx
│   │
│   ├── data/
│   │   └── posts.js
│   │
│   ├── pages/
│   │   ├── Home.jsx
│   │   ├── PostDetails.jsx
│   │   ├── NewPost.jsx
│   │   ├── EditPost.jsx
│   │   ├── About.jsx
│   │   └── NotFound.jsx
│   │
│   ├── App.jsx
│   ├── App.css
│   ├── index.css
│   └── main.jsx
│
├── index.html
├── package.json
└── README.md
```

## Getting Started

### 1. Clone the repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
```

### 2. Open the project folder

```bash
cd react-blog-app
```

### 3. Install dependencies

```bash
npm install
```

### 4. Start the development server

```bash
npm run dev
```

Open the local URL displayed in your terminal to view the application.

## How to Use

1. Visit the homepage to explore available stories.
2. Select **Share Your Story** to create a post.
3. Complete the required fields and publish your story.
4. Open your published story to read it.
5. Use **Edit Post** on the homepage to modify your own browser-created posts.

## Design

The Commonplace uses an editorial-inspired design called **Midnight Reader**, featuring:

- Dark charcoal backgrounds.
- Warm ivory typography.
- Muted olive accents.
- Playfair Display headings.
- DM Sans body text.

## Future Improvements

- Persistent storage for published posts.
- User authentication and author profiles.
- Backend database integration.
- Search functionality.
- Comments and reader interaction.

## Author

Created as a React development project.

---

**The Commonplace — A little more meaning in the everyday.**
