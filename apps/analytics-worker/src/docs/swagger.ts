export const swaggerSpec = {
  openapi: '3.0.0',
  info: {
    title: 'AlpaURL - Analytics Worker Health API',
    version: '1.0.0',
    description: 'Background Analytics Worker Health Endpoint for AlpaURL',
  },
  paths: {
    '/health': {
      get: {
        summary: 'Health Check Endpoint',
        responses: {
          '200': { description: 'Worker is healthy and connected to Redis' },
        },
      },
    },
  },
};
