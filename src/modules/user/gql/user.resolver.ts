import { GenderEnum } from "../../../common/enum/index.js";
import { userService, type UserService } from "../user.service.js";

// GQL Controller
export class UserResolver {
    private userService: UserService;

    constructor() {
        this.userService = userService;
    }

    sayHi = (parent: unknown, args: { name?: string }, ctx: unknown): string => {
        return `Hi ${args.name ?? "there"}`;
    };

    sayHi2 = (parent: unknown, args: { name: string; gender: GenderEnum }, ctx: unknown): string => {
        const gender = args.gender === GenderEnum.FEMALE ? "female" : "male";
        return `Hi ${args.name} (${gender})`;
    };

    welcome = (parent: unknown, args: { name?: string }, ctx: unknown) => {
        // Auth Check
        // Validate Args
        return { name: args.name };
    };
}

export const userResolver = new UserResolver();
