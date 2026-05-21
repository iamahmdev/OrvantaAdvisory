# Orvanta Advisory - Monorepo

A comprehensive B2B immigration and investment advisory platform.

## Project Structure

```
orvanta-journey/
├── frontend/          # React + TypeScript + Vite frontend
│   ├── src/          # Source code
│   ├── public/       # Static assets
│   └── package.json  # Frontend dependencies
│
├── backend/          # Node.js + Express backend
│   ├── config/       # Database configuration
│   ├── controllers/  # Route controllers
│   ├── models/       # Database models
│   ├── routes/       # API routes
│   └── package.json  # Backend dependencies
│
└── README.md         # This file
```

## Getting Started

### Frontend

```bash
cd frontend
npm install
npm run dev
```

The frontend will run on `http://localhost:5173`

### Backend

```bash
cd backend
npm install
npm start
```

The backend will run on `http://localhost:5000`

## Features

- Immigration Services (Visa, PR, Work Permits, Study Abroad)
- Investment Services (Real Estate, Stocks, Tax Planning)
- Consultation Services (Global Market, Expansion, Strategic Growth)
- Legal Services (Documentation, Risk Management, Dispute Prevention)
- B2B Authentication Flow
- Dashboard for Business Clients
- Multi-location Support (UK, India, Hong Kong)

## Tech Stack

### Frontend
- React 18
- TypeScript
- Vite
- TailwindCSS
- React Router
- Framer Motion

### Backend
- Node.js
- Express
- MongoDB
- Mongoose

## License

Proprietary - Orvanta Advisory
