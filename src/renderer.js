const { ipcRenderer } = require('electron');

class MarkdownEditor {
    constructor() {
        this.editor = document.getElementById('editor');
        this.preview = document.getElementById('preview');
        this.statusBar = document.getElementById('statusBar');
        this.currentFilePath = null;
        this.isModified = false;
        this.previewVisible = true;

        this.initializeEditor();
        this.initializeEventListeners();
        this.initializeMenuHandlers();
        this.setupSplitter();
        
        // Configure marked for better rendering
        marked.setOptions({
            highlight: function(code, lang) {
                if (lang && hljs.getLanguage(lang)) {
                    return hljs.highlight(code, { language: lang }).value;
                }
                return hljs.highlightAuto(code).value;
            },
            breaks: true,
            gfm: true
        });
    }

    initializeEditor() {
        this.editor.addEventListener('input', () => {
            this.updatePreview();
            this.setModified(true);
            this.updateStatus();
        });

        this.editor.addEventListener('keydown', (e) => {
            // Handle Tab key for indentation
            if (e.key === 'Tab') {
                e.preventDefault();
                const start = this.editor.selectionStart;
                const end = this.editor.selectionEnd;
                const value = this.editor.value;
                
                this.editor.value = value.substring(0, start) + '    ' + value.substring(end);
                this.editor.selectionStart = this.editor.selectionEnd = start + 4;
            }
        });

        // Initial preview update
        this.updatePreview();
    }

    initializeEventListeners() {
        // Toolbar buttons
        document.getElementById('newBtn').addEventListener('click', () => this.newFile());
        document.getElementById('openBtn').addEventListener('click', () => this.openFile());
        document.getElementById('saveBtn').addEventListener('click', () => this.saveFile());
        document.getElementById('togglePreviewBtn').addEventListener('click', () => this.togglePreview());
        
        // Formatting buttons
        document.getElementById('boldBtn').addEventListener('click', () => this.insertMarkdown('**', '**'));
        document.getElementById('italicBtn').addEventListener('click', () => this.insertMarkdown('*', '*'));
        document.getElementById('headerBtn').addEventListener('click', () => this.insertMarkdown('# ', ''));
        document.getElementById('linkBtn').addEventListener('click', () => this.insertMarkdown('[', '](url)'));
        document.getElementById('codeBtn').addEventListener('click', () => this.insertMarkdown('`', '`'));

        // Keyboard shortcuts
        document.addEventListener('keydown', (e) => {
            if (e.ctrlKey || e.metaKey) {
                switch (e.key) {
                    case 'n':
                        e.preventDefault();
                        this.newFile();
                        break;
                    case 'o':
                        e.preventDefault();
                        this.openFile();
                        break;
                    case 's':
                        e.preventDefault();
                        if (e.shiftKey) {
                            this.saveAsFile();
                        } else {
                            this.saveFile();
                        }
                        break;
                    case 'p':
                        e.preventDefault();
                        this.togglePreview();
                        break;
                    case 'b':
                        e.preventDefault();
                        this.insertMarkdown('**', '**');
                        break;
                    case 'i':
                        e.preventDefault();
                        this.insertMarkdown('*', '*');
                        break;
                }
            }
        });
    }

    initializeMenuHandlers() {
        ipcRenderer.on('menu-new-file', () => this.newFile());
        ipcRenderer.on('menu-open-file', (event, data) => {
            this.editor.value = data.content;
            this.currentFilePath = data.filePath;
            this.setModified(false);
            this.updatePreview();
            this.updateStatus();
        });
        ipcRenderer.on('menu-save-file', () => this.saveFile());
        ipcRenderer.on('menu-save-as-file', () => this.saveAsFile());
        ipcRenderer.on('menu-toggle-preview', () => this.togglePreview());
    }

