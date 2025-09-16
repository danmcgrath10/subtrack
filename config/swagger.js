import swaggerJsdoc from 'swagger-jsdoc';
import swaggerUi from 'swagger-ui-express';

const options = {
  definition: {
    openapi: '3.0.0',
    info: {
      title: 'SubTrack API',
      version: '1.0.0',
      description: 'A comprehensive subscription management API for tracking, managing, and monitoring recurring subscriptions with automated email reminders and workflow automation.',
      contact: {
        name: 'Daniel McGrath',
        email: 'daniel@example.com',
      },
      license: {
        name: 'MIT',
        url: 'https://opensource.org/licenses/MIT',
      },
    },
    servers: [
      {
        url: 'http://localhost:3000',
        description: 'Development server',
      },
      {
        url: 'https://api.subtrack.com',
        description: 'Production server',
      },
    ],
    components: {
      securitySchemes: {
        bearerAuth: {
          type: 'http',
          scheme: 'bearer',
          bearerFormat: 'JWT',
          description: 'Enter JWT token in the format: Bearer <token>',
        },
      },
      schemas: {
        User: {
          type: 'object',
          required: ['name', 'email', 'password'],
          properties: {
            _id: {
              type: 'string',
              description: 'Unique identifier for the user',
              example: '507f1f77bcf86cd799439011',
            },
            name: {
              type: 'string',
              minLength: 3,
              maxLength: 50,
              description: 'User full name',
              example: 'John Doe',
            },
            email: {
              type: 'string',
              format: 'email',
              minLength: 6,
              maxLength: 255,
              description: 'User email address',
              example: 'john.doe@example.com',
            },
            password: {
              type: 'string',
              minLength: 6,
              maxLength: 255,
              description: 'User password (hashed in database)',
              example: 'securePassword123',
            },
            createdAt: {
              type: 'string',
              format: 'date-time',
              description: 'User creation timestamp',
            },
            updatedAt: {
              type: 'string',
              format: 'date-time',
              description: 'User last update timestamp',
            },
          },
        },
        Subscription: {
          type: 'object',
          required: ['name', 'price', 'currency', 'category', 'paymentMethod', 'startDate'],
          properties: {
            _id: {
              type: 'string',
              description: 'Unique identifier for the subscription',
              example: '507f1f77bcf86cd799439012',
            },
            name: {
              type: 'string',
              minLength: 3,
              maxLength: 100,
              description: 'Subscription service name',
              example: 'Netflix Premium',
            },
            price: {
              type: 'number',
              minimum: 0,
              maximum: 1000,
              description: 'Subscription price',
              example: 15.99,
            },
            currency: {
              type: 'string',
              enum: ['USD', 'EUR', 'GBP', 'CAD', 'AUD', 'NZD', 'CHF', 'JPY', 'CNY', 'RMB'],
              default: 'USD',
              description: 'Currency code',
              example: 'USD',
            },
            frequency: {
              type: 'string',
              enum: ['Daily', 'Weekly', 'Monthly', 'Yearly'],
              default: 'Monthly',
              description: 'Billing frequency',
              example: 'Monthly',
            },
            category: {
              type: 'string',
              enum: ['sports', 'entertainment', 'health', 'fitness', 'technology', 'gaming', 'music', 'books', 'food', 'travel'],
              description: 'Subscription category',
              example: 'entertainment',
            },
            paymentMethod: {
              type: 'string',
              description: 'Payment method details',
              example: 'Credit Card ending in 1234',
            },
            status: {
              type: 'string',
              enum: ['active', 'inactive', 'cancelled'],
              default: 'active',
              description: 'Subscription status',
              example: 'active',
            },
            startDate: {
              type: 'string',
              format: 'date',
              description: 'Subscription start date',
              example: '2024-01-01',
            },
            renewalDate: {
              type: 'string',
              format: 'date',
              description: 'Next renewal date (auto-calculated)',
              example: '2024-02-01',
            },
            user: {
              type: 'string',
              description: 'User ID who owns this subscription',
              example: '507f1f77bcf86cd799439011',
            },
            createdAt: {
              type: 'string',
              format: 'date-time',
              description: 'Subscription creation timestamp',
            },
            updatedAt: {
              type: 'string',
              format: 'date-time',
              description: 'Subscription last update timestamp',
            },
          },
        },
        Error: {
          type: 'object',
          properties: {
            success: {
              type: 'boolean',
              example: false,
            },
            message: {
              type: 'string',
              description: 'Error message',
              example: 'Validation failed',
            },
            errors: {
              type: 'array',
              items: {
                type: 'object',
                properties: {
                  field: {
                    type: 'string',
                    example: 'email',
                  },
                  message: {
                    type: 'string',
                    example: 'Email is required',
                  },
                },
              },
            },
          },
        },
        SuccessResponse: {
          type: 'object',
          properties: {
            success: {
              type: 'boolean',
              example: true,
            },
            message: {
              type: 'string',
              description: 'Success message',
              example: 'Operation completed successfully',
            },
            data: {
              type: 'object',
              description: 'Response data',
            },
          },
        },
      },
    },
    security: [
      {
        bearerAuth: [],
      },
    ],
  },
  apis: ['./routes/*.js', './controllers/*.js'], // paths to files containing OpenAPI definitions
};

const specs = swaggerJsdoc(options);

export { specs, swaggerUi };
