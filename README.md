# MongoDB and GraphQL – Student Database Project

## Overview

This repository contains two experiments demonstrating MongoDB database management and GraphQL API development using Node.js and Express.js.

## Technologies Used

- MongoDB Community Server
- MongoDB Shell (mongosh)
- Node.js
- Express.js
- GraphQL
- Express-GraphQL
- Mongoose
- JavaScript

---

# Experiment 1: MongoDB Installation and Database Creation

## Aim

To install MongoDB locally, create a database named `studentDB`, and create a collection named `students`.

## Step 1: Install MongoDB

1. Visit the official MongoDB website: https://www.mongodb.com/try/download/community
2. Select Windows as the platform.
3. Download the MSI installer.
4. Run the installer and select Complete Installation.
5. Select Install MongoD as a Service.
6. Complete the installation.

## Step 2: Install MongoDB Shell

1. Visit https://www.mongodb.com/try/download/shell
2. Select Windows x64 and MSI package.
3. Download and install MongoDB Shell.
4. Verify installation:

```powershell
mongosh --version
```

## Step 3: Start MongoDB Service

Open PowerShell as Administrator:

```powershell
net start MongoDB
```

## Step 4: Connect to MongoDB

```powershell
mongosh
```

## Step 5: Create Database

```javascript
use studentDB
```

## Step 6: Create Collection

```javascript
db.createCollection("students")
```

## Step 7: Insert Student Records

```javascript
db.students.insertMany([
    {
        name: "Aarav",
        rollNo: 101,
        branch: "CSE",
        age: 20
    },
    {
        name: "Priya",
        rollNo: 102,
        branch: "IT",
        age: 21
    },
    {
        name: "Rahul",
        rollNo: 103,
        branch: "ECE",
        age: 20
    }
])
```

## Step 8: Display Records

```javascript
db.students.find().pretty()
```

## Step 9: Verify Database and Collection

```javascript
show dbs
show collections
```

## Result

Successfully installed MongoDB locally and created the `studentDB` database with the `students` collection containing student records.

---

# Experiment 2: Setup a Basic GraphQL API Using Express.js

## Aim

To develop a basic GraphQL API using Express.js and MongoDB to perform CRUD operations on student records.

## Step 1: Create Project

```powershell
mkdir Student-GraphQL-API
cd Student-GraphQL-API
npm init -y
```

## Step 2: Install Dependencies

```powershell
npm install express@4 express-graphql graphql mongoose
npm install --save-dev nodemon
```

## Step 3: Project Structure

```text
Student-GraphQL-API/
│
├── models/
│   └── Student.js
│
├── schema/
│   └── schema.js
│
├── server.js
├── package.json
├── .gitignore
└── README.md
```

## Step 4: Create Student Model

Create `models/Student.js`:

```javascript
const mongoose = require("mongoose");

const studentSchema = new mongoose.Schema({
    name: { type: String, required: true },
    rollNo: { type: Number, required: true, unique: true },
    branch: { type: String, required: true },
    age: { type: Number, required: true }
});

module.exports = mongoose.model("Student", studentSchema);
```

## Step 5: Create GraphQL Schema

Create `schema/schema.js`:

The GraphQL schema defines student data types, queries, and mutations.

It supports:
- Fetching all students.
- Fetching a student by ID.
- Adding a student.
- Updating student details.
- Deleting a student.

Refer to the complete implementation in `schema/schema.js`.

## Step 6: Create Express Server

Create `server.js`:

The server connects to the local MongoDB database `studentDB` and exposes the GraphQL endpoint at:

```text
http://localhost:4000/graphql
```

The GraphQL interface is enabled using GraphiQL for testing queries and mutations.

## Step 7: Configure Package Scripts

Add the following scripts to `package.json`:

```json
"scripts": {
    "start": "node server.js",
    "dev": "nodemon server.js"
}
```

## Step 8: Start MongoDB

Run PowerShell as Administrator:

```powershell
net start MongoDB
```

## Step 9: Start GraphQL Server

```powershell
npm run dev
```

Expected output:

```text
MongoDB Connected Successfully!
Server running at http://localhost:4000/graphql
```

## Step 10: Test GraphQL Queries and Mutations

### 1. Add Student

```graphql
mutation {
  addStudent(
    name: "Harshi"
    rollNo: 101
    branch: "CSE"
    age: 20
  ) {
    id
    name
    rollNo
    branch
    age
  }
}
```

### 2. Fetch All Students

```graphql
{
  students {
    id
    name
    rollNo
    branch
    age
  }
}
```

### 3. Fetch Student by ID

```graphql
{
  student(id: "YOUR_STUDENT_ID") {
    id
    name
    rollNo
    branch
    age
  }
}
```

### 4. Update Student

```graphql
mutation {
  updateStudent(
    id: "YOUR_STUDENT_ID"
    age: 21
    branch: "IT"
  ) {
    id
    name
    age
    branch
  }
}
```

### 5. Delete Student

```graphql
mutation {
  deleteStudent(id: "YOUR_STUDENT_ID") {
    id
    name
  }
}
```

## Result

Successfully developed a basic GraphQL API using Express.js and MongoDB. Implemented CRUD operations to create, retrieve, update, and delete student records using GraphQL queries and mutations.

---

# Conclusion

Both experiments demonstrate the fundamentals of database management and API development.

Experiment 1 covers MongoDB installation, database creation, collection creation, and document insertion.

Experiment 2 demonstrates GraphQL API development using Express.js and MongoDB, including all four CRUD operations.

These experiments provide practical knowledge of NoSQL databases, server-side development, and GraphQL API integration.

---

## Author

Harshita Bhardwaj
CSEDS-B
