# 🎮 GameKey Store

A full-stack Game Key Store web application built using **Angular** (Frontend) and **Django REST Framework** (Backend). Users can browse game keys, register, log in, add games to the cart, and purchase digital game keys.

---

## 🚀 Features

- 🏠 Home Page
- 🎮 Browse Game Keys
- 🔍 Search Games
- 🗂 Game Categories
- 👤 User Registration
- 🔐 User Login & Authentication
- 🛒 Shopping Cart
- ❤️ Wishlist (Upcoming)
- 💳 Payment Integration (Upcoming)
- 📦 Order Management
- ⚙ Admin Dashboard
- 📱 Responsive Design

---

## 🛠 Tech Stack

### Frontend
- Angular 20+
- TypeScript
- HTML5
- CSS3
- Angular Router

### Backend
- Django
- Django REST Framework
- SQLite3
- Python 3

### Tools
- Visual Studio Code
- Git
- GitHub
- Node.js
- npm
- Postman

---

## 📁 Project Structure

```
GameKey-Store
│
├── frontend
│   ├── src
│   ├── app
│   ├── components
│   ├── services
│   ├── models
│   └── package.json
│
├── backend
│   ├── games
│   ├── users
│   ├── manage.py
│   ├── requirements.txt
│   └── db.sqlite3
│
└── README.md
```

---

## ⚙ Installation

### Clone Repository

```bash
git clone https://github.com/Jitenmourya/game-key-store.git
```

---

## Frontend Setup

```bash
cd frontend

npm install

npm start
```

Open

```
http://localhost:4200
```

---

## Backend Setup

```bash
cd backend
```

Create Virtual Environment

```bash
python -m venv venv
```

Activate

Windows

```bash
venv\Scripts\activate
```

Install Dependencies

```bash
pip install -r requirements.txt
```

Run Server

```bash
python manage.py migrate

python manage.py runserver
```

Backend URL

```
http://127.0.0.1:8000
```

---

## API Endpoints

| Method | Endpoint | Description |
|---------|----------|-------------|
| GET | /api/games/ | Get Games |
| POST | /api/register/ | Register |
| POST | /api/login/ | Login |
| GET | /api/cart/ | Cart |
| POST | /api/orders/ | Place Order |

---

## Screenshots

### Home Page

- Navigation Bar
- Hero Section
- Featured Games
- Categories
- Footer

(Add screenshots here after completing the project.)

---

## Future Improvements

- Payment Gateway
- Razorpay Integration
- Stripe Integration
- Wishlist
- Email Verification
- JWT Authentication
- Game Reviews
- Dark Mode
- Admin Analytics

---

## Learning Outcomes

- Angular Standalone Components
- Angular Routing
- REST API Integration
- Django REST Framework
- CRUD Operations
- Authentication
- Full Stack Development
- Git & GitHub Workflow

---

## Author

**Jiten Mourya**

GitHub:
https://github.com/Jitenmourya

Repository:
https://github.com/Jitenmourya/game-key-store

---

## License

This project is developed for educational and learning purposes.

© 2026 Jiten Mourya
