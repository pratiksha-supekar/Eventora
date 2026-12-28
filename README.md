# Eventora – Event Booking & Management System

Eventora is a full-stack web application designed to make event discovery, booking, and management easier. Users can explore events, book tickets, and manage their bookings. Organizers can manage events, while administrators can manage users, categories, venues, and organizer approvals.

The project is developed using **React, Java Spring Boot, Spring Security, JWT Authentication, and MySQL**.

## Features

### 1. User Features
- User registration and login.
- Secure authentication using JWT.
- Browse available events.
- View event details.
- Book event tickets.
- View and manage bookings.
- User profile management.

### 2. Organizer Features
- Apply for organizer access.
- Manage events.
- Create, update, and delete events.
- Manage event-related information.
- View bookings for organized events.

### 3. Admin Features
- Admin login and dashboard.
- Manage users.
- Manage event categories.
- Manage venues.
- Review and approve organizer applications.
- Manage events and bookings.

### 4. Booking & Payment Features
- Event ticket booking.
- Booking quantity validation.
- Booking status management.
- Mock payment processing.
- Payment status tracking.

## Technologies Used

### Frontend
- React.js
- JavaScript
- HTML5
- CSS3
- Bootstrap
- React Router
- Vite

### Backend
- Java 17
- Spring Boot 3.4.5
- Spring Security
- Spring Data JPA
- Hibernate
- JWT Authentication
- Maven
- Lombok

### Database
- MySQL 8

### Development & Testing Tools
- IntelliJ IDEA
- Visual Studio Code
- Postman
- Swagger UI
- Git
- GitHub

## Project Structure

```text
Eventora/
│
├── src/
│   └── main/
│       ├── java/
│       │   └── com/eventora/
│       │       ├── config/
│       │       ├── controller/
│       │       ├── dto/
│       │       ├── entity/
│       │       ├── exception/
│       │       ├── repository/
│       │       ├── security/
│       │       └── service/
│       │
│       └── resources/
│           └── application.properties
│
├── eventora-frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── services/
│   │   └── assets/
│   ├── public/
│   └── package.json
│
├── pom.xml
└── README.md
```

## Installation and Setup

### Prerequisites

Install the following before running the project:

- Java JDK 17
- Node.js and npm
- MySQL 8
- IntelliJ IDEA
- Visual Studio Code (recommended)
- Git

### 1. Clone the Repository

```bash
git clone https://github.com/pratiksha-supekar/Eventora.git
```

Navigate to the project folder:

```bash
cd Eventora
```

### 2. Database Configuration

Start MySQL and create the database:

```sql
CREATE DATABASE eventora_db;
```

The application uses the database connection configured through environment variables.

### 3. Backend Configuration

Open the backend project in IntelliJ IDEA.

Navigate to:

```text
src/main/resources/application.properties
```

**Environment Variables**

Configure these variables in your IntelliJ Run Configuration:


Test scenarios include:

- User registration and login.
- JWT authentication.
- Event management.
- Category and venue management.
- Booking creation.
- Payment simulation.
- Admin and organizer operations.

## Authentication and Authorization

Eventora uses Spring Security and JSON Web Tokens (JWT) for authentication.

The application supports three user roles:

| Role | Access |
|---|---|
| USER | Browse events and book tickets |
| ORGANIZER | Manage events after authorization |
| ADMIN | Administrative operations |

Protected API endpoints require a valid JWT access token.

## Security

- Password-based authentication.
- JWT-based authentication.
- Role-based authorization.
- Protected API endpoints.
- Environment variables for sensitive configuration.
- No real payment gateway integration; payments are simulated.

## Future Enhancements

- Integration with a real payment gateway.
- Email notifications for bookings.
- Event reviews and ratings.
- Event search and filtering.
- Ticket QR code generation.
- Deployment and production monitoring.

## Developer

**Pratiksha Supekar**

GitHub: https://github.com/pratiksha-supekar

LinkedIn: https://www.linkedin.com/in/pratiksha-supekar-306a5027b/

