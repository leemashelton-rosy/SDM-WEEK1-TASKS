
import { useState, useRef } from "react";
import blogs from "./blogs.json";
import "./App.css";

function App() {
  const [selectedBlog, setSelectedBlog] = useState(null);
  const blogSectionRef = useRef(null);

  const showBlogs = () => {
    setSelectedBlog(null);

    setTimeout(() => {
      blogSectionRef.current?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }, 100);
  };

  return (
    <div className="app">
      <header className="navbar">
        <h1>
          BlogSpace<span>.</span>
        </h1>

        <button onClick={showBlogs}>Home</button>
      </header>

      {selectedBlog ? (
        <main className="detail-container">
          <button className="back-btn" onClick={showBlogs}>
            ← Back to Blogs
          </button>

          <img
            className="detail-image"
            src={selectedBlog.image}
            alt={selectedBlog.title}
          />

          <p className="category">{selectedBlog.category}</p>

          <h1>{selectedBlog.title}</h1>

          <p className="date">{selectedBlog.date}</p>

          <p className="article-content">
            {selectedBlog.content}
          </p>
        </main>
      ) : (
        <main>
          <section className="hero">
            <p>WELCOME TO BLOGSPACE</p>

            <h2>Stories, Ideas & Inspiration</h2>

            <span>
              Discover articles about technology, lifestyle,
              education and travel.
            </span>
          </section>

          <section
            className="blog-section"
            ref={blogSectionRef}
          >
            <h2>Latest Articles</h2>

            <div className="blog-grid">
              {blogs.map((blog) => (
                <article className="blog-card" key={blog.id}>
                  <img
                    src={blog.image}
                    alt={blog.title}
                  />

                  <div className="blog-info">
                    <p className="category">
                      {blog.category}
                    </p>

                    <h3>{blog.title}</h3>

                    <p className="description">
                      {blog.description}
                    </p>

                    <p className="date">{blog.date}</p>

                    <button
                      onClick={() => setSelectedBlog(blog)}
                    >
                      Read More →
                    </button>
                  </div>
                </article>
              ))}
            </div>
          </section>
        </main>
      )}

      <footer>
        <p>© 2026 BlogSpace. All rights reserved.</p>
      </footer>
    </div>
  );
}

export default App;
