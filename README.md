# Markdown Editor

A modern, cross-platform markdown editor built with Electron that works on Windows, macOS, and Linux. Features a clean interface with live preview, syntax highlighting, and essential markdown editing tools.

## Features

- 📝 **Live Preview**: See your markdown rendered in real-time
- 🎨 **Syntax Highlighting**: Code blocks with language-specific highlighting
- ✨ **Clean Interface**: Distraction-free editing environment
- 📱 **Responsive Design**: Works well on different screen sizes
- 🌙 **Dark Mode Support**: Automatically adapts to system theme preferences
- ⌨️ **Keyboard Shortcuts**: Quick access to common formatting options
- 📁 **File Operations**: Open, save, and manage markdown files
- 🪟 **Resizable Panels**: Adjustable editor and preview panes
- 🔧 **Cross-Platform**: Works on Windows, macOS, and Linux

## Screenshots

The editor features a split-pane interface with:
- Left side: Markdown editor with monospace font
- Right side: Live preview with GitHub-flavored styling
- Top toolbar: Quick access buttons for common operations
- Bottom status bar: Document statistics and file information

## Installation

### Prerequisites

- Node.js (version 16 or higher)
- npm or yarn package manager

### Development Setup

1. **Clone or download the project**
   ```bash
   git clone <repository-url>
   cd markdown-editor
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Run in development mode**
   ```bash
   npm run dev
   ```

### Building for Production

To create distributable packages for different platforms:

```bash
# Build for current platform
npm run build

# Build for specific platforms
npm run build-win    # Windows
npm run build-mac    # macOS
npm run build-linux  # Linux
```

Built applications will be available in the `dist/` directory.

## Usage

### Basic Editing

- Start typing markdown in the left editor pane
- See live preview on the right side
- Use the toolbar buttons for quick formatting
- Toggle preview visibility with the eye icon

### Keyboard Shortcuts

| Shortcut | Action |
|----------|--------|
| `Ctrl+N` | New file |
| `Ctrl+O` | Open file |
| `Ctrl+S` | Save file |
| `Ctrl+Shift+S` | Save as |
| `Ctrl+P` | Toggle preview |
| `Ctrl+B` | Bold text |
| `Ctrl+I` | Italic text |
| `Tab` | Insert 4 spaces (in editor) |

### File Operations

- **New**: Create a new document
- **Open**: Load markdown files (.md, .markdown, .txt)
- **Save**: Save current document
- **Save As**: Save with a new filename or location

### Formatting Tools

Use the toolbar buttons or keyboard shortcuts to:
- Apply **bold** and *italic* formatting
- Create headers (# H1, ## H2, etc.)
- Insert links and code snippets
- Access common markdown syntax quickly

## Project Structure

```
markdown-editor/
├── src/
│   ├── main.js         # Electron main process
│   ├── renderer.js     # Editor logic and UI handling
│   ├── index.html      # Main application window
│   └── styles.css      # Styling and themes
├── assets/             # Icons and images
├── docs/              # Documentation
├── package.json       # Dependencies and scripts
├── .gitignore        # Git ignore rules
└── README.md         # This file
```

## Technologies Used

- **Electron**: Cross-platform desktop application framework
- **Marked**: Fast markdown parser and compiler
- **Highlight.js**: Syntax highlighting for code blocks
- **HTML/CSS/JavaScript**: Core web technologies

## Customization

### Themes

The editor supports both light and dark themes that automatically adapt to your system preferences. You can customize the appearance by modifying `src/styles.css`.

### Adding Features

The modular structure makes it easy to extend functionality:
- Edit `src/renderer.js` for new editor features
- Modify `src/main.js` for menu items and file operations
- Update `src/styles.css` for visual changes

## Troubleshooting

### Common Issues

1. **Application won't start**: Make sure all dependencies are installed (`npm install`)
2. **Build fails**: Check that you have the latest version of electron-builder
3. **Files won't save**: Verify write permissions in the target directory

### Getting Help

- Check the [Electron documentation](https://electronjs.org/docs)
- Review the [Marked parser docs](https://marked.js.org/)
- Look at the project's issue tracker for known problems

## Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

This project is licensed under the MIT License - see the LICENSE file for details.

## Acknowledgments

- [Electron](https://electronjs.org/) for the cross-platform framework
- [Marked](https://marked.js.org/) for markdown parsing
- [Highlight.js](https://highlightjs.org/) for code syntax highlighting
- GitHub's markdown styling for the preview theme