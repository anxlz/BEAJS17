import { GraphQLEnumType, GraphQLObjectType, GraphQLString } from "graphql";
import { GenderEnum } from "../../../common/enum/index.js";

// Response Type
export const sayHiType = new GraphQLObjectType({
    name: "SayHiResponse",
    description: "Welcome message response",
    fields: {
        name: { type: GraphQLString }
    }
});

// Enum Type
export const genderType = new GraphQLEnumType({
    name: "UserGender",
    values: {
        MALE: { value: GenderEnum.MALE },
        FEMALE: { value: GenderEnum.FEMALE }
    }
});
