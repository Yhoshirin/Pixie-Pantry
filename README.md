# 🧚‍♀️ Pixie Pantry

**Pixie Pantry** is a full-stack web application built with **React**, **Laravel**, and **MySQL**, designed to bring a cozy and magical touch to recipe management.  
Users can register, create personal pantries, favorite recipes, and explore seasonal dishes. The project combines creative design and modern web technologies.

---

## ✨ Features

- 🧁 User authentication (register & login)
- 🪄 Personalized pantries (create, edit, delete)
- 💜 Favorite recipes system
- 🌸 Seasonal recipe suggestions
- 🤖 AI ingredient substitution suggestions (OpenAI API) requires Key. 
- 🍽️ Recipe of the day feature
- 🧰 Admin panel for user and comment moderation
- 🧹 Comment reporting and content filtering
- 🧊 Deployed via **Docker** (frontend + backend + database)

---

## 🧩 Technologies Used

### Frontend
- React + React Router
- HTML5 / CSS3
- TailwindCSS (custom animations and styles)
- Fetch API

### Backend
- Laravel
- PHP 8
- MySQL
- Token-based authentication
- Controllers for Recipes, Pantries, Favorites, and AI suggestions

### Tools & Deployment
- Docker & Docker Compose
- GitHub
- Postman (API testing)

---

## 💻 Local Setup

### Requirements
- Docker installed and running
- Node.js (for local React build)
- Composer (for Laravel)

### Steps

```bash
# 1. Clone this repository
git clone https://github.com/Yhoshirin/Pixie-Pantry.git
cd pixie-pantry

# 2. Start with Docker
docker compose up -d

# 3. Access the app
# Frontend: http://localhost:3000
# Backend:  http://localhost:8000/api
