import "../css/bookcard.css";

function BookCard({ book, onToggleRead, onDeleteBook }) {
  if (!book) return null;

  const fallbackImg =
    "https://images.unsplash.com/photo-1543002588-bfa74002ed7e?auto=format&fit=crop&w=500&q=80";

  return (
    <article className={`asura-book-card ${book.isRead ? "is-read" : ""}`}>
      <div className="card-poster">
        <img
          src={book.cover || fallbackImg}
          alt={book.title}
          onError={(e) => {
            e.target.onerror = null;
            e.target.src = fallbackImg;
          }}
        />
        <span className="badge-genre">{book.genre || "General"}</span>
        <span className={`badge-status ${book.isRead ? "completed" : "ongoing"}`}>
          {book.isRead ? "✓ Read" : "Reading"}
        </span>
        <div className="poster-overlay">
          <span className="rating-pill">⭐ {book.rating || "4.5"}</span>
          <span className="pages-pill">{book.pages || 250} Pages</span>
        </div>
      </div>

      <div className="card-body">
        <h3 className={`book-title ${book.isRead ? "strike-text" : ""}`}>
          {book.title}
        </h3>
        <p className={`book-author ${book.isRead ? "strike-text" : ""}`}>
          By <span>{book.author}</span>
        </p>

        <div className="book-meta-row">
          <span>📅 {book.year || "2024"}</span>
          <span>•</span>
          <span>{book.isRead ? "Completed" : "In Shelf"}</span>
        </div>

        {book.description && <p className="book-desc">{book.description}</p>}

        <div className="card-actions">
          <button
            type="button"
            onClick={() => onToggleRead(book.id)}
            className={`btn-mark-read ${book.isRead ? "active-read" : ""}`}
          >
            {book.isRead ? "↩ Undo Read" : "✓ Mark as Read"}
          </button>

          {onDeleteBook && (
            <button
              type="button"
              onClick={() => onDeleteBook(book.id)}
              className="btn-delete"
              title="Remove Book"
            >
              🗑
            </button>
          )}
        </div>
      </div>
    </article>
  );
}

export default BookCard;