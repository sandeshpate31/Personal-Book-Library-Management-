# Personal Book Library

**Name:** Sandesh Pate  
**Roll No.:** 25  
**Subject:** Full Stack Development  

---

## Project Overview

**Personal Book Library** is a React-based web application that allows users to maintain and manage their personal collection of books. Users can add a book title and author to the library, browse the available books, and mark completed books as read. When a book is marked as read, its title and author are displayed with strikethrough formatting.

The application also provides book details such as genre, rating, number of pages, publication year, cover image, and a short description.

## Assignment Requirement

> Users can add a book title and author to a list. Each list item has a "Mark as Read" button that strikes through the text.

### Requirement Implementation

- Users can enter a **Book Title** and **Author Name** through the Add Book form.
- The added book is displayed in the Personal Book Library.
- Every book card includes a **Mark as Read** button.
- Clicking **Mark as Read** updates the book's reading status and applies strikethrough formatting to the book title and author.
- The button changes to **Undo Read**, allowing the user to reverse the read status.

**The stated assignment requirement has been implemented in the project.**

## Features Implemented

### 1. Home Page
- Displays the Personal Book Library introduction.
- Shows total books, books marked as read, and books yet to read.
- Displays reading progress as a percentage.
- Shows the latest and featured books.
- Provides search by book title, author, or genre.

### 2. Add New Book
- Form to enter book title and author name.
- Select a genre/category.
- Enter rating, total pages, publication year, and a short description.
- Upload a book cover image from the computer.
- Accept a book cover image URL.
- Provides quick preset cover images.
- Displays a live preview of the book card.
- Validates required fields and input values.
- Displays error and success pop-up messages.
- Provides options to view the added book or add another book.

### 3. Book Catalog
- Displays the complete collection of books.
- Search books by title or author.
- Filter books by genre.
- Filter books by All, Read, and Unread status.
- Displays the number of matching books.
- Provides an option to add a new book.

### 4. Mark as Read / Undo Read
- Each book card has a **Mark as Read** button.
- Marking a book as read applies strikethrough formatting to its title and author.
- Reading status changes to Read/Completed.
- The **Undo Read** button changes the book back to unread status.

### 5. Book Management
- Users can delete a book from the collection.
- Book data is stored in browser Local Storage.
- Saved books remain available after refreshing the page in the same browser.

### 6. Navigation and Layout
- Navigation links for Home, All Books, and Add Book.
- Displays total books and read-book count in the navigation bar.
- Reusable components for book cards, navigation bar, and footer.
- Responsive styling for the application.

## Technologies Used

| Technology | Purpose |
|---|---|
| HTML5 | Application page structure |
| CSS3 | Styling, layout, and responsive design |
| JavaScript (ES6+) | Application logic and event handling |
| React JS | Component-based user interface |
| React Hooks | State management using `useState` and `useEffect` |
| React Router DOM | Navigation between application pages |
| Vite | Development server and build tool |
| Browser Local Storage | Saving book collection data |

## Project Folder Structure

```text
library_management/
│
├── public/
│   ├── favicon.svg
│   └── icons.svg
│
├── SCREENSHOT/
│   ├── 01.png
│   ├── 02.png
│   ├── 03.png
│   └── 04.png
│
├── src/
│   ├── components/
│   │   ├── BookCard.jsx
│   │   ├── Footer.jsx
│   │   └── Navbar.jsx
│   │
│   ├── css/
│   │   ├── addbook.css
│   │   ├── bookcard.css
│   │   ├── catalog.css
│   │   ├── footer.css
│   │   ├── global.css
│   │   ├── home.css
│   │   └── navbar.css
│   │
│   ├── data/
│   │   └── initialBooks.js
│   │
│   ├── pages/
│   │   ├── AddBookPage.jsx
│   │   ├── CatalogPage.jsx
│   │   └── HomePage.jsx
│   │
│   ├── App.jsx
│   └── main.jsx
│
├── .gitignore
├── eslint.config.js
├── index.html
├── package.json
├── package-lock.json
├── vite.config.js
└── README.md
```

## Key Implementations

### 1. Adding a Book

- React controlled form fields are used to collect book information.
- Form validation checks the book title, author name, page count, and rating.
- After successful validation, the new book is added to the application state and displayed in the library.
- Book cover images can be selected from the computer or provided through an image URL.

### 2. Mark as Read with Strikethrough

- Each book has an `isRead` property to maintain its reading status.
- The `handleToggleRead()` function updates the selected book's status.
- Conditional CSS classes apply the `strike-text` style to the book title and author when `isRead` is true.
- Users can click **Undo Read** to restore the original display.

### 3. Local Storage

- `useState` manages the book collection.
- `useEffect` saves updated book data to browser Local Storage.
- The application loads previously saved books when it starts.

### 4. Search and Filters

- Search functionality matches book titles and author names.
- Genre filtering displays books from the selected category.
- Reading-status filters separate All, Read, and Unread books.

### 5. Reusable React Components

- `Navbar.jsx` – Application navigation and reading statistics.
- `BookCard.jsx` – Displays book details and reading actions.
- `Footer.jsx` – Application footer.
- Page components separate the Home, Catalog, and Add Book screens.

## Installation and Setup

### Prerequisites

- Node.js installed on your computer.
- npm (included with Node.js).
- Visual Studio Code or another code editor.

### Step 1: Open the Project Folder

```bash
cd library_management
```

### Step 2: Install Dependencies

```bash
npm install
```

### Step 3: Start the Development Server

```bash
npm run dev
```

### Step 4: Open in Browser

Open the local URL displayed in the terminal by Vite (usually `http://localhost:5173/`).

### Optional Commands

Build the production version:

```bash
npm run build
```

Run ESLint:

```bash
npm run lint
```

Preview the production build:

```bash
npm run preview
```

## Application Screenshots

The following screenshots show the implemented Personal Book Library application.

### Screenshot 01

![Personal Book Library - Screenshot 01](SCREENSHOT/01.png)

### Screenshot 02

![Personal Book Library - Screenshot 02](SCREENSHOT/02.png)

### Screenshot 03


![Personal Book Library - Screenshot 04](SCREENSHOT/04.png)

### Screenshot 04

![Personal Book Library - Screenshot 03](SCREENSHOT/03.png)

## GitHub Upload

Run these commands from inside the `library_management` project folder:

```bash
git init
git add .
git commit -m "Add Personal Book Library React project"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/YOUR-REPOSITORY.git
git push -u origin main
```

Replace the remote URL with your own GitHub repository URL. If the repository already has a remote configured, use `git remote set-url origin YOUR-REPOSITORY-URL` instead of adding it again.

**Important:** The `SCREENSHOT` folder must be included in the GitHub repository so that all four images appear in this README. Do not upload the `node_modules` folder; it can be recreated using `npm install`.

---

**Project:** Personal Book Library  
**Developed by:** Sandesh Pate  
**Roll No.:** 25  
**Subject:** Full Stack Development
