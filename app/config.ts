const config =
  process.env.NODE_ENV === 'development'
    ? {
        isProd: false,
        coreApiProtected: 'http://89.116.33.75/api/protected',
        coreApiPublic: 'http://89.116.33.75/api/public'
        // coreApiProtected: 'http://localhost:8000/api/protected',
        // coreApiPublic: 'http://localhost:8000/api/public'
      }
    : {
        isProd: true,
        coreApiProtected: 'http://localhost:8000/api/protected',
        coreApiPublic: 'http://localhost:8000/api/public'
      };

export default config;
