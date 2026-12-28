
const {
    GraphQLObjectType,
    GraphQLSchema,
    GraphQLString,
    GraphQLInt,
    GraphQLID,
    GraphQLList,
    GraphQLNonNull
} = require("graphql");

const Student = require("../models/Student");

// Student GraphQL Type
const StudentType = new GraphQLObjectType({
    name: "Student",
    fields: () => ({
        id: { type: GraphQLID },
        name: { type: GraphQLString },
        rollNo: { type: GraphQLInt },
        branch: { type: GraphQLString },
        age: { type: GraphQLInt }
    })
});

// Queries
const RootQuery = new GraphQLObjectType({
    name: "RootQueryType",
    fields: {
        students: {
            type: new GraphQLList(StudentType),
            resolve: () => Student.find()
        },

        student: {
            type: StudentType,
            args: { id: { type: GraphQLID } },
            resolve: (_, args) => Student.findById(args.id)
        }
    }
});

// Mutations
const Mutation = new GraphQLObjectType({
    name: "Mutation",
    fields: {
        addStudent: {
            type: StudentType,
            args: {
                name: { type: new GraphQLNonNull(GraphQLString) },
                rollNo: { type: new GraphQLNonNull(GraphQLInt) },
                branch: { type: new GraphQLNonNull(GraphQLString) },
                age: { type: new GraphQLNonNull(GraphQLInt) }
            },
            resolve: (_, args) => {
                const student = new Student(args);
                return student.save();
            }
        },

        updateStudent: {
            type: StudentType,
            args: {
                id: { type: new GraphQLNonNull(GraphQLID) },
                name: { type: GraphQLString },
                branch: { type: GraphQLString },
                age: { type: GraphQLInt }
            },
            resolve: (_, args) => {
                const { id, ...updates } = args;

                return Student.findByIdAndUpdate(
                    id,
                    { $set: updates },
                    { new: true, runValidators: true }
                );
            }
        },

        deleteStudent: {
            type: StudentType,
            args: {
                id: { type: new GraphQLNonNull(GraphQLID) }
            },
            resolve: (_, args) =>
                Student.findByIdAndDelete(args.id)
        }
    }
});

module.exports = new GraphQLSchema({
    query: RootQuery,
    mutation: Mutation
});
