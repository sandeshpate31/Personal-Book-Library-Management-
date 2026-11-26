import { useState } from "react";
import { Link } from "react-router-dom";
import BookCard from "../components/BookCard";
import "../css/home.css";

function HomePage({ books = [], onToggleRead, onDeleteBook }) {
  const [searchTerm, setSearchTerm] = useState("");

  const totalBooks = books.length;
  const readBooks = books.filter((b) => b.isRead).length;
  const unreadBooks = totalBooks - readBooks;

  const filteredBooks = books.filter(
    (book) =>
      book.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      book.author.toLowerCase().includes(searchTerm.toLowerCase()) ||
      book.genre.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="home-page fade-in">
      {/* Light Glassmorphic Hero Section */}
      <section className="hero-section">
        <div className="container hero-grid">
          <div className="hero-text">
            <span className="hero-tag">✨ Personal Book Library</span>
            <h1>
              Organize, Track &amp; Read Your{" "}
              <span className="highlight">Favorite Books</span>
            </h1>
            <p>
              Add books with cover images, author details, genres, and ratings.
              Click <strong>"Mark as Read"</strong> on any book card to strike
              through completed titles and track your reading progress.
            </p>

            <div className="hero-buttons">
              <Link to="/add-book" className="btn-primary">
                + Add New Book
              </Link>
              <Link to="/catalog" className="btn-secondary">
                Browse Full Library ({totalBooks})
              </Link>
            </div>
          </div>

          {/* Live Stats Card */}
          <div className="hero-stats-card">
            <h3>📊 Reading Overview</h3>
            <div className="stats-boxes">
              <div className="stat-box">
                <span className="stat-num">{totalBooks}</span>
                <span className="stat-label">Total Books</span>
              </div>
              <div className="stat-box success">
                <span className="stat-num">{readBooks}</span>
                <span className="stat-label">Marked Read</span>
              </div>
              <div className="stat-box info">
                <span className="stat-num">{unreadBooks}</span>
                <span className="stat-label">To Read</span>
              </div>
            </div>
            <div className="progress-track">
              <div
                className="progress-fill"
                style={{
                  width: `${
                    totalBooks > 0 ? Math.round((readBooks / totalBooks) * 100) : 0
                  }%`
                }}
              ></div>
            </div>
            <p className="progress-caption">
              {totalBooks > 0
                ? `${Math.round((readBooks / totalBooks) * 100)}% of your library completed`
                : "Add your first book to start tracking!"}
            </p>
          </div>
        </div>
      </section>

      {/* Featured / Latest Books Section */}
      <section className="container section-block">
        <div className="section-header">
          <div>
            <h2>🔥 Latest &amp; Featured Books</h2>
            <p>Click "Mark as Read" to strike through any finished book</p>
          </div>

          <div className="search-box">
            <input
              type="text"
              placeholder="Search title, author, genre..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
        </div>

        {filteredBooks.length === 0 ? (
          <div className="empty-state">
            <p>No matching books found. Try another keyword or add a new book!</p>
            <Link to="/add-book" className="btn-primary">
              + Add a Book
            </Link>
          </div>
        ) : (
          <div className="books-grid">
            {filteredBooks.slice(0, 6).map((book) => (
              <BookCard
                key={book.id}
                book={book}
                onToggleRead={onToggleRead}
                onDeleteBook={onDeleteBook}
              />
            ))}
          </div>
        )}

        {filteredBooks.length > 6 && (
          <div className="center-cta">
            <Link to="/catalog" className="btn-secondary">
              View All {filteredBooks.length} Books →
            </Link>
          </div>
        )}
      </section>
    </div>
  );
}

export default HomePage;