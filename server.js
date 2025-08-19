const express = require('express');
const WebSocket = require('ws');

console.log('🚀 Starting Railway Voice Server...');
console.log('Environment variables:', {
  PORT: process.env.PORT,
  NODE_ENV: process.env.NODE_ENV,
  SUPABASE_URL: process.env.SUPABASE_URL ? '✅ Set' : '❌ Missing',
  SUPABASE_SERVICE_ROLE_KEY: process.env.SUPABASE_SERVICE_ROLE_KEY ? '✅ Set' : '❌ Missing',
  DEEPGRAM_API_KEY: process.env.DEEPGRAM_API_KEY ? '✅ Set' : '❌ Missing'
});

// Create Express app
const app = express();

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Basic routes
app.get('/', (req, res) => {
  res.json({
    message: 'Railway Voice Server is running!',
    timestamp: new Date().toISOString(),
    status: 'healthy'
  });
});

app.get('/health', (req, res) => {
  res.json({
    status: 'healthy',
    timestamp: new Date().toISOString(),
    uptime: process.uptime()
  });
});

app.get('/test', (req, res) => {
  res.json({
    message: 'Test endpoint working! - FRESH DEPLOYMENT',
    timestamp: new Date().toISOString(),
    env: {
      SUPABASE_URL: process.env.SUPABASE_URL ? '✅ Set' : '❌ Missing',
      SUPABASE_SERVICE_ROLE_KEY: process.env.SUPABASE_SERVICE_ROLE_KEY ? '✅ Set' : '❌ Missing',
      DEEPGRAM_API_KEY: process.env.DEEPGRAM_API_KEY ? '✅ Set' : '❌ Missing'
    }
  });
});

// Start server
const port = process.env.PORT || 3000;
console.log(`Starting server on port ${port}...`);

try {
  const server = app.listen(port, '0.0.0.0', () => {
    console.log(`🚀 Railway Voice Server running on port ${port}`);
    console.log(`🏥 Health check: http://localhost:${port}/health`);
    console.log(`🔧 Environment: ${process.env.NODE_ENV || 'development'}`);
  });
  
  server.on('error', (error) => {
    console.error('Server error:', error);
    process.exit(1);
  });
  
} catch (error) {
  console.error('Failed to start server:', error);
  process.exit(1);
}
