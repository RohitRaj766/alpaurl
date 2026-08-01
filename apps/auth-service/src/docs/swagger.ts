export const swaggerSpec = {
  openapi: '3.0.0',
  info: {
    title: 'AlpaURL - Auth Service API',
    version: '1.0.0',
    description: 'Authentication Microservice API Documentation for AlpaURL',
  },
  servers: [
    {
      url: 'http://localhost:3001',
      description: 'Local Development Server',
    },
  ],
  paths: {
    '/health': {
      get: {
        summary: 'Health Check Endpoint',
        description: 'Returns uptime, system status, and database connectivity status.',
        responses: {
          '200': {
            description: 'Service is healthy',
          },
          '503': {
            description: 'Service or database is unhealthy',
          },
        },
      },
    },
  },
};
