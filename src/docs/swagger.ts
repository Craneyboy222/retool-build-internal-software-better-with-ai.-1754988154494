import swaggerJsDoc from 'swagger-jsdoc';

const swaggerOptions = {
  swaggerDefinition: {
    openapi: '3.0.0',
    info: {
      title: 'Enterprise Application API',
      version: '1.0.0',
      description: 'API documentation for the Enterprise Application',
      contact: {
        name: 'Support',
        email: 'support@enterpriseapp.com'
      }
    },
    servers: [
      {
        url: 'https://api.enterpriseapp.com',
        description: 'Production server'
      },
      {
        url: 'https://staging.api.enterpriseapp.com',
        description: 'Staging server'
      }
    ],
    security: [
      {
        bearerAuth: []
      }
    ]
  },
  apis: ['./src/docs/endpoints.md']
};

export const swaggerDocs = swaggerJsDoc(swaggerOptions);