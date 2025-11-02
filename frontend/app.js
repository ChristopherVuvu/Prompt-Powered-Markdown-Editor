class MarkdownEditor {
    constructor() {
        this.currentDocumentId = null;
        this.initializeEventListeners();
    }

    initializeEventListeners() {
        const markdownInput = document.getElementById('markdownInput');
        const saveBtn = document.getElementById('saveBtn');
        const newDocBtn = document.getElementById('newDocBtn');
        
        markdownInput.addEventListener('input', () => this.updatePreview());
        saveBtn.addEventListener('click', () => this.saveDocument());
        newDocBtn.addEventListener('click', () => this.newDocument());
        
        this.loadDocuments();
    }

    updatePreview() {
        const markdown = document.getElementById('markdownInput').value;
        const preview = document.getElementById('preview');
        
        // Simple Markdown to HTML conversion
        const html = markdown
            .replace(/^### (.*$)/gim, '<h3>$1</h3>')
            .replace(/^## (.*$)/gim, '<h2>$1</h2>')
            .replace(/^# (.*$)/gim, '<h1>$1</h1>')
            .replace(/\*\*(.*)\*\*/gim, '<strong>$1</strong>')
            .replace(/\*(.*)\*/gim, '<em>$1</em>')
            .replace(/\n/g, '<br>');
        
        preview.innerHTML = html;
    }

    async saveDocument() {
        const title = document.getElementById('docTitle').value || 'Untitled';
        const content = document.getElementById('markdownInput').value;
        
        const response = await fetch('http://localhost:4567/api/document', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ title, content })
        });
        
        const result = await response.json();
        if (result.success) {
            this.currentDocumentId = result.id;
            alert('Document saved successfully!');
            this.loadDocuments();
        }
    }

    async loadDocuments() {
        const response = await fetch('http://localhost:4567/api/documents');
        const documents = await response.json();
        
        const documentsList = document.getElementById('documentsList');
        documentsList.innerHTML = '';
        
        documents.forEach(doc => {
            const li = document.createElement('li');
            li.textContent = doc.title;
            li.addEventListener('click', () => this.loadDocument(doc.id));
            documentsList.appendChild(li);
        });
    }

    async loadDocument(id) {
        const response = await fetch(`http://localhost:4567/api/document/${id}`);
        const document = await response.json();
        
        document.getElementById('docTitle').value = document.title;
        document.getElementById('markdownInput').value = document.content;
        this.currentDocumentId = id;
        this.updatePreview();
    }

    newDocument() {
        document.getElementById('docTitle').value = '';
        document.getElementById('markdownInput').value = '';
        this.currentDocumentId = null;
        this.updatePreview();
    }
}

// Initialize the editor when the page loads
document.addEventListener('DOMContentLoaded', () => {
    new MarkdownEditor();
});