# Kolam Ephemeral Backend

Express.js API server for the Kolam Ephemeral project.

## Features

- RESTful API for project management
- MongoDB integration
- CORS enabled
- Basic authentication
- Health check endpoint

## Setup

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Environment Variables:**
   - Copy `.env.example` to `.env`
   - Fill in your MongoDB Atlas connection string

3. **Development:**
   ```bash
   npm run dev
   ```

4. **Production:**
   ```bash
   npm start
   ```

## API Endpoints

- `GET /api/projects` - Fetch all projects
- `POST /api/projects` - Add new project
- `POST /api/login` - User authentication
- `GET /api/health` - Health check
- `GET /` - API information

## Deployment to Render

1. Push this backend folder to a separate GitHub repository
2. Connect to Render web service
3. Set environment variables in Render dashboard
4. Deploy

## Environment Variables

- `MONGODB_URI` - MongoDB Atlas connection string (required)
- `PORT` - Server port (optional, defaults to 5000)
- `NODE_ENV` - Environment (optional)
