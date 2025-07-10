import express from 'express';
import cors from 'cors';
import routes from './routes';
import { initServerDatabase } from './database';

const app = express();
const PORT = process.env.PORT || 3001;

// Middleware
app.use(cors({
  origin: ['http://localhost:8081', 'http://localhost:3000'],
  credentials: true
}));
app.use(express.json());

// Routes
app.use('/api', routes);

// Health check
app.get('/', (req, res) => {
  res.json({
    message: '🎭 Molière API Server',
    version: '1.0.0',
    endpoints: {
      health: '/api/health',
      plays: '/api/plays',
      characters: '/api/characters',
      verses: '/api/verses',
      search: '/api/search'
    }
  });
});

// Initialize database and start server
const startServer = () => {
  try {
    // Initialize SQLite database
    initServerDatabase();

    // Start Express server
    app.listen(PORT, () => {
      console.log(`🚀 Molière API Server running on http://localhost:${PORT}`);
      console.log(`📊 Health check: http://localhost:${PORT}/api/health`);
      console.log(`🎭 API docs: http://localhost:${PORT}/`);
    });
  } catch (error) {
    console.error('❌ Failed to start server:', error);
    process.exit(1);
  }
};

// Handle graceful shutdown
process.on('SIGINT', () => {
  console.log('\n🛑 Shutting down server...');
  process.exit(0);
});

process.on('SIGTERM', () => {
  console.log('\n🛑 Shutting down server...');
  process.exit(0);
});

// Start the server
startServer();