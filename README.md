# 🛒 E-commerce REST API

A full-featured **e-commerce backend API** built with Node.js, Express, and PostgreSQL.
This project demonstrates real-world backend architecture including authentication, cart management, checkout logic, and API documentation.

---

## 🚀 Features

* 🔐 User registration & login with JWT authentication
* 👤 Protected user account management
* 📦 Full CRUD for products
* 🛒 Shopping cart system (add, update, remove, clear)
* 💳 Checkout process with transactional integrity
* 📄 Order creation and order history
* 📊 Swagger API documentation
* 🧪 Fully testable via Postman

---

## 🏗️ Tech Stack

* **Backend:** Node.js, Express
* **Database:** PostgreSQL
* **Authentication:** JWT (JSON Web Tokens)
* **Password Hashing:** bcrypt
* **API Docs:** Swagger (swagger-jsdoc + swagger-ui-express)
* **Dev Tools:** Nodemon, Postman

---

## 📂 Project Structure

```
src/
  config/        # Database connection
  controllers/   # Business logic
  middleware/    # Auth middleware
  routes/        # API routes
  utils/         # Swagger config
sql/
  schema.sql     # Database schema
```

---

## ⚙️ Installation & Setup

### 1. Clone the repository

```bash
git clone https://github.com/iovtsyn/ecommerce-api.git
cd ecommerce-api
```

### 2. Install dependencies

```bash
npm install
```

### 3. Create `.env` file

```env
PORT=5000
DB_USER=postgres
DB_HOST=localhost
DB_NAME=ecommerce_db
DB_PASSWORD=your_password
DB_PORT=5432
JWT_SECRET=your_secret_key
```

---

### 4. Set up PostgreSQL database

Run your schema:

```sql
-- run contents of sql/schema.sql
```

---

### 5. Start the server

```bash
npm run dev
```

Server will run on:

```text
http://localhost:5000
```

---

## 📘 API Documentation

Swagger UI available at:

```text
http://localhost:5000/api/docs
```

You can test all endpoints directly from the browser.

---

## 🔑 Authentication

Protected routes require a JWT token.

Example header:

```http
Authorization: Bearer <your_token>
```

---

## 📌 Main API Endpoints

### Auth

* `POST /api/auth/register`
* `POST /api/auth/login`

### Products

* `GET /api/products`
* `GET /api/products/:id`
* `POST /api/products`
* `PUT /api/products/:id`
* `DELETE /api/products/:id`

### Users

* `GET /api/users/:id`
* `PUT /api/users/:id`
* `DELETE /api/users/:id`

### Cart

* `GET /api/cart`
* `POST /api/cart/items`
* `PUT /api/cart/items/:itemId`
* `DELETE /api/cart/items/:itemId`
* `DELETE /api/cart`
* `POST /api/cart/checkout`

### Orders

* `GET /api/orders`
* `GET /api/orders/:id`
* `PUT /api/orders/:id`
* `DELETE /api/orders/:id`

---

## 🧠 Key Learning Highlights

* RESTful API design and structure
* Secure authentication with JWT
* Database relationships and transactions
* Handling real-world edge cases (stock, duplicates, validation)
* Middleware-based architecture
* API documentation with Swagger

---

## 🔮 Future Improvements

* Role-based access control (admin/user)
* Input validation (express-validator)
* Global error handling middleware
* Pagination & filtering for products
* Payment integration (Stripe)
* Docker deployment

---

## 📬 Author

**Ilya Ovtsyn**
London, UK

---

## ⭐ If you found this useful

Feel free to use it as a base for your own projects!
