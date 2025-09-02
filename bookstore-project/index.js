// ================================
// BOOKHAVEN - DIGITAL LIBRARY APP
// ================================

// API Configuration
const API_URL = "https://bookstore-api-six.vercel.app";

// Fetch Books
const fetchBooks = async () => {
  try {
    showLoading();
    console.log("Fetching books from API:", `${API_URL}/books`); // Debugging log

    const response = await fetch(`${API_URL}/books`);
    console.log("Response status:", response.status); // Log response status

    if (!response.ok) {
      const errorText = await response.text(); // Get error details from the response
      throw new Error(`Failed to fetch books: ${response.status} - ${errorText}`);
    }

    const books = await response.json();
    console.log("Fetched books:", books); // Log fetched books
    renderBooks(books);
  } catch (error) {
    console.error("Error fetching books:", error.message); // Log error details
    showToast("Failed to fetch books. Please try again later.", "error");
  } finally {
    hideLoading();
  }
};

// Render Books
const renderBooks = (books) => {
  const booksContainer = document.getElementById("books-container");
  booksContainer.innerHTML = ""; // Clear existing books

  if (books.length === 0) {
    booksContainer.innerHTML = "<p>No books available.</p>";
    return;
  }

  books.forEach((book) => {
    const bookElement = document.createElement("div");
    bookElement.classList.add("book-item", "p-4", "border", "rounded", "mb-4", "shadow");

    bookElement.innerHTML = `
      <h3 class="text-lg font-bold">${book.title}</h3>
      <p class="text-sm text-gray-600">Author: ${book.author}</p>
      <button class="delete-btn bg-red-500 text-white px-4 py-2 rounded mt-2" data-id="${book.id}">
        Delete
      </button>
    `;

    booksContainer.appendChild(bookElement);
  });

  // Attach delete event listeners
  document.querySelectorAll(".delete-btn").forEach((button) => {
    button.addEventListener("click", (e) => {
      const bookId = e.target.getAttribute("data-id");
      deleteBook(bookId);
    });
  });
};

// Add Book
const addBook = async (book) => {
  try {
    const response = await fetch(`${API_URL}/books`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(book),
    });

    if (!response.ok) throw new Error("Failed to add book");

    showToast("Book added successfully!", "success");
    fetchBooks(); // Refresh the book list
  } catch (error) {
    console.error("Error adding book:", error);
    showToast("Failed to add book", "error");
  }
};

// Delete Book
const deleteBook = async (id) => {
  try {
    const response = await fetch(`${API_URL}/books/${id}`, {
      method: "DELETE",
    });

    if (!response.ok) throw new Error("Failed to delete book");

    showToast("Book deleted successfully!", "success");
    fetchBooks(); // Refresh the book list
  } catch (error) {
    console.error("Error deleting book:", error);
    showToast("Failed to delete book", "error");
  }
};

// Form Submission Handler
document.getElementById("book-form").addEventListener("submit", (e) => {
  e.preventDefault();
  const title = document.getElementById("book-title").value;
  const author = document.getElementById("book-author").value;

  if (!title || !author) {
    showToast("Please fill in all fields", "error");
    return;
  }

  addBook({ title, author });
  e.target.reset(); // Clear the form
});

// Utility Functions
const showLoading = () => {
  document.getElementById("loading").classList.remove("hidden");
};

const hideLoading = () => {
  document.getElementById("loading").classList.add("hidden");
};

const showToast = (message, type = "info") => {
  const toast = document.createElement("div");
  toast.textContent = message;
  toast.className = `toast ${type === "success" ? "toast-success" : "toast-error"}`;
  document.body.appendChild(toast);

  setTimeout(() => {
    toast.remove();
  }, 3000);
};

// Initialize the App
fetchBooks();
