import { Injectable, ConflictException } from "@nestjs/common";
import { PrismaService } from "../../prisma/prisma.service";
import { AuthService } from "../auth/auth.service";
import { CreateUserDto } from "./dto/create-user.dto";
import { randomUUID } from "crypto";

@Injectable()
export class UserService {
    constructor(
        private readonly prisma: PrismaService,
        private readonly authService: AuthService,
    ) {}

    async createUser(createUserDto: CreateUserDto) {
        try {
            const existingUsername = await this.prisma.user.findUnique({ where: { username: createUserDto.username } });
            if (existingUsername) {
                throw new ConflictException("Username already exists");
            }
            const existingEmail = await this.prisma.user.findUnique({ where: { email: createUserDto.email } });
            if (existingEmail) {
                throw new ConflictException("Email already exists");
            }

            const hashedPassword = await this.authService.hashPassword(createUserDto.user_password);

            const newUser = await this.prisma.user.create({
                data: {
                    user_id: randomUUID(),
                    username: createUserDto.username,
                    user_password: hashedPassword,
                    email: createUserDto.email,
                    type_id: createUserDto.type_id ?? "USER",
                },
            });
            const { user_password, ...result } = newUser;
            return result;
        } catch (error) {
            throw new ConflictException("User creation failed");
        }
    }
}
