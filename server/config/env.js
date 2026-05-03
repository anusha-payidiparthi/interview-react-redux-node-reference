export const env = {
  host: process.env.HOST || '127.0.0.1',
  port: Number(process.env.PORT || 4173),
  nodeEnv: process.env.NODE_ENV || 'development',
  clientDir: new URL('../../client/', import.meta.url),
  fakeJwtSecret: process.env.FAKE_JWT_SECRET || 'interview-reference-secret'
};

export const isProduction = env.nodeEnv === 'production';
