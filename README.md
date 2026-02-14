# GadgetHub — Simple MERN Stack eCommerce Platform
A full-stack eCommerce web application built using the MERN Stack (MongoDB, Express, React, Node.js) with Redux Toolkit for global state management.

This project was built from absolute scratch, following a real-world development workflow — starting from an empty folder and progressively building a complete production-style application including backend architecture, authentication, database modeling, checkout flow, and payment integration.

The goal was to gain deep practical experience by building a portfolio-ready system rather than just learning concepts in isolation.

---

## 🚀 FEATURES:
- 🛍️ Full-featured shopping cart with quantity management
- ⭐ Product reviews and rating system
- 🔥 Top products carousel
- 📄 Product pagination
- 🔎 Product search functionality
- 👤 User profile with order history
- 🧑‍💼 Admin product management
- 👥 Admin user management
- 📦 Admin order management & delivery status
- 💳 Complete checkout process (Shipping → Payment → Order)
- 💰 PayPal integration
- 🌱 Custom database seeder script

---

## 🎯 PROJECT PHILOSOPHY:
This project prioritizes application logic, architecture, and real-world backend/frontend integration over advanced visual design.

The objective was to understand how a professional eCommerce platform works internally — including authentication flows, state management, API communication, database structure, and payment processing.

While the UI remains clean and functional, the main focus was building a strong full-stack engineering foundation emphasizing scalability, maintainability, and industry practices rather than purely aesthetic design.

---

## 🧠 WHAT I LEARNED:

### By completing this project, I gained hands-on experience with:
- React functional components & hooks
- React Router navigation
- React-Bootstrap UI framework
- Component architecture & props/state design
- Global state management with Redux Toolkit
- useDispatch & useSelector
- Building REST APIs with Express.js
- MongoDB database design with Mongoose
- JWT Authentication using HTTP-Only cookies
- Custom authentication middleware
- Error handling architecture
- PayPal API integration
- Environment variable management
- Full-stack deployment workflow

---

## 🏗️ TECH STACK:

### 1) Frontend:
- React (Vite)
- Redux Toolkit
- React Router
- React Bootstrap

### 2) Backend:
- Node.js
- Express.js
- MongoDB Atlas
- Mongoose ODM
- JWT Authentication

### 3) Deployment:
Render (Backend)
Modern CI/CD auto-deploy via GitHub push

---

## ⚙️ INSTALLATION & SETUP:

```bash
### 1️⃣ Clone the repository:
git clone https://github.com/BennyKT2001/GadgetHub.git
cd GadgetHub

### 2️⃣ Install backend dependencies:
npm install

### 3️⃣ Install frontend dependencies:
npm install --prefix frontend

### 4️⃣ Create .env file in the root:
- Example variables:
- NODE_ENV=development
- PORT=8000
- MONGO_URI=your_mongodb_uri
- JWT_SECRET=your_secret
- PAYPAL_CLIENT_ID=your_paypal_client_id

### 5️⃣ Run development server:
npm run dev

```
---

## 🌍 DEPLOYMENT:
The application is configured for automatic deployment:
- Push to GitHub → project rebuilds automatically
- Frontend builds via Vite
- Backend serves production build
- Zero manual rebuild required ✅

---

## 📚 ABOUT THE PROJECT:
This was a hands-on, project-based learning experience focused on building a real-world application from start to finish. Instead of isolated tutorials, the entire system was developed progressively to simulate professional full-stack development.

---

## 👨‍💻 AUTHOR:
- Benedict Kitwa
- GitHub: https://github.com/BennyKT2001

---

## ⭐ ACKNOWLEDGEMENT:
Built as part of an intensive MERN stack learning journey focused on mastering real-world software development practices.