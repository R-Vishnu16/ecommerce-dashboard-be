import swaggerJsdoc from 'swagger-jsdoc';

const options: swaggerJsdoc.Options = {
    definition: {
        openapi: '3.0.0',
        info: {
            title: 'E-Commerce Dashboard API',
            version: '1.0.0',
            description: 'Comprehensive API documentation for the E-Commerce Dashboard backend',
            contact: {
                name: 'API Support',
                email: 'support@ecommerce-dashboard.com',
            },
        },
        servers: [
            {
                url: 'http://localhost:5000',
                description: 'Development server',
            },
            {
                url: 'https://api.ecommerce-dashboard.com',
                description: 'Production server',
            },
        ],
        components: {
            securitySchemes: {
                bearerAuth: {
                    type: 'http',
                    scheme: 'bearer',
                    bearerFormat: 'JWT',
                    description: 'Enter your JWT token',
                },
            },
            schemas: {
                User: {
                    type: 'object',
                    properties: {
                        id: { type: 'string', format: 'uuid' },
                        name: { type: 'string' },
                        email: { type: 'string', format: 'email' },
                        role: {
                            type: 'string',
                            enum: ['SUPER_ADMIN', 'PRODUCT_MANAGER', 'ORDER_MANAGER', 'INVENTORY_MANAGER', 'CUSTOMER_SUPPORT', 'FINANCE_ANALYST'],
                        },
                        createdAt: { type: 'string', format: 'date-time' },
                        updatedAt: { type: 'string', format: 'date-time' },
                    },
                },
                Product: {
                    type: 'object',
                    properties: {
                        id: { type: 'string', format: 'uuid' },
                        name: { type: 'string' },
                        category: { type: 'string' },
                        price: { type: 'number', format: 'float' },
                        stock: { type: 'integer' },
                        status: {
                            type: 'string',
                            enum: ['ACTIVE', 'LOW_STOCK', 'OUT_OF_STOCK'],
                        },
                        createdAt: { type: 'string', format: 'date-time' },
                        updatedAt: { type: 'string', format: 'date-time' },
                    },
                },
                Customer: {
                    type: 'object',
                    properties: {
                        id: { type: 'string', format: 'uuid' },
                        name: { type: 'string' },
                        email: { type: 'string', format: 'email' },
                        phone: { type: 'string' },
                        segment: {
                            type: 'string',
                            enum: ['REGULAR', 'VIP', 'NEW'],
                        },
                        status: {
                            type: 'string',
                            enum: ['ACTIVE', 'INACTIVE'],
                        },
                        totalSpent: { type: 'number', format: 'float' },
                        createdAt: { type: 'string', format: 'date-time' },
                        updatedAt: { type: 'string', format: 'date-time' },
                    },
                },
                Order: {
                    type: 'object',
                    properties: {
                        id: { type: 'string', format: 'uuid' },
                        customerId: { type: 'string', format: 'uuid' },
                        total: { type: 'number', format: 'float' },
                        status: {
                            type: 'string',
                            enum: ['PENDING', 'DELIVERED', 'CANCELLED', 'RETURNED'],
                        },
                        payment: {
                            type: 'string',
                            enum: ['PAID', 'UNPAID', 'REFUNDED'],
                        },
                        createdAt: { type: 'string', format: 'date-time' },
                        updatedAt: { type: 'string', format: 'date-time' },
                    },
                },
                SuccessResponse: {
                    type: 'object',
                    properties: {
                        success: { type: 'boolean', example: true },
                        message: { type: 'string' },
                        data: { type: 'object' },
                    },
                },
                ErrorResponse: {
                    type: 'object',
                    properties: {
                        success: { type: 'boolean', example: false },
                        message: { type: 'string' },
                    },
                },
                RegisterRequest: {
                    type: 'object',
                    required: ['name', 'email', 'password'],
                    properties: {
                        name: { type: 'string', example: 'John Doe' },
                        email: { type: 'string', format: 'email', example: 'john@example.com' },
                        password: { type: 'string', format: 'password', example: 'SecurePass123!' },
                        role: {
                            type: 'string',
                            enum: ['SUPER_ADMIN', 'PRODUCT_MANAGER', 'ORDER_MANAGER', 'INVENTORY_MANAGER', 'CUSTOMER_SUPPORT', 'FINANCE_ANALYST'],
                            example: 'CUSTOMER_SUPPORT',
                        },
                    },
                },
                LoginRequest: {
                    type: 'object',
                    required: ['email', 'password'],
                    properties: {
                        email: { type: 'string', format: 'email', example: 'john@example.com' },
                        password: { type: 'string', format: 'password', example: 'SecurePass123!' },
                    },
                },
                CreateProductRequest: {
                    type: 'object',
                    required: ['name', 'category', 'price', 'stock'],
                    properties: {
                        name: { type: 'string', example: 'Wireless Mouse' },
                        category: { type: 'string', example: 'Electronics' },
                        price: { type: 'number', format: 'float', example: 29.99 },
                        stock: { type: 'integer', example: 100 },
                        status: {
                            type: 'string',
                            enum: ['ACTIVE', 'LOW_STOCK', 'OUT_OF_STOCK'],
                            example: 'ACTIVE',
                        },
                    },
                },
                CreateOrderRequest: {
                    type: 'object',
                    required: ['customerId', 'total'],
                    properties: {
                        customerId: { type: 'string', format: 'uuid' },
                        total: { type: 'number', format: 'float', example: 149.99 },
                        status: {
                            type: 'string',
                            enum: ['PENDING', 'DELIVERED', 'CANCELLED', 'RETURNED'],
                            example: 'PENDING',
                        },
                        payment: {
                            type: 'string',
                            enum: ['PAID', 'UNPAID', 'REFUNDED'],
                            example: 'UNPAID',
                        },
                    },
                },
                CreateCustomerRequest: {
                    type: 'object',
                    required: ['name', 'email', 'phone'],
                    properties: {
                        name: { type: 'string', example: 'Jane Smith' },
                        email: { type: 'string', format: 'email', example: 'jane@example.com' },
                        phone: { type: 'string', example: '+1234567890' },
                        segment: {
                            type: 'string',
                            enum: ['REGULAR', 'VIP', 'NEW'],
                            example: 'NEW',
                        },
                        status: {
                            type: 'string',
                            enum: ['ACTIVE', 'INACTIVE'],
                            example: 'ACTIVE',
                        },
                        totalSpent: { type: 'number', format: 'float', example: 0 },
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
    apis: ['./src/routes/*.ts'],
};

export const swaggerSpec = swaggerJsdoc(options);
