# React Data Table Project

A reusable and responsive **Student Data Table** built using **React**, **@tanstack/react-table**, and **Tailwind CSS**.  
This project was created as part of an interview assignment to demonstrate frontend best practices, state management, and component design.

---

## 🚀 Features

- 📊 Clean and responsive table layout
- 🔍 Search functionality (by name and email)
- 🔽 Status filter (All / Active / Inactive)
- ↕️ Column-wise sorting (ascending & descending)
- 📄 Pagination with Prev / Next navigation
- 📎 File upload per row (PDF / Image, max 5MB)
- ⚡ Efficient rendering using memoization
- 🎨 Modern UI using Tailwind CSS

---

## 🛠️ Tech Stack

- **React (Vite)**
- **@tanstack/react-table**
- **Tailwind CSS**
- **JavaScript (ES6+)**

---

## 📁 Project Structure

src/
│
├── App.jsx
│ └── Root component
│ - Handles page layout
│ - Passes data to DataTable component
│
├── main.jsx
│ └── Entry point of the React application
│ - Renders App component into the DOM
│
├── index.css
│ └── Global styles
│ - Tailwind CSS directives
│
├── components/
│ │
│ ├── DataTable.jsx
│ │ └── Core table component
│ │ - Column definitions
│ │ - Sorting logic
│ │ - Pagination logic
│ │ - Search and filters
│ │
│ └── FileUpload.jsx
│ └── Reusable file upload component
│ - File type validation
│ - File size validation (max 5MB)
│
├── data/
│ └── mockData.js
│ └── Mock data used to populate the table
│
└── index.html
└── HTML template used by Vite


---

## ⚙️ How to Run the Project Locally

### ✅ Prerequisites

- Node.js (version 16 or above)
- npm (comes with Node.js)

---

### ▶️ Steps to Run

#### 1️⃣ Clone the project
```bash
git clone <repository-url>

### Step 2
cd react-data-table

### Step 3
npm install

### step 4 
npm run dev

### step 5
http://localhost:5173


