import  { useState, useEffect } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import HomePage from "./pages/HomePage";
import CatalogPage from "./pages/CatalogPage";
import AddBookPage from "./pages/AddBookPage";
import initialBooks from "./data/initialBooks";

function App() {
  // Load books from localStorage or fall back to initialBooks
  const [books, setBooks] = useState(() => {
    const saved = localStorage.getItem("personal_book_library_v1");
    return saved ? JSON.parse(saved) : initialBooks;
  });

  // Save to localStorage whenever books state changes in JSON FORMAT 
  useEffect(() => {
    localStorage.setItem("personal_book_library_v1", JSON.stringify(books));
  }, [books]);

  // Add a new book to the list
  const handleAddBook = (newBook) => {
    const bookWithId = {
      ...newBook,
      id: Date.now(),
      isRead: false,
      status: "Ongoing"
    };
    setBooks((prevBooks) => [bookWithId, ...prevBooks]);
  };

  // Toggle "Mark as Read" (strikes through title & author)
  const handleToggleRead = (id) => {
    setBooks((prevBooks) =>
      prevBooks.map((book) =>
        book.id === id
          ? {
              ...book,
              isRead: !book.isRead,
              status: !book.isRead ? "Completed" : "Ongoing"
            }
          : book
      )
    );
  };

  // Remove a book from the list
  const handleDeleteBook = (id) => {
    setBooks((prevBooks) => prevBooks.filter((book) => book.id !== id));
  };

  return (
    <Router>
      <div className="app-wrapper">
        <Navbar totalBooks={books.length} readCount={books.filter((b) => b.isRead).length} />

        <main className="main-content">
          <Routes>
            <Route
              path="/"
              element={
                <HomePage
                  books={books}
                  onToggleRead={handleToggleRead}
                  onDeleteBook={handleDeleteBook}
                />
              }
            />
            <Route
              path="/catalog"
              element={
                <CatalogPage
                  books={books}
                  onToggleRead={handleToggleRead}
                  onDeleteBook={handleDeleteBook}
                />
              }
            />
            <Route
              path="/add-book"
              element={<AddBookPage onAddBook={handleAddBook} />}
            />
          </Routes>
        </main>

        <Footer />
      </div>
    </Router>
  );
}

export default App;
