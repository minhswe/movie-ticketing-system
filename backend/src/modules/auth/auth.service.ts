import { Injectable } from "@nestjs/common";
import * as bcrypt from 'bcrypt';

@Injectable()
export class AuthService{
    async hashPassword(userPassword: string){
        const salt = process.env.SALT_ROUND;
        const hashedPassword = await bcrypt.hash(userPassword, Number(salt));
        return hashedPassword;
    }
}