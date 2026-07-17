# 🌐 SkillSphere Backend API

The robust, centralized server engine powering the SkillSphere skill-swapping network. Built with Node.js, Express, and MongoDB.

---

## 🚀 Quick Start

### 1. Environment Configuration
Create a `.env` file in the root of the backend directory based on the `.env.example` blueprint:
```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_encryption_secret_key
NODE_ENV=development
2. Installation & Execution
Run the following commands in your backend terminal:

Bash
# Install server dependencies
npm install

# Run the server in development mode (with Nodemon automatic reload)
npm run dev
🛠️ Tech Stack & Key Features
Core Engine: Node.js & Express.js architecture.

Database Modeling: MongoDB managed via Mongoose ODM schemas.

Security & Access Control: Custom JWT authentication middleware (authMiddleware.js) combined with Role-Based Access Control (roleMiddleware.js).

Input Validation: Clean, dependency-free request payload checks (utils/validator.js).

Centralized Error Handling: Global catch-all response pipeline (middleware/errorMiddleware.js) that intercepts Mongoose validation, cast errors, and duplicate entries to protect server runtime from crashing.
---

### 2. Text for `frontend/README.md`

```markdown
# 💻 SkillSphere Client Frontend

The interactive user dashboard interface for the SkillSphere network. Built using React and Vite.

---

## 🚀 Quick Start

### 1. Environment Configuration
Create a `.env` file in the root of the frontend directory based on the `.env.example` blueprint:
```env
VITE_BACKEND_URL=http://<YOUR_BACKEND_IP_ADDRESS>:5000/api/v1
2. Installation & Execution
Run the following commands in your frontend terminal:

Bash
# Install interface dependencies
npm install

# Launch the Vite development server exposed to your local network
npm run dev -- --host
Open the network link printed in your terminal to view and interact with the application from any device connected to your local Wi-Fi router.

🛠️ Tech Stack & Key Features
Framework: React.js initialized via Vite build tooling.

Routing: Dynamic client-side routing using React Router DOM.

State Management: Modern Context API and state hooks for clean global data tracking.

Cross-Machine Networking: Ready to connect directly with the decoupled backend API over your local network.