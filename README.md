# Quill Backend

A robust Spring Boot backend for the Quill application featuring user authentication, post creation, and commenting functionalities.

## Features

- **User Authentication**: Secure registration and login using JWT (JSON Web Tokens).
- **Post Management**: Full CRUD operations for creating, reading, updating, and deleting posts.
- **Tag Integration**: Ability to tag posts and filter posts by specific tags.
- **Comment System**: Users can add comments to posts and view comments thread on individual posts.
- **Relational Data Mapping**: JPA/Hibernate mapping with PostgreSQL database.

## Technologies Used

- Java 17+
- Spring Boot 3+ (Spring Web, Spring Security, Spring Data JPA)
- PostgreSQL
- Maven (Build Tool)

## Getting Started

### Prerequisites

- Java installed on your machine.
- PostgreSQL database server running locally or remotely.

### Configuration

The project expects a PostgreSQL database named `quill_db` by default. 

1. Ensure the PostgreSQL service is active.
2. Update the credentials in your `src/main/resources/application.properties` or `application.yml` file appropriately:
   ```properties
   spring.datasource.url=jdbc:postgresql://localhost:5432/quill_db
   spring.datasource.username=your_username
   spring.datasource.password=your_password
   ```
   *Note: Configuration files are ignored by git to protect credentials.*

### Running the Application

Use the Maven wrapper included in the project:

```bash
# Clean and run the application
./mvnw clean spring-boot:run
```

By default, the application runs on port `8080`.

## API Endpoints Overview

### Authentication

- `POST /auth/register` - Register a new user
- `POST /auth/login` - Authenticate a user and receive a JWT

### Posts

- `GET /posts` - Get all posts
- `POST /posts` - Create a new post
- `GET /posts/{id}` - Get a post by its ID
- `PUT /posts/{id}` - Update an existing post
- `DELETE /posts/{id}` - Delete a post
- `GET /posts/tag/{tagName}` - Get all posts associated with a specific tag

### Comments

- `GET /posts/{postId}/comments` - Get all comments for a specific post
- `POST /posts/{postId}/comments` - Add a new comment to a specific post

## License
MIT License
