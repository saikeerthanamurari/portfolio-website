# 🌐 Personal Portfolio Website

![Portfolio Banner](https://img.shields.io/badge/Status-Live-brightgreen) ![HTML](https://img.shields.io/badge/HTML-5-orange) ![CSS](https://img.shields.io/badge/CSS-3-blue) ![JavaScript](https://img.shields.io/badge/JavaScript-ES6-yellow) ![Node.js](https://img.shields.io/badge/Node.js-Express-green)

A full-stack personal portfolio website with a working contact form backend. Built to showcase my projects, skills, and experience — and to learn real-world web development and GitHub workflows.

---

## 🚀 Live Demo

- **Frontend:** [yourname.vercel.app](https://yourname.vercel.app)
- **Backend API:** [your-api.onrender.com](https://your-api.onrender.com)

> Replace the above links with your actual deployed URLs after deployment.

---

## 📸 Screenshot

<!-- Add a screenshot of your portfolio here after building it -->
<!-- ![Portfolio Screenshot](frontend/screenshot.png) -->

*Screenshot coming soon*

---

## ✨ Features

- **Responsive Design** — Works on mobile, tablet, and desktop
- **About Me Section** — Introduction and background
- **Projects Showcase** — Cards displaying my projects with links
- **Skills Section** — Technologies I know
- **Working Contact Form** — Sends messages to a real backend API
- **Smooth Animations** — Clean UI transitions

---

## 🛠️ Tech Stack

### Frontend
| Technology | Purpose |
|---|---|
| HTML5 | Page structure and content |
| CSS3 | Styling and responsive layout |
| JavaScript (ES6) | Interactivity and Fetch API calls |

### Backend
| Technology | Purpose |
|---|---|
| Node.js | JavaScript runtime |
| Express.js | Web server and routing |
| CORS | Cross-origin request handling |
| dotenv | Environment variable management |

### Deployment
| Service | Purpose |
|---|---|
| Vercel | Frontend hosting |
| Render | Backend API hosting |
| GitHub | Version control and source code |

---

## 📁 Project Structure

```
portfolio-website/
├── frontend/
│   ├── index.html        # Main HTML page
│   ├── style.css         # All styles and responsive design
│   └── script.js         # Contact form logic and API calls
├── backend/
│   ├── server.js         # Express server and API routes
│   ├── package.json      # Node.js dependencies
│   └── .env              # Environment variables (not pushed to GitHub)
├── .gitignore            # Files ignored by Git
└── README.md             # This file
```

---

## ⚙️ How to Run Locally

### Prerequisites
Make sure you have these installed:
- [Node.js](https://nodejs.org) (v16 or above)
- [Git](https://git-scm.com)

### Step 1 — Clone the repository
```bash
git clone https://github.com/YOUR_USERNAME/portfolio-website.git
cd portfolio-website
```

### Step 2 — Set up the backend
```bash
cd backend
npm install
```

Create a `.env` file inside the `backend` folder:
```
PORT=3000
```

Start the backend server:
```bash
node server.js
```

The server will run at `http://localhost:3000`

### Step 3 — Open the frontend
Open `frontend/index.html` directly in your browser, or use the Live Server extension in VS Code.

> Make sure the backend is running before testing the contact form.

---

## 🌍 Deployment Guide

### Deploy Frontend to Vercel
1. Go to [vercel.com](https://vercel.com) and sign in with GitHub
2. Click **New Project** → Select this repository
3. Set **Root Directory** to `frontend`
4. Click **Deploy**

### Deploy Backend to Render
1. Go to [render.com](https://render.com) and sign in with GitHub
2. Click **New → Web Service** → Select this repository
3. Set **Root Directory** to `backend`
4. Set **Build Command** to `npm install`
5. Set **Start Command** to `node server.js`
6. Click **Deploy**

---

## 📬 API Reference

### POST `/contact`
Receives contact form submissions.

**Request Body:**
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "message": "Hello, I'd like to connect!"
}
```

**Response:**
```json
{
  "message": "Message received! Thank you."
}
```

---

## 🧠 What I Learned

- Setting up and using **Git & GitHub** for version control
- Building a **REST API** with Node.js and Express
- Using the **Fetch API** to connect frontend and backend
- **Deploying** a full-stack application to the web
- Managing project files with **.gitignore**
- Writing professional documentation with **Markdown**

---

## 🗺️ Future Improvements

- [ ] Add MongoDB to store contact form messages in a database
- [ ] Add email notification when a new contact form is submitted
- [ ] Add a blog section
- [ ] Improve animations and transitions
- [ ] Add dark mode toggle

---

## 👤 Author

**Your Name**
- GitHub: [@your_username](https://github.com/your_username)
- LinkedIn: [linkedin.com/in/yourprofile](https://linkedin.com/in/yourprofile)
- Email: your.email@example.com

---

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

---

⭐ If you found this project helpful, consider giving it a star on GitHub!
