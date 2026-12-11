# Pooja Gite - Full-Stack Animated Developer Portfolio

Built using **React.js**, **Tailwind CSS**, **Framer Motion**, **Node.js + Express**, and **PostgreSQL**.

## Features
- **Fully Animated UI**: Smooth scroll reveals, interactive hover states, staggered skill & project cards, animated hero section, and responsive navigation powered by Framer Motion & Tailwind CSS.
- **Complete Resume Integration**: Includes Professional Summary, Technical Skills, Work Experience (Dvijtech Global Solutions Pvt. Ltd., Associate at Motherson Sumi Pvt. Ltd.), Projects (including PMPML Booking System, Task & Project Management System, Staff Workflow System), Education, and Certifications.
- **Full-Stack Contact & Dynamic Data API**: Backend powered by Node.js, Express, and PostgreSQL (`pg`) to serve portfolio data and store contact form submissions.

## Project Structure
```
pooja_gite_portfolio/
├── client/                 # React.js + Tailwind CSS + Framer Motion Frontend
│   ├── public/
│   ├── src/
│   │   ├── components/     # Animated Navbar, Hero, About, Skills, Experience, Projects, Education, Contact, Footer
│   │   ├── data/           # Portfolio structured data
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css
│   ├── package.json
│   ├── tailwind.config.js
│   └── vite.config.js
└── server/                 # Node.js + Express + PostgreSQL Backend
    ├── db/
    │   ├── db.js           # PostgreSQL connection pool
    │   └── schema.sql      # Database schema & seed data
    ├── routes/
    │   └── api.js          # REST API endpoints (/api/portfolio, /api/contact)
    ├── server.js
    ├── .env.example
    └── package.json
```

## Setup & Installation

### 1. Database Setup (PostgreSQL)
1. Create a PostgreSQL database named `pooja_portfolio`:
   ```sql
   CREATE DATABASE pooja_portfolio;
   ```
2. Run the schema script:
   ```bash
   psql -U postgres -d pooja_portfolio -f server/db/schema.sql
   ```

### 2. Backend Setup (Node.js + Express)
```bash
cd server
cp .env.example .env
# Edit .env with your PostgreSQL credentials
npm install
npm run dev
```
The Express API runs on `http://localhost:5000`.

### 3. Frontend Setup (React.js + Tailwind CSS)
```bash
cd client
npm install
npm run dev
```
The React app runs on `http://localhost:5173`.
