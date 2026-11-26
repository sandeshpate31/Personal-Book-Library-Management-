import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../css/addbook.css";

const PRESET_COVERS = [
  {
    label: "Classic Book",
    url: "https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?auto=format&fit=crop&w=500&q=80"
  },
  {
    label: "Tech & Coding",
    url: "https://images.unsplash.com/photo-1532012197267-da84d127e765?auto=format&fit=crop&w=500&q=80"
  },
  {
    label: "Novel & Fiction",
    url: "https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?auto=format&fit=crop&w=500&q=80"
  },
  {
    label: "Study & Notes",
    url: "https://images.unsplash.com/photo-1495446815901-a7297e633e8d?auto=format&fit=crop&w=500&q=80"
  }
];

function AddBookPage({ onAddBook }) {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    title: "",
    author: "",
    cover: PRESET_COVERS[0].url,
    genre: "Programming",
    rating: "4.8",
    pages: "300",
    year: "2025",
    description: ""
  });

  const [uploadedImage, setUploadedImage] = useState("");
  const [uploadedFileName, setUploadedFileName] = useState("");
  const [errorPopup, setErrorPopup] = useState("");
  const [successPopup, setSuccessPopup] = useState(null);

  const handleChange = (e) => {
    const { name, value } = e.target;
    if (errorPopup) setErrorPopup("");
    setFormData((prev) => ({
      ...prev,
      [name]: value
    }));
  };

  // Laptop se local image file select aur read karne ka function
  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    if (!file.type.startsWith("image/")) {
      setErrorPopup("Invalid file type! Please select a JPG, PNG, or WEBP image.");
      return;
    }

    if (file.size > 2.5 * 1024 * 1024) {
      setErrorPopup("Image is too large! Please choose an image under 2.5 MB.");
      return;
    }

    setErrorPopup("");
    setUploadedFileName(file.name);

    const reader = new FileReader();
    reader.onloadend = () => {
      setUploadedImage(reader.result);
    };
    reader.readAsDataURL(file);
  };

  const handleClearUploadedImage = () => {
    setUploadedImage("");
    setUploadedFileName("");
  };

  const activeCover =
    uploadedImage || formData.cover.trim() || PRESET_COVERS[0].url;

  const handleSubmit = (e) => {
    e.preventDefault();

    // Validation checks with Error Pop-up
    if (!formData.title.trim()) {
      setErrorPopup("Book Title is required! Please enter the book name.");
      return;
    }
    if (!formData.author.trim()) {
      setErrorPopup("Author Name is required! Please enter the author's name.");
      return;
    }
    if (Number(formData.pages) <= 0) {
      setErrorPopup("Total Pages must be greater than 0.");
      return;
    }
    if (Number(formData.rating) < 1 || Number(formData.rating) > 5) {
      setErrorPopup("Rating must be between 1.0 and 5.0.");
      return;
    }

    const newBookData = {
      title: formData.title.trim(),
      author: formData.author.trim(),
      cover: activeCover,
      genre: formData.genre,
      rating: formData.rating || "4.5",
      pages: Number(formData.pages) || 250,
      year: formData.year || "2025",
      description:
        formData.description.trim() ||
        `Added to Personal Book Library by ${formData.author.trim()}.`
    };

    onAddBook(newBookData);
    setErrorPopup("");

    // Show Success Pop-up Modal
    setSuccessPopup({
      title: newBookData.title,
      author: newBookData.author,
      cover: newBookData.cover
    });

    // Reset form for next entry
    setFormData({
      title: "",
      author: "",
      cover: PRESET_COVERS[0].url,
      genre: "Programming",
      rating: "4.8",
      pages: "300",
      year: "2025",
      description: ""
    });
    setUploadedImage("");
    setUploadedFileName("");
  };

  return (
    <div className="add-book-page container fade-in">
      {/* ERROR POP-UP MODAL */}
      {errorPopup && (
        <div className="modal-backdrop" onClick={() => setErrorPopup("")}>
          <div
            className="popup-modal error-modal"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="popup-icon error-icon">⚠️</div>
            <h3>Invalid Entry</h3>
            <p>{errorPopup}</p>
            <button
              type="button"
              className="btn-error-close"
              onClick={() => setErrorPopup("")}
            >
              Got It, Fix Now
            </button>
          </div>
        </div>
      )}

      {/* SUCCESS POP-UP MODAL */}
      {successPopup && (
        <div className="modal-backdrop">
          <div className="popup-modal success-modal">
            <div className="popup-icon success-icon">✓</div>
            <h3>Book Added Successfully!</h3>
            <p>
              <strong>"{successPopup.title}"</strong> by{" "}
              <span>{successPopup.author}</span> has been saved to your
              Personal Book Library.
            </p>
            <div className="popup-actions">
              <button
                type="button"
                className="btn-primary"
                onClick={() => navigate("/catalog")}
              >
                📖 View in Library
              </button>
              <button
                type="button"
                className="btn-secondary"
                onClick={() => setSuccessPopup(null)}
              >
                + Add Another Book
              </button>
            </div>
          </div>
        </div>
      )}

      <div className="add-header">
        <span className="page-pill">✍️ Add Entry</span>
        <h1>Add a New Book to Library</h1>
        <p>
          Fill in the book title, author, upload a cover image from your laptop
          (or paste a URL), and add attributes below.
        </p>
      </div>

      <div className="add-layout">
        {/* Form Section (noValidate taaki custom Error Pop-up trigger ho) */}
        <form className="book-form-card" onSubmit={handleSubmit} noValidate>
          <div className="form-row">
            <div className="form-group">
              <label htmlFor="title">Book Title *</label>
              <input
                id="title"
                name="title"
                type="text"
                placeholder="e.g. Introduction to Algorithms"
                value={formData.title}
                onChange={handleChange}
              />
            </div>

            <div className="form-group">
              <label htmlFor="author">Author Name *</label>
              <input
                id="author"
                name="author"
                type="text"
                placeholder="e.g. Thomas H. Cormen"
                value={formData.author}
                onChange={handleChange}
              />
            </div>
          </div>

          {/* Laptop se Image Upload Karne ka Option */}
          <div className="form-group">
            <label htmlFor="coverFile">
              Upload Cover Image from Laptop (JPG, PNG, WEBP)
            </label>
            <div className="file-upload-box">
              <input
                id="coverFile"
                type="file"
                accept="image/*"
                onChange={handleImageUpload}
                className="file-input-hidden"
              />
              <label htmlFor="coverFile" className="file-upload-btn">
                📁 Choose Image from Laptop
              </label>
              <span className="file-name-text">
                {uploadedFileName
                  ? `Selected: ${uploadedFileName}`
                  : "No local file chosen (or use URL / Presets below)"}
              </span>
              {uploadedImage && (
                <button
                  type="button"
                  onClick={handleClearUploadedImage}
                  className="preset-chip"
                  style={{
                    background: "#fee2e2",
                    color: "#dc2626",
                    borderColor: "#fecaca"
                  }}
                >
                  ✕ Remove
                </button>
              )}
            </div>
          </div>

          {/* Image URL + Quick Presets */}
          <div className="form-group">
            <label htmlFor="cover">Or Paste Book Cover Image URL</label>
            <input
              id="cover"
              name="cover"
              type="text"
              placeholder="https://example.com/book-cover.jpg"
              value={uploadedImage ? "" : formData.cover}
              onChange={handleChange}
              disabled={Boolean(uploadedImage)}
            />
            <div className="preset-row">
              <span>Quick Cover Presets:</span>
              {PRESET_COVERS.map((item) => (
                <button
                  key={item.label}
                  type="button"
                  className="preset-chip"
                  onClick={() => {
                    if (!uploadedImage) {
                      setFormData((prev) => ({ ...prev, cover: item.url }));
                    }
                  }}
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>

          <div className="form-row three-col">
            <div className="form-group">
              <label htmlFor="genre">Genre / Category</label>
              <select
                id="genre"
                name="genre"
                value={formData.genre}
                onChange={handleChange}
              >
                <option value="Programming">Programming</option>
                <option value="Database & AI">Database &amp; AI</option>
                <option value="Self-Help">Self-Help</option>
                <option value="Fiction">Fiction</option>
                <option value="Technology">Technology</option>
                <option value="Productivity">Productivity</option>
                <option value="Academic">Academic</option>
              </select>
            </div>

            <div className="form-group">
              <label htmlFor="rating">Rating (1 - 5)</label>
              <input
                id="rating"
                name="rating"
                type="number"
                step="0.1"
                min="1"
                max="5"
                value={formData.rating}
                onChange={handleChange}
              />
            </div>

            <div className="form-group">
              <label htmlFor="pages">Total Pages</label>
              <input
                id="pages"
                name="pages"
                type="number"
                min="1"
                value={formData.pages}
                onChange={handleChange}
              />
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label htmlFor="year">Publication Year</label>
              <input
                id="year"
                name="year"
                type="text"
                placeholder="2025"
                value={formData.year}
                onChange={handleChange}
              />
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="description">Short Summary / Notes</label>
            <textarea
              id="description"
              name="description"
              rows="3"
              placeholder="Write a brief summary or why you want to read this book..."
              value={formData.description}
              onChange={handleChange}
            ></textarea>
          </div>

          <div className="form-actions">
            <button type="submit" className="btn-primary">
              ✓ Save Book to Library
            </button>
            <button
              type="button"
              className="btn-secondary"
              onClick={() => navigate("/catalog")}
            >
              Cancel
            </button>
          </div>
        </form>

        {/* Live Card Preview */}
        <div className="preview-panel">
          <h3>👀 Live Card Preview</h3>
          <div className="preview-card">
            <div className="preview-img-wrap">
              <img
                src={activeCover}
                alt="Book Cover Preview"
                onError={(e) => {
                  e.target.onerror = null;
                  e.target.src = PRESET_COVERS[0].url;
                }}
              />
              <span className="badge-genre">{formData.genre}</span>
              <span className="badge-status ongoing">Reading</span>
            </div>
            <div className="preview-info">
              <h4>{formData.title || "Book Title Appears Here"}</h4>
              <p className="preview-author">
                By {formData.author || "Author Name"}
              </p>
              <div className="preview-tags">
                <span>⭐ {formData.rating || "4.8"}</span>
                <span>•</span>
                <span>{formData.pages || "300"} Pages</span>
                <span>•</span>
                <span>{formData.year || "2025"}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default AddBookPage;