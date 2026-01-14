export default {

  environment: process.env.ENVIRONMENT || 'production',
  port: process.env.PORT,
  jwtSecret: process.env.JWT_SECRET,

  googleClientId: process.env.GOOGLE_CLIENT_ID,
  googleClientSecret: process.env.GOOGLE_CLIENT_SECRET,

  DB: {
    URI: process.env.SQLITE_URI || 'database.sqlite',
  }

};