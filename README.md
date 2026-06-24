# BlogCraft - Content Creator Blog Manager

A beautiful React JS blog management dashboard for freelance writers.

## 🚀 Quick Start

### Prerequisites
- Node.js (v14 or higher) — Download from https://nodejs.org

### Setup & Run

1. **Extract** this zip file to a folder
2. **Open** the folder in VS Code
3. **Open Terminal** in VS Code (`Ctrl + `` ` ``)
4. Run these commands:

```bash
npm install
npm start
```

5. App opens at **http://localhost:3000** 🎉

That's it! No other setup needed.

---

## ✅ Features
- 📊 Dashboard with live stats
- ✍️  Create / Edit / Delete blog posts
- 🔍 Search posts by title, content, tags, category
- 🏷️  Draft & Published status toggle
- 👁️  Detailed blog post view
- 🏷️  Tags & Category management
- 📱 Responsive design

## 🎨 Color Theme
Deep violet-black background with purple/pink gradient accents, cyan for published, amber for drafts.

## 📁 Project Structure
```
src/
├── App.jsx                  # Root component & router
├── index.js                 # Entry point
├── index.css                # Global styles & color variables
├── context/
│   └── BlogContext.jsx      # Global state management
└── components/
    ├── Sidebar.jsx          # Navigation sidebar
    ├── Dashboard.jsx        # Overview dashboard
    ├── PostList.jsx         # All posts with search/filter
    ├── PostEditor.jsx       # Create & edit posts
    └── PostView.jsx         # Detailed post reader
```
