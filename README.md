# SubTrack - Subscription Management API

A robust, enterprise-grade subscription tracking and management system built with Node.js, Express, and MongoDB. This API provides comprehensive subscription lifecycle management with automated email reminders, security features, and workflow automation.

## Overview

SubTrack is a full-featured subscription management platform designed to help users track, manage, and monitor their recurring subscriptions. The system provides automated renewal reminders, expense tracking, and comprehensive subscription analytics.

## Key Features

### Core Functionality
- **User Authentication & Authorization**: Secure JWT-based authentication with bcrypt password hashing
- **Subscription Management**: Complete CRUD operations for subscription tracking
- **Multi-Currency Support**: Support for 10 major currencies (USD, EUR, GBP, CAD, AUD, NZD, CHF, JPY, CNY, RMB)
- **Flexible Billing Cycles**: Daily, weekly, monthly, and yearly subscription frequencies
- **Category Organization**: 10 predefined categories for better subscription organization
- **Status Tracking**: Active, inactive, and cancelled subscription states

### Advanced Features
- **Automated Email Reminders**: Intelligent workflow-based reminder system using Upstash Workflows
- **Smart Renewal Detection**: Automatic renewal date calculation and status updates
- **Security & Rate Limiting**: Arcjet-powered security with bot detection and rate limiting
- **Email Notifications**: Professional HTML email templates with responsive design
- **Workflow Automation**: Background job processing for subscription reminders

### Security & Performance
- **API Security**: Shield protection, bot detection, and token bucket rate limiting
- **Data Validation**: Comprehensive input validation and sanitization
- **Error Handling**: Centralized error handling with proper HTTP status codes
- **Database Transactions**: ACID compliance for critical operations
- **Environment Configuration**: Secure environment variable management

## Technology Stack

### Backend
- **Node.js** - Runtime environment
- **Express.js** - Web application framework
- **MongoDB** - NoSQL database with Mongoose ODM
- **JWT** - JSON Web Tokens for authentication
- **bcryptjs** - Password hashing and security

### Security & Monitoring
- **Arcjet** - API security, rate limiting, and bot detection
- **Upstash Workflows** - Serverless workflow automation
- **QStash** - Message queue for reliable job processing

### Email & Notifications
- **Nodemailer** - Email delivery service
- **Custom HTML Templates** - Professional, responsive email designs

### Development Tools
- **ESLint** - Code linting and quality assurance
- **Nodemon** - Development server with hot reloading
- **dotenv** - Environment variable management
- **Swagger/OpenAPI** - Interactive API documentation and testing

## API Endpoints

### Authentication
```
POST /api/v1/auth/signup     - User registration
POST /api/v1/auth/signin     - User login
POST /api/v1/auth/signout    - User logout
```

### User Management
```
GET  /api/v1/users/profile   - Get user profile
PUT  /api/v1/users/profile   - Update user profile
```

### Subscription Management
```
GET    /api/v1/subscriptions           - Get all user subscriptions
GET    /api/v1/subscriptions/:id       - Get specific subscription
POST   /api/v1/subscriptions           - Create new subscription
PUT    /api/v1/subscriptions/:id       - Update subscription
DELETE /api/v1/subscriptions/:id       - Delete subscription
```

### Workflow Automation
```
POST /api/v1/workflows/subscription/reminder - Trigger reminder workflow
```

### API Documentation
```
GET  /api-docs - Interactive API documentation (Swagger UI)
```

## Data Models

### User Schema
- **name**: String (3-50 characters)
- **email**: String (unique, validated email format)
- **password**: String (hashed with bcrypt)

### Subscription Schema
- **name**: String (3-100 characters)
- **price**: Number (0-1000 range)
- **currency**: Enum (10 supported currencies)
- **frequency**: Enum (Daily, Weekly, Monthly, Yearly)
- **category**: Enum (10 predefined categories)
- **paymentMethod**: String
- **status**: Enum (active, inactive, cancelled)
- **startDate**: Date (validated to be in past)
- **renewalDate**: Date (auto-calculated based on frequency)
- **user**: ObjectId reference to User

## Installation & Setup

### Prerequisites
- Node.js (v16 or higher)
- MongoDB database
- Email service provider (SMTP configuration)

### Environment Variables
Create a `.env` file with the following variables:

```env
# Server Configuration
PORT=3000
SERVER_URL=http://localhost:3000

# Database
MONGODB_URI=mongodb://localhost:27017/subscription-tracker

# Authentication
JWT_SECRET=your-jwt-secret-key
JWT_EXPIRES_IN=7d

# Security (Arcjet)
ARCJET_KEY=your-arcjet-key

# Workflow Automation (Upstash)
QSTASH_TOKEN=your-qstash-token
QSTASH_URL=https://qstash.upstash.io

# Email Configuration
SMTP_HOST=your-smtp-host
SMTP_PORT=587
SMTP_USER=your-smtp-username
SMTP_PASS=your-smtp-password
```

