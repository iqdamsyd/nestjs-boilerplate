export default () => ({
  app_env: process.env.APP_ENV || 'development',
  app_port: process.env.APP_PORT ? parseInt(process.env.APP_PORT, 10) : 3000,
  database: {
    type: process.env.DATABASE_TYPE || 'postgres',
    host: process.env.DATABASE_HOST || 'localhost',
    port: process.env.DATABASE_PORT
      ? parseInt(process.env.DATABASE_PORT, 10)
      : 5432,
    username: process.env.DATABASE_USERNAME || 'username',
    password: process.env.DATABASE_PASSWORD || 'password',
    name: process.env.DATABASE_NAME || 'boilerplate_db',
  },
  typeorm_sync: process.env.TYPEORM_SYNC
    ? process.env.TYPEORM_SYNC == 'true'
      ? true
      : false
    : false,
});
