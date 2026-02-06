# Authentication Setup Guide

## Backend Setup (Node.js + Express + MongoDB)

### 1. Install MongoDB
```bash
brew tap mongodb/brew
brew install mongodb-community
brew services start mongodb-community
```

### 2. Create `.env` file in `backend/` folder
```
PORT=5001
MONGO_URI=mongodb://localhost:27017/jora
JWT_SECRET=your-super-secret-key-change-this-in-production
FRONTEND_URL=http://localhost:3000
EMAIL_FROM=no-reply@jora.local
```

### 3. Install dependencies and start backend
```bash
cd backend
npm install
npm run dev
```

Backend will run on `http://localhost:5001`

## Frontend Setup (Next.js)

### 1. Create `.env.local` file in root folder
```
NEXT_PUBLIC_API_URL=http://localhost:5001
```

### 2. Install and run frontend
```bash
npm install
npm run dev
```

Frontend will run on `http://localhost:3000`

## Auth Flow

1. **Register** (`/register`)
   - POST `/api/auth/register` with `name`, `email`, `phone`, `password`
   - User gets verification email (logged to backend console)
   - User clicks link in email to verify

2. **Verify Email** (`/verify-email?token=...`)
   - POST `/api/auth/verify` with token
   - User account becomes verified

3. **Login** (`/login`)
   - POST `/api/auth/login` with `email`, `password`
   - Returns JWT token
   - Token stored in localStorage

4. **Authenticated Requests**
   - GET `/api/auth/me` with `Authorization: Bearer <token>`
   - All authenticated endpoints require valid JWT

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/verify` - Verify email with token
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user (requires auth)
- `POST /api/auth/logout` - Logout user

## Password Requirements
- Minimum 8 characters
- Must contain uppercase letter
- Must contain lowercase letter
- Must contain number
- Must contain symbol

## Testing

### Register
```bash
curl -X POST http://localhost:5001/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "name": "John Doe",
    "email": "john@example.com",
    "phone": "+1234567890",
    "password": "Password@123"
  }'
```

### Get Verification Link
Check backend console output for verification link

### Verify Email
Copy token from console and visit:
```
http://localhost:3000/verify-email?token=<TOKEN>
```

### Login
```bash
curl -X POST http://localhost:5001/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "john@example.com",
    "password": "Password@123"
  }'
```

Response includes `token` - store this in localStorage
