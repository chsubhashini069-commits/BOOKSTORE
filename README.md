#  Bookstore Management System

> A full-featured online bookstore platform built with the **MERN Stack** (MongoDB, Express, React, Node.js) & Redux Toolkit.

---

##  Features

-  **Search** books by title, author, or genre
-  **Shopping cart** with full checkout flow
-  **Book reviews & ratings**
-  **Pagination** for book listings
-  **PayPal / credit card** payment integration
-  **User authentication** (JWT + HTTP-only cookies)
-  **Admin dashboard** for managing:
  - Books (create, edit, delete, upload cover)
  - Users (view, promote, delete)
  - Orders (view, mark as delivered)
-  **Order history** & profile management
-  **Database seeder** for sample books & users
-  **Swagger API Docs** at `/api-docs`
-  **Jest tests** for frontend & backend

---

##  Tech Stack

| Layer      | Technology                              |
|------------|-----------------------------------------|
| Frontend   | React 18, Redux Toolkit, React Router   |
| Backend    | Node.js, Express.js                     |
| Database   | MongoDB Atlas + Mongoose                |
| Auth       | JWT, bcryptjs, HTTP-only cookies        |
| Payments   | PayPal REST SDK                         |
| API Docs   | Swagger (swagger-jsdoc + swagger-ui)    |
| Testing    | Jest, Supertest, React Testing Library  |

---

##  Project Structure

```
BOOKSTORE/
 backend/
    config/          # DB connection
    controllers/     # bookController, orderController, userController
    data/            # Seed data (books & users)
    middleware/      # Auth, error handling
    models/          # Mongoose schemas
    routes/          # API routes
    tests/           # Backend Jest tests
    utils/           # Helpers (JWT, price calc)
    server.js        # Entry point
 frontend/
    public/
    src/
        components/  # Reusable UI components
        screens/     # Page-level components
        slices/      # Redux RTK Query slices
        tests/       # Frontend tests
        store.js
 uploads/             # Book cover uploads (git-ignored)
 .env.example         # Copy this to .env and fill in values
 package.json
```

---

##  Setup & Installation

### Prerequisites
- Node.js v18+
- npm v9+
- [MongoDB Atlas](https://www.mongodb.com/cloud/atlas) account
- [PayPal Developer](https://developer.paypal.com/) sandbox account

### 1. Clone the repository
```bash
git clone https://github.com/chsubhashini069-commits/BOOKSTORE.git
cd BOOKSTORE
```

### 2. Configure Environment Variables
```bash
cp .env.example .env
```

Edit `.env` and fill in your real values:
```env
PORT=5000
NODE_ENV=development
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
PAYPAL_CLIENT_ID=your_paypal_client_id
PAYPAL_APP_SECRET=your_paypal_app_secret
PAYPAL_API_URL=https://api-m.sandbox.paypal.com
PAGINATION_LIMIT=8
```

>  **Never commit your `.env` file.** It is already in `.gitignore`.

### 3. Install Dependencies
```bash
npm install
cd frontend && npm install && cd ..
```

### 4. Run the Application
```bash
# Run frontend (:3000) & backend (:5000) together
npm run dev

# Backend only
npm run server
```

---

##  Seed the Database
```bash
npm run data:import    # Load sample books & users
npm run data:destroy   # Wipe all data
```

**Sample logins after seeding:**

| Role     | Email           | Password |
|----------|-----------------|----------|
| Admin    | admin@email.com | 123456   |
| Customer | john@email.com  | 123456   |
| Customer | jane@email.com  | 123456   |

---

##  API Documentation

Visit after starting the server:
```
http://localhost:5000/api-docs
```

---

##  Running Tests
```bash
npm run test:backend    # Jest + Supertest
npm run test:frontend   # React Testing Library
```

---

##  Build for Production
```bash
npm run build
npm start
```

---

##  Security Notes

| What                | How it is protected                         |
|---------------------|---------------------------------------------|
| Passwords           | Hashed with **bcryptjs**                    |
| Auth tokens         | **HTTP-only cookies**                       |
| Secret keys & URIs  | Stored in `.env` (git-ignored)              |
| Admin routes        | Protected by `protect` + `admin` middleware |
| File uploads        | MIME-type validated (images only)           |

---

##  License

MIT License  2025 Subhashini

---

##  Author

**Subhashini**
GitHub: [@chsubhashini069-commits](https://github.com/chsubhashini069-commits)
