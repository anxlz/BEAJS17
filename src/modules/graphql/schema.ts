import { GraphQLObjectType, GraphQLSchema } from "graphql";
import { userGQLSchema } from "../user/index.js";

// Read Operations
const query = new GraphQLObjectType({
    name: "Root_Schema_Query",
    description: "Optional text to describe object",
    fields: {
        ...userGQLSchema.registerQuery()
        // ...postGQLSchema.registerQuery()
    }
});

// Write Operations
const mutation = new GraphQLObjectType({
    name: "Root_Schema_Mutation",
    description: "All write operations",
    fields: {
        ...userGQLSchema.registerMutation()
    }
});

export const schema = new GraphQLSchema({ query, mutation });
