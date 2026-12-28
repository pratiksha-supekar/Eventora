# Eventora – Event Booking & Management System

Backend project built with Java 17, Spring Boot 3.4.5, Spring Data JPA, Spring Security, JWT, MySQL and OpenAPI/Swagger.

## Requirements
- JDK 17
- MySQL 8+
- Maven 3.9+ (or included Maven wrapper)

## Configure database
Create the database:
```sql
CREATE DATABASE eventora_db;
```
Set environment variables in Windows PowerShell:
```powershell
$env:DB_USERNAME="root"
$env:DB_PASSWORD="your_mysql_password"
$env:JWT_SECRET="replace_with_a_long_random_secret_at_least_32_bytes"
```
Defaults are for local development only. Do not commit real passwords or JWT secrets.

## Run
```powershell
.\mvnw.cmd clean spring-boot:run
```
Base URL: `http://localhost:8080`  
Swagger UI: `http://localhost:8080/swagger-ui.html`  
OpenAPI JSON: `http://localhost:8080/v3/api-docs`

## Authentication and roles
1. Register at `POST /api/auth/register`.
2. Login at `POST /api/auth/login`.
3. Send `Authorization: Bearer <token>` to protected APIs.

Public registration always creates `USER`. Promote a trusted account locally using MySQL:
```sql
UPDATE users SET role = 'ADMIN' WHERE email = 'admin@example.com';
UPDATE users SET role = 'ORGANIZER' WHERE email = 'organizer@example.com';
```
Log in again after changing a role to obtain a token with the new role.

## Main API endpoints
| Method | Endpoint | Access |
|---|---|---|
| POST | `/api/auth/register` | Public |
| POST | `/api/auth/login` | Public |
| GET | `/api/events` | Public |
| GET | `/api/events/{id}` | Public |
| GET | `/api/events/search?title=music` | Public |
| POST/PUT/DELETE | `/api/events` and `/api/events/{id}` | ORGANIZER / ADMIN |
| GET | `/api/categories` | Public |
| POST/PUT/DELETE | `/api/categories` and `/api/categories/{id}` | ADMIN |
| GET | `/api/venues` | Public |
| POST/PUT/DELETE | `/api/venues` and `/api/venues/{id}` | ADMIN |
| GET/PUT | `/api/users/profile` | Authenticated user |
| POST/GET | `/api/bookings` | Authenticated user |
| GET | `/api/bookings/{id}` | Booking owner |
| PUT | `/api/bookings/{id}/cancel` | Booking owner |
| GET | `/api/admin/dashboard` | ADMIN |
| GET | `/api/admin/users` | ADMIN |
| GET | `/api/admin/bookings` | ADMIN |

## Booking/payment note
Bookings reserve seats and remain `PENDING` for payment. No real payment gateway is connected. Production requires a verified payment provider and webhook flow.

## CORS
Permitted local Vite origins: `http://localhost:5173` and `http://127.0.0.1:5173`. Update centralized CORS configuration for deployment.

## Production follow-up
Add Flyway/Liquibase migrations, HTTPS, rate limiting, refresh-token/revocation strategy, payment gateway integration, audit logging, pagination and comprehensive automated tests.