### Installation Steps

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd subscription-tracker
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Configure environment variables**
   ```bash
   cp .env.example .env
   # Edit .env with your configuration
   ```

4. **Start the development server**
   ```bash
   npm run dev
   ```

5. **Start the production server**
   ```bash
   npm start
   ```

6. **Access API Documentation**
   - Open your browser and navigate to `http://localhost:3000/api-docs`
   - Explore the interactive Swagger UI documentation
   - Test API endpoints directly from the documentation interface

## Usage Examples

### Creating a Subscription
```javascript
POST /api/v1/subscriptions
Content-Type: application/json
Authorization: Bearer <jwt-token>

{
  "name": "Netflix Premium",
  "price": 15.99,
  "currency": "USD",
  "frequency": "Monthly",
  "category": "entertainment",
  "paymentMethod": "Credit Card ending in 1234",
  "startDate": "2024-01-01"
}
```

### Response
```javascript
{
  "success": true,
  "message": "Subscription created successfully",
  "data": {
    "subscription": {
      "_id": "...",
      "name": "Netflix Premium",
      "price": 15.99,
      "renewalDate": "2024-02-01T00:00:00.000Z",
      "status": "active",
      // ... other fields
    },
    "workflowRunId": "workflow-run-id"
  }
}
```

## API Documentation

The SubTrack API includes comprehensive interactive documentation powered by Swagger/OpenAPI 3.0. The documentation provides:

- **Interactive Testing**: Test all endpoints directly from the browser
- **Request/Response Examples**: Detailed examples for all API operations
- **Authentication Guide**: Step-by-step instructions for JWT authentication
- **Schema Definitions**: Complete data models and validation rules
- **Error Handling**: Comprehensive error response documentation

### Accessing Documentation

1. **Development**: `http://localhost:3000/api-docs`
2. **Production**: `https://your-domain.com/api-docs`

### Key Features

- **Real-time Testing**: Execute API calls directly from the documentation
- **Authentication Support**: Built-in JWT token management
- **Schema Validation**: Visual representation of all data models
- **Error Codes**: Complete list of HTTP status codes and error responses
- **Code Generation**: Generate client SDKs in multiple languages

## Architecture Highlights

### Security Implementation
- **Multi-layer Security**: Arcjet provides shield protection, bot detection, and rate limiting
- **Authentication**: JWT tokens with configurable expiration
- **Password Security**: bcrypt hashing with salt rounds
- **Input Validation**: Comprehensive validation on all endpoints
- **Authorization**: User-based access control for all resources

### Workflow Automation
- **Upstash Workflows**: Serverless workflow engine for reliable job processing
- **Email Scheduling**: Intelligent reminder scheduling based on renewal dates
- **Retry Logic**: Built-in retry mechanisms for failed operations
- **Background Processing**: Non-blocking workflow execution

### Database Design
- **MongoDB**: Flexible schema design for subscription data
- **Mongoose ODM**: Type-safe database operations
- **Indexing**: Optimized queries with proper indexing
- **Transactions**: ACID compliance for critical operations

## Performance & Scalability

- **Rate Limiting**: Configurable rate limits to prevent abuse
- **Database Optimization**: Efficient queries with proper indexing
- **Workflow Processing**: Asynchronous job processing for better performance
- **Error Handling**: Graceful error handling with proper HTTP status codes
- **Monitoring**: Built-in logging and error tracking

## Development & Deployment

### Code Quality
- **ESLint Configuration**: Enforced code standards
- **Modular Architecture**: Clean separation of concerns
- **Error Middleware**: Centralized error handling
- **Environment Configuration**: Secure configuration management

### Production Considerations
- **Environment Variables**: Secure configuration management
- **Database Connection**: Optimized MongoDB connection handling
- **Logging**: Comprehensive logging for monitoring and debugging
- **Health Checks**: Built-in health check endpoints

## Contributing

This project follows industry best practices for:
- Code organization and modularity
- Security implementation
- Error handling and validation
- API design and documentation
- Database schema design
- Workflow automation

## License

This project is developed as a professional portfolio piece demonstrating full-stack development capabilities, security implementation, and modern web application architecture.

---

**Developer**: Daniel McGrath  
**Technologies**: Node.js, Express, MongoDB, JWT, Arcjet, Upstash Workflows  
**Architecture**: RESTful API, Microservices, Workflow Automation
