# 📚 BookHaven - Digital Library Management

A modern, responsive bookstore web application built with vanilla HTML, CSS, and JavaScript. This project demonstrates client-side development fundamentals including DOM manipulation, API integration, and responsive design.

![BookHaven Demo](https://img.shields.io/badge/Status-Complete-success)
![HTML](https://img.shields.io/badge/HTML-5-orange)
![CSS](https://img.shields.io/badge/CSS-3-blue)
![JavaScript](https://img.shields.io/badge/JavaScript-ES6+-yellow)

## 🌟 Features

### Core Functionality
- ✅ **Add Books** - Add new books with title and author
- ✅ **View Library** - Display all books in a beautiful grid layout
- ✅ **Delete Books** - Remove books with confirmation modal
- ✅ **Live Search** - Filter books by title or author in real-time
- ✅ **Book Counter** - Real-time count of total books in library

### Enhanced User Experience
- 🎨 **Modern UI Design** - Beautiful gradient background with glass-morphism effects
- 📱 **Fully Responsive** - Optimized for desktop, tablet, and mobile devices
- ⚡ **Loading States** - Professional loading spinners during API calls
- 🚨 **Toast Notifications** - User feedback for all actions (success/error messages)
- 💾 **Offline Support** - localStorage fallback when API is unavailable
- 🗑️ **Safe Deletion** - Confirmation modal prevents accidental deletions
- ⌨️ **Keyboard Shortcuts** - Enhanced accessibility with keyboard navigation

### Technical Features
- 🛡️ **Input Validation** - Client-side form validation with error handling
- 🔒 **XSS Protection** - HTML escaping for user input
- 🎯 **Error Handling** - Comprehensive error handling for API failures
- 📊 **State Management** - Efficient local state management
- 🎪 **Smooth Animations** - CSS transitions and keyframe animations

## 🛠️ Technologies Used

- **HTML5** - Semantic markup and accessibility
- **CSS3** - Modern styling with Grid, Flexbox, and animations
- **JavaScript (ES6+)** - Vanilla JS with async/await, modules, and DOM manipulation
- **Font Awesome** - Icon library for enhanced UI
- **BookStore API** - RESTful API for data persistence

## 📁 Project Structure

```
bookstore-project/
│
├── index.html          # Main HTML structure
├── style.css           # All styling and responsive design
├── index.js            # JavaScript functionality and API integration
└── README.md           # Project documentation
```

## 🚀 Getting Started

### Prerequisites
- Modern web browser (Chrome, Firefox, Safari, Edge)
- Internet connection for API access
- Code editor (VS Code recommended)
- Live Server extension (recommended for development)

### Installation

1. **Clone the repository**
   ```bash
   git clone [your-repository-url]
   cd bookstore-project
   ```

2. **Set up the files**
   - Ensure all three files (`index.html`, `style.css`, `index.js`) are in the same directory
   - No additional dependencies or build process required

3. **Run the application**
   - **Option 1**: Open `index.html` directly in your web browser
   - **Option 2**: Use Live Server in VS Code for hot reload during development
   - **Option 3**: Serve from a local server (recommended for development)

4. **Start using the app**
   - Add your first book using the form
   - Search through your library
   - Enjoy the beautiful interface!

## 📖 Usage Guide

### Adding Books
1. Fill in the "Book Title" field
2. Enter the "Author" name
3. Click "Add Book" or press Enter
4. Book will appear in your library grid

### Searching Books
- Use the search bar in the header
- Search by title or author name
- Results filter in real-time as you type
- Use `Ctrl+/` (or `Cmd+/` on Mac) to focus the search bar

### Deleting Books
1. Click the red "Delete" button on any book card
2. Confirm deletion in the modal popup
3. Book will be permanently removed

### Keyboard Shortcuts
- `Escape` - Close any open modal
- `Ctrl+/` or `Cmd+/` - Focus search bar
- `Enter` - Submit form when focused on input fields

## 🔌 API Integratio
