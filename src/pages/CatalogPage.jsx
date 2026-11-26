import React, { useState } from "react";
import { Link } from "react-router-dom";
import BookCard from "../components/BookCard";
import "../css/catalog.css";

function CatalogPage({ books, onToggleRead, onDeleteBook }) {
  const [search, setSearch] = useState("");
  const [selectedGenre, setSelectedGenre] = useState("All");
  const [statusFilter, setStatusFilter] = useState("All");

  // Extract unique genres dynamically
  const genres = ["All", ...new Set(books.map((b) => b.genre || "General"))];

  const filteredBooks = books.filter((book) => {
    const matchesSearch =
      book.title.toLowerCase().includes(search.toLowerCase()) ||
      book.author.toLowerCase().includes(search.toLowerCase());

    const matchesGenre =
      selectedGenre === "All" || book.genre === selectedGenre;

    const matchesStatus =
      statusFilter === "All" ||
      (statusFilter === "Read" && book.isRead) ||
      (statusFilter === "Unread" && !book.isRead);

    return matchesSearch && matchesGenre && matchesStatus;
  });

  return (
    <div className="catalog-page container fade-in">
      {/* Page Header */}
      <div className="catalog-header">
        <div>
          <span className="page-pill">📖 Library Directory</span>
          <h1>My Personal Book Collection</h1>
          <p>
            Browse all added books, filter by genre or reading status, and mark
            completed books with strikethrough formatting.
          </p>
        </div>
        <Link to="/add-book" className="btn-primary">
          + Add New Book
        </Link>
      </div>

      {/* AsuraScans-Inspired Filter Toolbar */}
      <div className="filter-bar">
        <input
          type="text"
          className="filter-search"
          placeholder="🔍 Search by book title or author name..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <div className="filter-controls">
          <select
            value={selectedGenre}
            onChange={(e) => setSelectedGenre(e.target.value)}
            aria-label="Filter by Genre"
          >
            {genres.map((g) => (
              <option key={g} value={g}>
                Genre: {g}
              </option>
            ))}
          </select>

          <div className="status-tabs">
            {["All", "Unread", "Read"].map((tab) => (
              <button
                key={tab}
                type="button"
                className={statusFilter === tab ? "tab-btn active" : "tab-btn"}
                onClick={() => setStatusFilter(tab)}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Results Count */}
      <p className="results-info">
        Showing <strong>{filteredBooks.length}</strong> of{" "}
        <strong>{books.length}</strong> books
      </p>

      {/* Book Cards Grid */}
      {filteredBooks.length === 0 ? (
        <div className="empty-state">
          <h3>No Books Found</h3>
          <p>Try clearing your filters or add a new book to your shelf.</p>
          <Link to="/add-book" className="btn-primary">
            + Add Book Now
          </Link>
        </div>
      ) : (
        <div className="books-grid">
          {filteredBooks.map((book) => (
            <BookCard
              key={book.id}
              book={book}
              onToggleRead={onToggleRead}
              onDeleteBook={onDeleteBook}
            />
          ))}
        </div>
      )}
    </div>
  );
}

export default CatalogPage;
