# WARP.md

This file provides guidance to WARP (warp.dev) when working with code in this repository.

## Development Commands

### Setup and Development
```bash
# Install dependencies
npm install

# Run in development mode
npm run dev

# Start the application (same as dev)
npm start
```

### Building and Distribution
```bash
# Build for current platform
npm run build

# Build for specific platforms
npm run build-win     # Windows
npm run build-mac     # macOS  
npm run build-linux   # Linux

# Build without publishing
npm run dist
```

Built applications are output to the `dist/` directory.

## Architecture Overview

This is an Electron-based cross-platform markdown editor with a split-pane interface featuring live preview.

### Core Architecture

**Main Process (`src/main.js`)**
- Handles application lifecycle and window management
- Creates native menu system with keyboard shortcuts
- Manages file I/O operations through dialog APIs
- Uses IPC communication to coordinate with renderer process

**Renderer Process (`src/renderer.js`)**
- Implements the `MarkdownEditor` class that manages the entire UI
- Handles real-time markdown parsing using the `marked` library
- Manages editor state including file path tracking and modification status
- Implements resizable split-pane interface between editor and preview
- Provides toolbar functionality and keyboard shortcut handling

**UI Components (`src/index.html`, `src/styles.css`)**
- Split-pane layout: editor (left) with textarea, preview (right) with rendered HTML
- Resizable splitter between panes with drag functionality
- Top toolbar with file operations and formatting buttons
- Bottom status bar showing document statistics
- GitHub-flavored markdown styling for preview pane

### Key Technical Details

**IPC Communication Pattern:**
- Main process sends menu events to renderer via `webContents.send()`
- Renderer process handles file operations via `ipcRenderer.invoke()` for async operations
- File save/load operations are coordinated between processes

**Live Preview System:**
- Uses `marked.js` for markdown-to-HTML conversion
- Syntax highlighting via `highlight.js` for code blocks
- Real-time updates on editor input events
- Configures marked with GitHub Flavored Markdown (GFM) support

**State Management:**
- Editor tracks current file path, modification state, and preview visibility
- Document title updates to reflect file name and modification status
- Status bar displays live word/character/line counts

**UI Architecture:**
- Flexbox-based responsive layout
- Resizable panes using mouse drag events
- CSS custom properties for consistent theming
- System font stacks for cross-platform consistency

### File Organization
```
src/
├── main.js       # Electron main process & menu system
├── renderer.js   # Editor logic & UI management (MarkdownEditor class)
├── index.html    # Split-pane UI structure
└── styles.css    # Complete styling & layout
```

## Development Notes

### Key Dependencies
- **Electron 27.x**: Desktop application framework
- **marked 9.x**: Markdown parsing and HTML generation
- **highlight.js 11.x**: Code syntax highlighting
- **electron-builder**: Cross-platform packaging

### Security Configuration
The app uses `nodeIntegration: true` and `contextIsolation: false` for direct Node.js access in the renderer process. This is appropriate for a local desktop application but would need security hardening for web-based usage.

### Keyboard Shortcuts
All major operations support standard keyboard shortcuts (Ctrl/Cmd+N/O/S, etc.) implemented both in the native menu system and in the renderer process event handlers.