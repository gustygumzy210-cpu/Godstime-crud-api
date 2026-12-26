# Product CRUD API Using Express.js
## Project Description
This project is a RESTful product CRUD API developed using Node.js and Express.js.

It allows users to create, retrieve, update and delete product information using HTTP requests.

## Technologies Used
-Node.js
-Express.js
-JavaScript
-Postman

## Storage
The application uses in-memory storage through a JavaScript array. No external database is required.

## Installation

1.clone the repository.
2.Navigate into the project folder.
3.Install dependencies

npm install

4.start the server:
node server.js

5.Open the API at :
http://localhost:3000

## API Endpoints
| Method | Endpoint | Description|
|--------|----------|------------|
| POST | /products | Create a product |
| GET | /products | Retrieve all products |
| GET | /products/:id | Retrieve a product by ID |
| PUT | /products/:id | Update a product |
| DELETE | /products/:id | Delete a product |

## Sample Product JSON

{
    "name": "HP Laptop",
    "price": 350000,
    "description": "HP Core i5 Laptop"
}

## Author
code with godstime