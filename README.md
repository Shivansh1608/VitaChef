# 🥗 VitaChef

VitaChef is an AI-driven meal planning and recipe application that transforms ingredients, diet goals, and cuisine preferences into personalized meals, grocery lists, and nutrition guidance.

[Live Demo](https://vitachef-1.onrender.com)

---

## 🚀 Project Overview

VitaChef blends a modern React frontend with a secure Node.js and Express backend to deliver intelligent food planning for home cooks. Users can generate recipes, save weekly meal plans, create smart grocery lists, and ask nutrition questions through an AI chatbot.

This project demonstrates full-stack development, AI integration, user authentication, and polished UI/UX.

---

## ✨ Core Features

- AI-powered recipe generation from ingredients and goals
- Weekly meal planner with personalized menus
- Smart grocery list generation from saved meal plans
- Save and revisit favorite recipes
- Nutrition-aware meal and ingredient recommendations
- Secure user authentication with JWT
- Responsive, premium UI with modern visuals

---

## 🧰 Tech Stack

| Frontend | Backend | Database | AI |
| --- | --- | --- | --- |
| React | Node.js | MongoDB | AI recipe prompts |
| Tailwind CSS | Express | Mongoose | AI-driven meal generation |
| Vite | JWT auth | MongoDB Atlas | Chatbot assistance |
| React Router | Axios | | |

---

## 📁 Project Structure

```text
VitaChef/
├── backend/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── utils/
│   ├── package.json
│   └── server.js
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   ├── context/
│   │   ├── pages/
│   │   ├── services/
│   │   └── App.jsx
│   ├── package.json
│   └── vite.config.js
├── README.md
└── .gitignore
```

---

## ⚙️ Setup & Run

### 1. Clone the repository

```bash
git clone <your-github-repository-url>
cd VitaChef
```

### 2. Backend setup

```bash
cd backend
npm install
```

Create `backend/.env`:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secure_jwt_secret
JWT_EXPIRES_IN=7d
AI_API_KEY=your_ai_api_key
CLIENT_URL=http://localhost:5173
NODE_ENV=development
```

Start the backend:

```bash
npm run dev
```

### 3. Frontend setup

```bash
cd frontend
npm install
```

Create `frontend/.env`:

```env
VITE_API_URL=http://localhost:5000/api
```

Start the frontend:

```bash
npm run dev
```

Open `http://localhost:5173`

---

## 🔌 API Endpoints

### Authentication

- `POST /api/auth/signup`
- `POST /api/auth/login`
- `GET /api/auth/me`

### Recipes

- `POST /api/recipes/generate`
- `POST /api/recipes`
- `GET /api/recipes`
- `DELETE /api/recipes/:id`

### Meal Plans

- `POST /api/mealplans/generate`
- `POST /api/mealplans`
- `GET /api/mealplans`
- `GET /api/mealplans/:id`
- `DELETE /api/mealplans/:id`

### Grocery

- `POST /api/grocery/generate`
- `POST /api/grocery`
- `GET /api/grocery`

### Chatbot

- `POST /api/chat`
- `GET /api/chat`
- `DELETE /api/chat`

---

## 🧠 Why VitaChef?

VitaChef is built as a strong portfolio project showcasing:

- Full-stack development with React and Node.js
- AI-powered content generation
- Real-world user authentication and data persistence
- Responsive UI with a premium visual design
- A complete meal planning workflow

---

## 🌟 Highlights

- Beautiful hero landing page with Three.js visuals
- Personalized meal planning experience
- AI-powered recipe creation
- Smart grocery list automation
- Secure login and saved user data

---

## 📈 Future Improvements

- Recipe image generation
- Voice or camera ingredient input
- Nutrition and macro tracking dashboards
- Social meal sharing and reviews
- Meal reminders and grocery export

---

## 👩‍💻 Author

**Lavanya Banga**

MERN Stack Developer and AI-focused web application creator.

---

## ⭐ Support

If you enjoy VitaChef, please give it a star on GitHub!
