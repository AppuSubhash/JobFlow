# JobFlow

A Job Application Tracking System built using Node.js, Express.js, and MySQL following the MVC architecture.

## Features

- RESTful APIs
- CRUD Operations
- MVC Architecture
- MySQL Database
- Environment Variables (.env)
- Postman Tested

## Tech Stack

- Node.js
- Express.js
- MySQL
- JavaScript (ES Modules)
- Git
- Postman

## Folder Structure

```
src
 ├── config
 ├── controllers
 ├── database
 ├── middleware
 ├── models
 ├── routes
 ├── app.js
 └── server.js
```

## API Endpoints

| Method | Endpoint | Description |
|---------|----------|-------------|
| GET | /jobs | Get all jobs |
| GET | /jobs/:id | Get a single job |
| POST | /jobs | Create a new job |
| PUT | /jobs/:id | Update a job |
| DELETE | /jobs/:id | Delete a job |

## Future Enhancements

- JWT Authentication
- Authorization
- Validation Middleware
- Global Error Handling
- Search & Filtering
- Pagination
- File Uploads
- React Frontend
