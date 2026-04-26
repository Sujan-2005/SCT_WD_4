# TaskFlow - Modern To-Do App

A clean, modern, and fully functional to-do application built with vanilla HTML, CSS, and JavaScript. TaskFlow helps you stay organized with an intuitive interface, smart filtering, due dates, and persistent local storage.

![TaskFlow Screenshot](https://via.placeholder.com/800x500/171e19/ffffff?text=TaskFlow+App)

## Features

- **Add Tasks** - Quickly create tasks with optional due dates and times
- **Smart Filtering** - View All, Pending, or Completed tasks with live counters
- **Edit Tasks** - Update task names and due dates through a sleek modal
- **Complete Tasks** - Mark tasks as done with a single click; toggle back if needed
- **Delete Tasks** - Remove tasks with a smooth slide-out animation
- **Due Date Display** - Smart formatting shows "Today at 3:00 PM" or "Dec 25 at 10:00 AM"
- **Persistent Storage** - All tasks are saved to browser's localStorage
- **Keyboard Shortcuts** - Press Enter to add/save, Escape to close modal
- **Responsive Design** - Works seamlessly on desktop, tablet, and mobile devices
- **Accessibility** - ARIA labels, keyboard navigation, and focus management
- **Modern UI** - Smooth animations, hover effects, and a polished color palette

## Tech Stack

- **HTML5** - Semantic markup
- **CSS3** - Custom properties, Flexbox, animations, responsive queries
- **Vanilla JavaScript** - Modular code, event delegation, DOM manipulation
- **localStorage API** - Client-side data persistence
- **Font Awesome** - Icons
- **Google Fonts** - Inter & Poppins typography

## File Structure

```
to_do_app/
├── index.html      # Main HTML structure
├── style.css       # All styles and animations
├── script.js       # Application logic and state management
└── README.md       # Project documentation
```

## Getting Started

No build tools or dependencies required! Simply open the HTML file in any modern browser.

### Option 1: Direct Open
1. Download or clone the repository
2. Double-click `index.html` to open in your default browser

### Option 2: Local Server (Recommended)
```bash
# Using Python 3
python -m http.server 8000

# Using Node.js (npx)
npx serve .

# Using VS Code Live Server extension
# Right-click index.html → "Open with Live Server"
```
Then visit `http://localhost:8000`

## Usage

1. **Adding a Task**
   - Type your task in the input field
   - Optionally select a due date/time
   - Click "Add" or press Enter

2. **Managing Tasks**
   - Click the checkbox or check button to mark complete
   - Click the pen icon to edit a task
   - Click the trash icon to delete a task

3. **Filtering**
   - Use the tab buttons to switch between All, Pending, and Completed views
   - Counters update automatically

4. **Keyboard Shortcuts**
   - `Enter` - Add task / Save edit
   - `Escape` - Close edit modal
   - `Paste` - Automatically focuses input when pasting text

## Browser Compatibility

- Chrome 80+
- Firefox 75+
- Safari 13+
- Edge 80+

## Customization

The app uses CSS custom properties for easy theming. Edit the `:root` variables in `style.css`:

```css
:root {
    --primary: #171e19;      /* Main color */
    --accent: #ca0013;       /* Error/alert color */
    --background: #eeebe3;   /* Page background */
    --sage-light: #d4ddd6;   /* Borders */
    /* ... more variables */
}
```

## License

This project is open source and available under the [MIT License](LICENSE).

---

Built with care using vanilla web technologies. No frameworks, no dependencies, just clean code.