    setupSplitter() {
        const splitter = document.getElementById('splitter');
        const editorContainer = document.getElementById('editorContainer');
        const previewContainer = document.getElementById('previewContainer');
        
        let isResizing = false;

        splitter.addEventListener('mousedown', (e) => {
            isResizing = true;
            document.addEventListener('mousemove', handleMouseMove);
            document.addEventListener('mouseup', handleMouseUp);
            e.preventDefault();
        });

        const handleMouseMove = (e) => {
            if (!isResizing) return;
            
            const containerRect = document.querySelector('.main-content').getBoundingClientRect();
            const newLeftWidth = ((e.clientX - containerRect.left) / containerRect.width) * 100;
            
            if (newLeftWidth > 20 && newLeftWidth < 80) {
                editorContainer.style.flex = `0 0 ${newLeftWidth}%`;
                previewContainer.style.flex = `0 0 ${100 - newLeftWidth - 0.5}%`;
            }
        };

        const handleMouseUp = () => {
            isResizing = false;
            document.removeEventListener('mousemove', handleMouseMove);
            document.removeEventListener('mouseup', handleMouseUp);
        };
    }

    updatePreview() {
        const markdownText = this.editor.value;
        if (markdownText.trim() === '') {
            this.preview.innerHTML = `
                <div class="preview-placeholder">
                    <h2>Preview</h2>
                    <p>Your rendered markdown will appear here...</p>
                </div>
            `;
        } else {
            const html = marked.parse(markdownText);
            this.preview.innerHTML = html;
        }
    }

    insertMarkdown(before, after) {
        const start = this.editor.selectionStart;
        const end = this.editor.selectionEnd;
        const selectedText = this.editor.value.substring(start, end);
        const replacement = before + selectedText + after;
        
        this.editor.value = this.editor.value.substring(0, start) + 
                           replacement + 
                           this.editor.value.substring(end);
        
        // Set cursor position
        const newCursorPos = start + before.length + selectedText.length;
        this.editor.setSelectionRange(newCursorPos, newCursorPos);
        this.editor.focus();
        
        this.updatePreview();
        this.setModified(true);
    }

    newFile() {
        if (this.isModified) {
            const save = confirm('You have unsaved changes. Would you like to save them first?');
            if (save) {
                this.saveFile();
            }
        }
        
        this.editor.value = '';
        this.currentFilePath = null;
        this.setModified(false);
        this.updatePreview();
        this.updateStatus();
        this.editor.focus();
    }

    openFile() {
        // File opening is handled by the main process via menu
        // This method could be extended for drag-and-drop functionality
    }

    async saveFile() {
        const content = this.editor.value;
        const result = await ipcRenderer.invoke('save-file', {
            filePath: this.currentFilePath,
            content: content
        });

        if (result.success) {
            this.currentFilePath = result.filePath;
            this.setModified(false);
            this.updateStatus('File saved successfully');
        } else {
            this.updateStatus('Failed to save file: ' + (result.error || 'Unknown error'));
        }
    }

    async saveAsFile() {
        const content = this.editor.value;
        const result = await ipcRenderer.invoke('save-file', {
            filePath: null,
            content: content
        });

        if (result.success) {
            this.currentFilePath = result.filePath;
            this.setModified(false);
            this.updateStatus('File saved successfully');
        } else {
            this.updateStatus('Failed to save file: ' + (result.error || 'Unknown error'));
        }
    }

    togglePreview() {
        const previewContainer = document.getElementById('previewContainer');
        const splitter = document.getElementById('splitter');
        
        if (this.previewVisible) {
            previewContainer.style.display = 'none';
            splitter.style.display = 'none';
            document.getElementById('editorContainer').style.flex = '1';
        } else {
            previewContainer.style.display = 'flex';
            splitter.style.display = 'block';
            document.getElementById('editorContainer').style.flex = '0 0 50%';
            document.getElementById('previewContainer').style.flex = '0 0 49.5%';
        }
        
        this.previewVisible = !this.previewVisible;
    }

    setModified(modified) {
        this.isModified = modified;
        document.title = `Markdown Editor${this.currentFilePath ? ' - ' + this.currentFilePath : ''}${modified ? ' *' : ''}`;
    }

    updateStatus(message = null) {
        if (message) {
            this.statusBar.textContent = message;
            setTimeout(() => {
                this.updateStatus();
            }, 3000);
        } else {
            const lines = this.editor.value.split('\n').length;
            const chars = this.editor.value.length;
            const words = this.editor.value.trim().split(/\s+/).filter(word => word.length > 0).length;
            
            this.statusBar.textContent = `Lines: ${lines} | Words: ${words} | Characters: ${chars}${this.currentFilePath ? ` | ${this.currentFilePath}` : ''}`;
        }
    }
}

// Initialize the editor when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    new MarkdownEditor();
});