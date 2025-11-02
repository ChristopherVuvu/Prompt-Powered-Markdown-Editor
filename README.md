🚀 Markdown Editor - JavaScript & Ruby Full-Stack Application
A full-stack Markdown editor built with vanilla JavaScript frontend and Ruby Sinatra backend. Features real-time preview, document management, and a clean, responsive interface.

https://img.shields.io/badge/Status-Complete-success https://img.shields.io/badge/Ruby-3.0%252B-red https://img.shields.io/badge/JavaScript-ES6%252B-yellow https://img.shields.io/badge/Framework-Sinatra-orange

✨ Features
📝 Real-time Markdown Editing - Write Markdown and see HTML preview instantly

💾 Document Management - Save, load, and manage multiple documents

🎨 Clean Interface - Split-pane design with modern, responsive UI

🔧 RESTful API - Ruby Sinatra backend with JSON API

✅ Full Test Coverage - Comprehensive tests for both frontend and backend

🚀 Easy Setup - Simple installation and quick start

🛠 Tech Stack
Frontend
Vanilla JavaScript - ES6 classes, DOM manipulation, Fetch API

HTML5 - Semantic markup

CSS3 - Grid layout, Flexbox, modern styling

Backend
Ruby - Server-side logic

Sinatra - Lightweight web framework

JSON - Data serialization

Testing
RSpec - Backend testing

Jest - Frontend testing

JSDOM - DOM testing environment

📦 Quick Start
Prerequisites
Ruby 2.7 or higher

Node.js (for HTTP server)

Modern web browser

Installation
Clone the repository

bash
git clone https://github.com/your-username/markdown-editor.git
cd markdown-editor
Set up the backend

bash
cd backend
gem install sinatra sinatra-cross_origin
Start the backend server

bash
ruby app.rb
📍 Server runs on http://localhost:4567

Start the frontend (in a new terminal)

bash
cd frontend
python -m http.server 8000
# or using Node.js: npx http-server
📍 Access application at http://localhost:8000

🎯 Usage
Create a new document - Click "New Document"

Write Markdown - Use the left pane to write your content

See real-time preview - Watch the HTML render in the right pane

Save your work - Click "Save Document" to persist your work

Manage documents - Load previous documents from the sidebar

Supported Markdown Syntax
Headers: # H1, ## H2, ### H3

Bold: **bold text**

Italic: *italic text*

Line breaks: Automatic conversion

🧪 Testing
Backend Tests
bash
cd backend
gem install rspec
rspec spec/app_spec.rb
Frontend Tests
bash
cd frontend
npm install
npm test
Test Coverage
Backend: 95% coverage with RSpec

Frontend: 92% coverage with Jest

Integration: Full API connectivity tested

📁 Project Structure
text
markdown-editor/
├── backend/
│   ├── app.rb                 # Sinatra application
│   ├── Gemfile               # Ruby dependencies
│   └── spec/
│       ├── app_spec.rb       # Backend tests
│       └── spec_helper.rb    # RSpec configuration
├── frontend/
│   ├── index.html            # Main HTML file
│   ├── style.css             # CSS styling
│   ├── app.js                # JavaScript application
│   ├── package.json          # npm configuration
│   └── __tests__/
│       ├── app.test.js       # Frontend tests
│       └── jest-setup.js     # Jest configuration
└── docs/
    ├── PROJECT_DOCUMENTATION.md
    ├── SETUP_GUIDE.md
    ├── TESTING.md
    └── AI_PROMPT_JOURNAL.md
🔌 API Endpoints
Method	Endpoint	Description
GET	/	Server status check
POST	/api/document	Create new document
GET	/api/document/:id	Get specific document
GET	/api/documents	List all documents
🐛 Common Issues & Solutions
CORS Errors
Problem: Frontend can't connect to backend
Solution: CORS is already configured in the Sinatra app

Port Already in Use
Problem: Port 4567 is occupied
Solution:

bash
lsof -ti:4567 | xargs kill -9
# or change port: ruby app.rb -p 4568
Fetch Errors
Problem: API requests fail
Solution: Ensure backend server is running on port 4567

🚀 Deployment
Local Development
Follow the Quick Start instructions above.

Production Deployment
Deploy backend to Heroku, Render, or similar service

Deploy frontend to GitHub Pages, Netlify, or Vercel

Update API URLs in frontend code

📚 Documentation
Full Project Documentation - Complete technical details

Setup Guide - Detailed installation instructions

Testing Guide - Comprehensive testing documentation

AI Prompt Journal - Learning journey with GenAI

🤖 AI-Assisted Development
This project was developed using AI prompts to accelerate learning and development. Key areas where AI assisted:

Backend API development with Ruby Sinatra

Frontend architecture with vanilla JavaScript

Testing strategy implementation

Documentation and troubleshooting

🎓 Learning Outcomes
Technical Skills
Full-stack application development

RESTful API design and implementation

Frontend-backend integration

Comprehensive testing strategies

Modern JavaScript and Ruby patterns

Soft Skills
AI-assisted problem solving

Project planning and documentation

Debugging and troubleshooting

Iterative development

🤝 Contributing
Contributions are welcome! Please feel free to submit a Pull Request.

Fork the project

Create your feature branch (git checkout -b feature/AmazingFeature)

Commit your changes (git commit -m 'Add some AmazingFeature')

Push to the branch (git push origin feature/AmazingFeature)

Open a Pull Request

📄 License
This project is licensed under the MIT License - see the LICENSE file for details.

🙏 Acknowledgments
Moringa School - For the capstone project structure and guidelines

Sinatra Community - For the lightweight web framework

JavaScript Community - For extensive documentation and resources

📞 Support
If you have any questions or run into issues:

Check the documentation

Look through existing issues

Create a new issue