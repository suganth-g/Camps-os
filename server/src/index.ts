import http from 'http';
import app from './app';
import { env } from './config/env';
import prisma from './config/database';
import { initializeSocket } from './lib/socket';

const server = http.createServer(app);

// Initialize Socket.IO
initializeSocket(server);

const PORT = env.PORT || 5000;

async function bootstrap() {
  try {
    // Check DB connection
    await prisma.$connect();
    console.log('✅ Database connected successfully');

    server.listen(PORT, () => {
      console.log(`🚀 Server running on ${env.SERVER_URL}`);
      console.log(`🔌 Socket.IO enabled`);
      console.log(`🌍 Environment: ${env.NODE_ENV}`);
    });

    // Handle graceful shutdown
    const shutdown = async () => {
      console.log('Shutting down server...');
      await prisma.$disconnect();
      server.close(() => {
        console.log('Server closed');
        process.exit(0);
      });
    };

    process.on('SIGTERM', shutdown);
    process.on('SIGINT', shutdown);

  } catch (error) {
    console.error('❌ Failed to start server:', error);
    process.exit(1);
  }
}

bootstrap();
