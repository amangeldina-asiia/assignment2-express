# Assignment 2: Personal Portfolio Management System

**Student:** Amangeldina Asiia
**Group:** SE-2508

## 1. Objective

The objective of this assignment is to develop a backend application using Node.js and Express.js for managing personal portfolio information.

## 2. Technologies Used

- Node.js
- Express.js
- JavaScript
- Postman

## 3. Project Structure

The application follows MVC architecture.

- **Models:** Manage profile data.
- **Controllers:** Handle application logic and HTTP responses.
- **Routes:** Define API endpoints using Express Router.
- **Middleware:** Validate profile information.
- **app.js:** Configures the Express server and error handling.

## 4. API Endpoints

| Method | Endpoint           | Description       |
| ------ | ------------------ | ----------------- |
| GET    | /api/profiles      | Get all profiles  |
| GET    | /api/profiles/\:id | Get profile by ID |
| POST   | /api/profiles      | Create a profile  |
| PUT    | /api/profiles/\:id | Update a profile  |
| DELETE | /api/profiles/\:id | Delete a profile  |

## 5. Middleware and Error Handling

The application includes:

- Required field validation.
- 400 Bad Request for invalid data.
- 404 Not Found for nonexistent profiles and routes.
- 500 Internal Server Error for unexpected errors.

## 6. Postman Testing

All CRUD endpoints were tested using Postman.

### GET – All Profiles
![alt text](images/get-all.png)

### GET – Profile by ID
![alt text](images/get-by-id.png)

### POST – Create Profile
![alt text](images/post-profile.png)

### PUT – Update Profile
![alt text](images/put-profile.png)

### DELETE – Delete Profile
![alt text](images/delete-profile.png)

### Error Handling – 400
![alt text](images/error-400.png)

### Error Handling – 404
![alt text](images/error-404.png)


## 7. Conclusion

During this assignment, I learned how to organize a backend application using MVC architecture. I practiced creating CRUD operations, working with Express Router, implementing middleware and handling HTTP errors. Testing the endpoints in Postman helped me understand how backend applications communicate through HTTP requests and responses.
