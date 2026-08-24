# Football Booking Platform

A RESTful API for booking football pitches built with Node.js, Express, TypeScript, and MongoDB.

## Project Structure

```text
src/
├── config/
│   └── database.ts
├── middlewares/
│   ├── auth.middleware.ts
│   ├── role.middleware.ts
│   ├── validation.middleware.ts
│   └── error.middleware.ts
├── modules/
│   ├── auth/
│   ├── users/
│   ├── fields/
│   ├── bookings/
│   ├── reviews/
│   └── admin/
├── utils/
│   ├── generateToken.ts
│   ├── hashPassword.ts
│   └── apiResponse.ts
├── app.ts
└── server.ts
```

## Getting Started

### 1. Install Dependencies
```bash
npm install
```

### 2. Environment Variables
Copy `.env.example` to `.env` and fill in the values:
```bash
cp .env.example .env
```

### 3. Run Development Server
```bash
npm run dev
```

### 4. Build and Run Production
```bash
npm run build
npm start
```
