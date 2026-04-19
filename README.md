# Siddharth Keshari – Full Stack Developer Portfolio

> 🚀 A production-ready portfolio website with React frontend, Node.js backend, MongoDB database, and JWT admin panel.

![Portfolio Preview](./client/public/photo.jpg)

---

## 📁 Project Structure

```
portfolio/
├── client/                 # React frontend (Vite)
│   ├── public/
│   │   ├── photo.jpg       # Profile photo
│   │   └── resume.pdf      # Resume file
│   ├── src/
│   │   ├── components/     # React components
│   │   ├── data/           # Portfolio data
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css
│   ├── .env.example
│   └── vite.config.js
│
└── server/                 # Node.js backend
    ├── models/             # Mongoose models
    ├── routes/             # Express routes
    ├── server.js           # Entry point
    └── .env.example
```

---

## ⚡ Quick Start

### Prerequisites
- Node.js 18+
- MongoDB Atlas account (free)
- Gmail account (for email notifications)

---

### 1. Clone the Repository

```bash
git clone https://github.com/Sidd67/portfolio.git
cd portfolio
```

---

### 2. Setup Backend

```bash
cd server
npm install
cp .env.example .env
```

Edit `.env` with your values:

```env
MONGODB_URI=mongodb+srv://user:pass@cluster.mongodb.net/portfolio
JWT_SECRET=your_super_secret_32char_key
EMAIL_USER=your@gmail.com
EMAIL_PASS=your_gmail_app_password
EMAIL_TO=your@gmail.com
CLIENT_URL=http://localhost:5173
```

> **Gmail App Password**: Go to Google Account → Security → 2-Step Verification → App Passwords → Generate for "Mail"

Start the server:
```bash
npm run dev   # development (needs nodemon: npm i -g nodemon)
npm start     # production
```

Server runs on **http://localhost:5000**

---

### 3. Create Admin User (one-time)

```bash
curl -X POST http://localhost:5000/api/admin/setup \
  -H "Content-Type: application/json" \
  -d '{"username":"admin","password":"yourpassword"}'
```

---

### 4. Setup Frontend

```bash
cd ../client
npm install
```

Add your files to `public/`:
- `public/photo.jpg` – Your profile photo
- `public/resume.pdf` – Your resume

Start the frontend:
```bash
npm run dev
```

Frontend runs on **http://localhost:5173**

---

## 🔗 API Endpoints

| Method | Endpoint | Description | Auth |
|--------|----------|-------------|------|
| `GET` | `/api/health` | Health check | Public |
| `POST` | `/api/contact` | Submit contact form | Public |
| `POST` | `/api/admin/login` | Admin login | Public |
| `GET` | `/api/admin/messages` | View all messages | JWT |
| `PATCH` | `/api/admin/messages/:id/read` | Mark as read | JWT |
| `DELETE` | `/api/admin/messages/:id` | Delete message | JWT |

---

## 🚀 Deployment Guide

### Frontend → Vercel

1. Push code to GitHub
2. Go to [vercel.com](https://vercel.com) → Import your repository
3. Set **Root Directory** to `client`
4. Add env variable: `VITE_API_URL=https://your-backend.onrender.com`
5. Deploy!

### Backend → Render

1. Go to [render.com](https://render.com) → New Web Service
2. Connect your GitHub repo
3. Set **Root Directory** to `server`
4. **Build Command**: `npm install`
5. **Start Command**: `npm start`
6. Add all environment variables from `.env`
7. Deploy!

### Database → MongoDB Atlas

1. Create free account at [mongodb.com/atlas](https://mongodb.com/atlas)
2. Create a new cluster (M0 Free tier)
3. Create a database user
4. Whitelist all IPs: `0.0.0.0/0`
5. Copy connection string to `MONGODB_URI`

---

## 🔒 Security Features

- ✅ Rate limiting (100 req/15min global, 5 msg/hour for contact)
- ✅ Input validation with express-validator
- ✅ CORS configured for specific origins
- ✅ JWT authentication for admin panel
- ✅ Bcrypt password hashing
- ✅ dotenv for sensitive config
- ✅ Request size limits (10kb)

---

## 📧 Contact

**Siddharth Keshari** – [siddharthkeshari1234@gmail.com](mailto:siddharthkeshari1234@gmail.com)

GitHub: [@Sidd67](https://github.com/Sidd67) | LinkedIn: [siddharth73](https://linkedin.com/in/siddharth73)
