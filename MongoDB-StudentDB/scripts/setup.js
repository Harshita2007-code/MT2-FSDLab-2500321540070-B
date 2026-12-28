
// Select the studentDB database
db = db.getSiblingDB("StudentDB");

// Create students collection if it doesn't exist
if (!db.getCollectionNames().includes("students")) {
    db.createCollection("students");
}

// Insert sample student records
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
]);

// Display all student records
print("Student records:");
printjson(db.students.find().toArray());
