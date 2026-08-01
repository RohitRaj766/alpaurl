export const swaggerSpec = {
  openapi: '3.0.0',
  info: {
    title: 'AlpaURL - API Gateway Spec',
    version: '1.0.0',
    description: 'Central Gateway routing documentation for AlpaURL SaaS microservices',
  },
  servers: [
    {
      url: 'http://localhost:8000',
      description: 'Local Gateway Server',
    },
  ],
  paths: {
    '/health': {
      get: {
        summary: 'Gateway Health Check',
        responses: { '200': { description: 'Gateway is healthy' } },
      },
    },
  },
};
