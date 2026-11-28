# Codegram

A social platform where users can connect, share posts, and interact with each other.

Codegram is a backend-focused social media project built to provide a structured, secure, and scalable foundation for social networking features.

## Features

### Authentication

- User registration and login.
- Password hashing with Bcrypt.
- JWT-based authentication.
- HttpOnly Cookie-based token storage.
- Input validation using Zod.
- Authentication rate limiting.

### Posts

- Create posts.
- Retrieve posts.
- Update posts.
- Delete posts.
- Associate posts with their authors.

### Security

- HTTP security headers with Helmet.
- CORS configuration.
- Rate limiting.
- Centralized error handling.
- Secure password storage.
- Request validation.

### Developer Experience

- Structured project architecture.
- Centralized logging with Pino.
- Environment-based configuration.
- Prisma ORM for database operations.

## Tech Stack

| Technology         | Purpose                                     |
| ------------------ | ------------------------------------------- |
| Node.js            | JavaScript runtime                          |
| Express.js         | Backend framework                           |
| MySQL / MariaDB    | Database                                    |
| Prisma ORM         | Database management                         |
| JWT                | Authentication                              |
| Bcrypt             | Password hashing                            |
| Zod                | Data validation                             |
| Helmet             | HTTP security headers                       |
| Express Rate Limit | Request rate limiting                       |
| Pino               | Logging                                     |
| Socket.IO          | Real-time communication (planned)           |
| Multer & Sharp     | File uploads and image processing (planned) |
| Nodemailer         | Email services (planned)                    |

## Project Structure

```text
Codegram/
├── prisma/
│   └── schema.prisma
├── src/
│   ├── config/
│   ├── controllers/
│   ├── middlewares/
│   ├── routers/
│   ├── schema/
│   ├── services/
│   ├── utils/
│   └── app.js
├── server.js
├── package.json
└── .env
```

## Getting Started

### 1. Clone the repository

```bash
git clone https://github.com/AnasNexus/Codegram.git
cd Codegram
```

### 2. Install dependencies

```bash
npm install
```

### 3. Configure environment variables

Create a `.env` file in the project root:

```env
PORT=3000
NODE_ENV=development

DATABASE_URL="mysql://USER:PASSWORD@localhost:3306/codegram"

DB_HOST=localhost
DB_PORT=3306
DB_USER=your_database_user
DB_PASSWORD=your_database_password
DB_NAME=codegram

JWT_SECRET=your_secure_random_secret
JWT_EXPIRES_IN=1d

BCRYPT_SALT_ROUNDS=12

CLIENT_URL=http://localhost:5173
```

Replace the database credentials and configuration values with your own.

### 4. Generate Prisma Client

```bash
npx prisma generate
```

### 5. Run database migrations

```bash
npx prisma migrate dev
```

### 6. Start the server

Development:

```bash
npm run dev
```

Production:

```bash
npm start
```

The server will run at:

```text
http://localhost:3000
```

## API Routes

Base URL: `/api`

### Authentication

| Method | Endpoint         | Description         |
| ------ | ---------------- | ------------------- |
| POST   | `/auth/register` | Register a new user |
| POST   | `/auth/login`    | Log in              |
| POST   | `/auth/logout`   | Log out             |

### Posts

| Method | Endpoint                 | Description    |
| ------ | ------------------------ | -------------- |
| POST   | `/posters/add-poster`    | Create a post  |
| GET    | `/posters/get-posters`   | Retrieve posts |
| PUT    | `/posters/update-poster` | Update a post  |
| DELETE | `/posters/remove-poster` | Delete a post  |

_Endpoint implementation and authentication protection are still being developed._

## Development Roadmap

- [x] Initial backend architecture
- [x] Database schema with Prisma
- [x] User registration and login implementation
- [x] Zod validation
- [x] Centralized error handling
- [x] Logging with Pino
- [x] Basic security middleware
- [ ] Complete JWT authentication
- [ ] CSRF protection
- [ ] Complete posts functionality
- [ ] Authorization and post ownership
- [ ] Comments and likes
- [ ] Real-time messaging with Socket.IO
- [ ] Image uploads and processing
- [ ] Email verification
- [ ] Password recovery
- [ ] Automated testing

## Project Status

**In Development**

Codegram is an ongoing learning and development project. Features, APIs, and security configurations are continuously being improved.

## Author

**Anas Abu Mallouh**

GitHub: [@AnasNexus](https://github.com/AnasNexus)

---

Made with JavaScript and Node.js.
