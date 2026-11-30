import { GraphQLString } from "graphql";
import * as UserGQLArgs from "./user.args.gql.js";
import { userResolver } from "./user.resolver.js";
import * as UserGQLTypes from "./user.types.gql.js";

export class UserGQLSchema {
    constructor() {}

    registerQuery() {
        return {
            sayHi: {
                type: GraphQLString,
                description: "First query",
                args: UserGQLArgs.sayHi,
                resolve: userResolver.sayHi
            },
            sayHi2: {
                type: GraphQLString,
                description: "Required name and gender",
                args: UserGQLArgs.sayHi2,
                resolve: userResolver.sayHi2
            }
        };
    }

    registerMutation() {
        return {
            welcome: {
                type: UserGQLTypes.sayHiType,
                args: UserGQLArgs.sayHi,
                resolve: userResolver.welcome
            }
        };
    }
}

export const userGQLSchema = new UserGQLSchema();
