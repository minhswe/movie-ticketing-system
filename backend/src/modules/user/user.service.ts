import { Injectable } from "@nestjs/common";
import { CreateUserDto } from "./dto/create-user.dto";
import { randomUUID } from "crypto";

@Injectable()
export class UserService {
    async create(createUserDto: CreateUserDto) {
        const newUser = {
            id: randomUUID,
            ...createUserDto,
        };
        return newUser;
}
}