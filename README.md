# ChatAI

ChatAI is a full-stack chat application with account authentication and persistent, per-user conversations. Its React interface connects to an Express API that stores chat threads in MongoDB and generates responses through the OpenAI API.

**Live Demo:** https://chatai-web-proj.vercel.app

## Key Features

- Sign-up, login, logout, session checks, and access-token renewal
- Create, reopen, and delete persistent chat threads
- Markdown responses with syntax highlighting and a typed-response effect
- Server-side validation and login request rate limiting

## Tech Stack

- **Frontend:** React 19, Vite, React Router, Axios, Sonner
- **Backend:** Node.js, Express 5, Mongoose/MongoDB, JWT, bcrypt, Joi
- **AI:** OpenAI Chat Completions API

## Setup & Run

### 1. Backend

```bash
cd backend
npm install
```

Create a `.env` file in `backend/` with local placeholder values (never commit real secrets):

```text
MONGO_URL=your_mongodb_connection_string
OPENAI_API_KEY=your_openai_api_key
ACCESS_TOKEN_SECRET=your_access_token_secret
REFRESH_TOKEN_SECRET=your_refresh_token_secret
ACCESS_TOKEN_EXPIRY=15m
REFRESH_TOKEN_EXPIRY=7d
```

Start the backend server:

```bash
node app.js
```

### 2. Frontend

In a new terminal from the project root:

```bash
cd frontend
npm install
npm run dev
```

The frontend runs through Vite and proxies `/api` requests to `http://localhost:8080`.

## Folder Structure

```text
frontend/
  public/
  src/
    api/
    components/
backend/
  controllers/
  joiSchemas/
  middlewares/
  models/
  routes/
  schemas/
  services/
```