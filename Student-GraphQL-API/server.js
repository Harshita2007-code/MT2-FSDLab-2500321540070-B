
const express = require("express");
const mongoose = require("mongoose");
const { graphqlHTTP } = require("express-graphql");
const schema = require("./schema/schema");

const app = express();
const PORT = 4000;

// Connect MongoDB
mongoose.connect("mongodb://127.0.0.1:27017/StudentDB")
    .then(() => {
        console.log("MongoDB Connected Successfully!");
        
        app.listen(PORT, () => {
            console.log(`Server running at http://localhost:${PORT}/graphql`);
        });
    })
    .catch((error) => {
        console.error("MongoDB connection error:", error.message);
        process.exit(1);
    });

// GraphQL API
app.use(
    "/graphql",
    graphqlHTTP({
        schema: schema,
        graphiql: true
    })
);
