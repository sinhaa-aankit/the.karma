# E-commerce Backend (Node + Express + MongoDB)

This is a scaffolded backend for an e-commerce website. It avoids external third-party integrations (Stripe, S3, SMTP) but is configurable so those can be added later.

## Features
- Auth (register/login) with JWT + refresh token approach
- Users, Products, Categories, Cart, Orders, Coupons, Reviews
- Local file upload (multer) to `uploads/`
- Seed script to create an admin and demo products
- Dockerfile and docker-compose (Mongo + app)
- Basic security: helmet, rate-limit, input validation patterns, centralized error handling

## Quick start (local)
1. Copy `.env.example` to `.env` and update.
2. Install dependencies:
```bash
npm install
```
3. Start MongoDB (locally or docker-compose).
4. Seed demo data:
```bash
npm run seed
```
5. Start server:
```bash
npm run dev
```

API root: `http://localhost:4000/api`

