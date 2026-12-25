# 🍔 FastFood – Online Food Delivery Platform

A full-stack food delivery web application designed to provide users with a convenient way to explore food services and interact with an online food ordering platform.

The project follows a separate frontend and backend architecture, with a REST API powering server-side operations, database management, and authentication.

## ✨ Features

- **User Authentication:** Secure authentication using JSON Web Tokens (JWT).
- **Password Security:** Password hashing using bcrypt.
- **Food Delivery Platform:** Web application focused on online food services.
- **Backend API:** RESTful API built with Express.js.
- **Database Integration:** MongoDB database integration using Mongoose.
- **Email Functionality:** Email-related functionality using Nodemailer and SendGrid.
- **Cross-Origin Support:** CORS configuration for frontend-backend communication.
- **Environment Configuration:** Sensitive configuration managed through environment variables.

## 🛠️ Tech Stack

### Backend
- Node.js
- Express.js 5
- MongoDB
- Mongoose
- JSON Web Token (JWT)
- bcrypt
- Nodemailer
- SendGrid
- Cookie Parser
- CORS

### Frontend
- Frontend application maintained separately under the `frontend` directory.

## 📂 Project Structure

```text
fastFood/
│
├── backend/
│   ├── node_modules/
│   ├── app.js
│   ├── package.json
│   ├── package-lock.json
│   └── ...
│
├── frontend/
│   └── client/
│       └── ...
│
├── .gitignore
└── README.md
```

## 🚀 Getting Started

Follow these steps to run the project locally.

### 1. Clone the Repository

```bash
git clone https://github.com/ditish/fastFood.git
```

```bash
cd fastFood
```

### 2. Backend Setup

Navigate to the backend directory:

```bash
cd backend
```

Install dependencies:

```bash
npm install
```

### 3. Configure Environment Variables

Create a `.env` file inside the `backend` directory.

Add the required configuration:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret

# Add email service credentials if required
```

Use the exact environment variable names referenced in your backend source code.

### 4. Start the Backend

```bash
npm start
```

### 5. Frontend Setup

Open another terminal:

```bash
cd frontend/client
```

Install dependencies:

```bash
npm install
```

Start the frontend development server:

```bash
npm run dev
```

Open the local URL displayed in your terminal.

## 🔐 Security

- Password hashing with bcrypt.
- JWT-based authentication.
- Environment variables for sensitive configuration.
- CORS configuration for controlled frontend-backend communication.

**Important:** Never commit your `.env` file, database credentials, email API keys, or JWT secrets to GitHub.

## 📌 Future Improvements

- Enhanced food discovery and filtering.
- Improved order management.
- Responsive user experience.
- Additional payment and delivery features.

## 👨‍💻 Author

**Ditish**

GitHub: https://github.com/ditish

---

⭐ If you find this project interesting, consider giving the repository a star!
