# The Commonplace

**A little more meaning in the everyday.**

The Commonplace is a responsive React blog application where people can explore stories, share ideas, and express different perspectives. It features a clean editorial design with dark and light themes.

## Features

- **Home Page:** Browse featured and latest stories.
- **Post Details:** Open and read individual blog posts.
- **Create Posts:** Write and publish stories using a controlled form.
- **Edit Posts:** Update stories created by the user.
- **About Page:** Learn more about The Commonplace.
- **Responsive Design:** Works across desktop and mobile devices.
- **Dark and Light Themes:** Switch between two reading themes.
- **Media Support:** Add images and videos to posts.
- **API Integration:** Fetch sample posts from DummyJSON.
- **Local Storage:** Save posts and theme preferences in the browser.
- **Form Validation:** Validate required fields before publishing.
- **Routing:** Navigate between pages using React Router.
- **Error Handling:** Display loading, error, and empty states.

## Technologies Used

- React
- JavaScript
- Vite
- React Router
- CSS
- DummyJSON API
- Browser Local Storage
- IndexedDB

## Getting Started

### Prerequisites

Make sure you have Node.js and npm installed.

### Installation

1. Clone the repository:

   ```bash
   git clone https://github.com/RuqiaKassaw1798/Hello-CSEC.git
   ```

2. Navigate to the project directory:

   ```bash
   cd Hello-CSEC/react-blog-app
   ```

3. Install dependencies:

   ```bash
   npm install
   ```

4. Start the development server:

   ```bash
   npm run dev
   ```

5. Open the local URL displayed in your terminal.

## Application Routes

| Route | Description |
|---|---|
| `/` | Home page and story list |
| `/posts/:id` | Individual post details |
| `/new` | Create a new post |
| `/edit/:id` | Edit an existing post |
| `/about` | About The Commonplace |
| `*` | 404 Not Found page |

## Data Storage

The application uses browser Local Storage to persist posts and theme preferences. Uploaded media is stored using IndexedDB.

Posts retrieved from DummyJSON provide sample content for the application.

**Note:** Browser-based storage is specific to each browser and device. Posts created locally are not automatically synchronized between different devices.

## Project Structure

```text
react-blog-app/
├── public/
├── src/
│   ├── components/
│   │   ├── Navbar.jsx
│   │   └── PostCard.jsx
│   ├── data/
│   │   └── posts.js
│   ├── pages/
│   │   ├── Home.jsx
│   │   ├── PostDetails.jsx
│   │   ├── NewPost.jsx
│   │   ├── EditPost.jsx
│   │   ├── About.jsx
│   │   └── NotFound.jsx
│   ├── utils/
│   │   └── mediaStorage.js
│   ├── App.jsx
│   ├── App.css
│   ├── index.css
│   └── main.jsx
├── index.html
├── package.json
└── README.md
```

## Purpose

The Commonplace was developed as a React project for Dev Bootcamp Session 4, focusing on React Hooks, routing, controlled forms, API integration, and responsive design.

---

**The Commonplace — Stories and perspectives worth sharing.**