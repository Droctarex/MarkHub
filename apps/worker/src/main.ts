import pino from 'pino';

const logger = pino({
  level: process.env.LOG_LEVEL || 'info',
  transport: {
    target: 'pino-pretty',
    options: {
      colorize: true,
    },
  },
});

const redisUrl = process.env.REDIS_URL || 'redis://localhost:6379';

logger.info(`Starting MarkHub Worker`);
logger.info(`Redis URL: ${redisUrl}`);

// Initialize processors
logger.info('Worker initialized successfully');
