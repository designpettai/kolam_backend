const express = require('express');
const { MongoClient, ServerApiVersion } = require('mongodb');
const cors = require('cors');
require('dotenv').config();

const app = express();
const port = process.env.PORT || 5000;

// Validate required environment variables
if (!process.env.MONGODB_URI) {
  console.error('MONGODB_URI environment variable is required');
  process.exit(1);
}

// Middleware
app.use(cors());
app.use(express.json());

// MongoDB connection
const uri = process.env.MONGODB_URI;
const client = new MongoClient(uri, {
  serverApi: {
    version: ServerApiVersion.v1,
    strict: true,
    deprecationErrors: true,
  }
});

// Connect to MongoDB
async function connectDB() {
  try {
    await client.connect();
    console.log("Connected to MongoDB!");
  } catch (error) {
    console.error("MongoDB connection error:", error);
    process.exit(1); // Exit if connection fails
  }
}

connectDB();

// API endpoint to fetch projects
app.get('/api/projects', async (req, res) => {
  try {
    const db = client.db('Kolam');
    const collection = db.collection('kolam_mock');
    const projects = await collection.find({}, { _id: 0 }).toArray();

    res.json(projects);
  } catch (error) {
    console.error("Error fetching projects:", error);
    res.status(500).json({ error: 'Failed to fetch projects' });
  }
});

// API endpoint to add a new project
app.post('/api/projects', async (req, res) => {
  try {
    const db = client.db('Kolam');
    const collection = db.collection('kolam_mock');

    const projectData = {
      project_title: req.body.project_title,
      description: req.body.description,
      start_date: req.body.start_date,
      end_date: req.body.end_date,
      project_image: req.body.project_image || null
    };

    const result = await collection.insertOne(projectData);
    res.status(201).json({
      message: 'Project added successfully',
      projectId: result.insertedId
    });
  } catch (error) {
    console.error("Error adding project:", error);
    res.status(500).json({ error: 'Failed to add project' });
  }
});

// API endpoint for login (basic implementation)
app.post('/api/login', async (req, res) => {
  try {
    const { username, password } = req.body;

    // Basic authentication (replace with proper auth system)
    if (username === 'admin' && password === 'admin123') {
      res.json({
        token: 'demo-token',
        user: { username: 'admin', role: 'admin' }
      });
    } else {
      res.status(401).json({ error: 'Invalid credentials' });
    }
  } catch (error) {
    console.error("Login error:", error);
    res.status(500).json({ error: 'Login failed' });
  }
});

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.json({ status: 'Server is running', timestamp: new Date().toISOString() });
});

// Root endpoint
app.get('/', (req, res) => {
  res.json({
    message: 'Kolam Ephemeral Backend API',
    version: '1.0.0',
    endpoints: {
      'GET /api/projects': 'Fetch all projects',
      'POST /api/projects': 'Add new project',
      'POST /api/login': 'User login',
      'GET /api/health': 'Health check'
    }
  });
});

app.listen(port, () => {
  console.log(`Server running on port ${port}`);
});

// Graceful shutdown
process.on('SIGINT', async () => {
  console.log('Shutting down gracefully...');
  await client.close();
  process.exit(0);
});
