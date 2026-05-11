# Week 3 Assignments
## Project Structure

| Directory/File | Description |
| :--- | :--- |
| `API'S/` | Contains Express routers for user and product APIs. |
| `middleWare/` | Custom middleware for JWT authentication. |
| `models/` | Mongoose schemas and models for MongoDB. |
| `server.js` | Main entry point, server configuration, and DB connection. |
| `.env` | Environment variables for sensitive data. |
| `req.http` | HTTP request samples for testing APIs. |

## Detailed Breakdown

### 1. Authentication & Security
- **JWT (JSON Web Token)**: Implemented for secure user sessions.
- **bcryptjs**: Used for password hashing and verification.
- **Cookie-Parser**: Used to manage secure, HTTP-only cookies for tokens.

### 2. Mongoose Models (`models/`)
- **User Model**: Defines user schema with fields like name, email, password, and a cart array.
- **Product Model**: Defines product schema with name, brand, price, and category.

### 3. REST APIs (`API'S/`)
- **User API**:
  - `POST /user-api/users`: Register a new user.
  - `POST /user-api/auth`: User login and token generation.
  - `GET /user-api/users`: Get all users (Protected).
  - `GET /user-api/user`: Get current user details (Protected).
  - `PUT /user-api/cart/product-id/:pid`: Add product to user cart (Protected).
- **Product API**:
  - `POST /product-api/products`: Create a new product.
  - `GET /product-api/products`: Get all products.
  - `GET /product-api/products/:brand`: Filter products by brand.

### 4. Middleware (`middleWare/`)
- **verifyToken.js**: Validates the JWT from cookies before allowing access to protected routes.

## How to Run

1. Install dependencies:
   ```bash
   npm install
   ```
2. Configure `.env` with `DB_URL` and `SECRET_KEY`.
3. Start the server:
   ```bash
   node server.js
   ```
