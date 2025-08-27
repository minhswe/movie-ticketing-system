import { Global, Module } from "@nestjs/common";
import { PrismaService } from "./prisma.service";
import { UserModule } from "../modules/user/user.module";
@Global()
@Module({
    imports: [UserModule],
    providers: [PrismaService],
    exports: [PrismaService],
})

export class PrismaModule {}
