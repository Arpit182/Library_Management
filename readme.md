# Library Management System

A full-stack **Library Management System** built with the **MERN stack**.  
This system allows users to **search, issue, return books, and pay fines**, while admins can **manage books, memberships, and view transactions**.

---

## Tech Stack
- **Frontend:** React.js, JavaScript, CSS/Tailwind  
- **Backend:** Node.js, Express.js  
- **Database:** MongoDB  
- **Authentication:** JWT / Session-based  
- **API Calls:** Axios  

---

## Project Structure

**Frontend (`library-frontend`):**
src/
├── api/ # Axios calls for backend
├── components/ # Reusable UI components (Navbar, Footer, BookCard)
├── pages/
│ ├── User/ # User actions: Login, SearchBook, IssueBook, ReturnBook, PayFine
│ └── Admin/ # Admin actions: Login, AddBook, ManageMembership, ViewTransactions
├── context/ # Auth & state management
├── utils/ # Helper functions
└── styles/ # CSS / Tailwind files


**Backend (`library-backend`):**
models/ # MongoDB schemas: User, Book, Transaction
routes/ # Express routes
controllers/ # Route logic
middleware/ # Auth & admin middleware
config/ # DB and environment setup
server.js # Entry point


---

## Features

### User
- Login / Register  
- Search Book by title/author  
- Select Book for issue  
- Issue Book  
- Return Book  
- Pay Fine (if book returned late)  

### Admin
- Login  
- Add Book  
- Manage Memberships (add/remove users)  
- View Transactions (issued & returned books, fines)  

---

## Setup Instructions

### Backend
1. Navigate to backend folder:
```bash
cd library-backend
Install dependencies:

npm install
Create .env file:

MONGO_URI=<your_mongo_db_connection_string>
PORT=3000
Start backend server:

npm start
Frontend
Navigate to frontend folder:

cd library-frontend
Install dependencies:

npm install
Start frontend app:

npm start
Frontend runs on http://localhost:3000, backend on http://localhost:5000.

Git & Version Control
Git initialized in project

.gitignore added to ignore node_modules/, .env, dist/, and log files

