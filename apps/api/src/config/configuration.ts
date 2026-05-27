export type AppConfig = {
  nodeEnv: string;
  host: string;
  port: number;
  corsOrigin: string;
  databaseUrl: string;
  redisUrl: string;
  bullmqPrefix: string;
  logLevel: string;
  mailFrom: string;
  storeOrderEmail: string;
  smtp: {
    host?: string;
    port: number;
    secure: boolean;
    user?: string;
    pass?: string;
  };
};

export default (): AppConfig => ({
  nodeEnv: process.env.NODE_ENV ?? 'development',
  host: process.env.API_HOST ?? '0.0.0.0',
  port: parseInt(process.env.API_PORT ?? '3001', 10),
  corsOrigin: process.env.CORS_ORIGIN ?? 'http://localhost:3000',
  databaseUrl: process.env.DATABASE_URL ?? '',
  redisUrl: process.env.REDIS_URL ?? 'redis://localhost:6379',
  bullmqPrefix: process.env.BULLMQ_PREFIX ?? 'monolith',
  logLevel: process.env.LOG_LEVEL ?? 'info',
  mailFrom: process.env.MAIL_FROM ?? 'The Enchanted Labyrinth <orders@enchanted-labyrinth.local>',
  storeOrderEmail: process.env.STORE_ORDER_EMAIL ?? 'store@enchanted-labyrinth.local',
  smtp: {
    host: process.env.SMTP_HOST,
    port: parseInt(process.env.SMTP_PORT ?? '587', 10),
    secure: (process.env.SMTP_SECURE ?? 'false') === 'true',
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASS,
  },
});
