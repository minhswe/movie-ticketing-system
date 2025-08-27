import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
    await prisma.user_type.createMany({
        data: [
            { type_id: "ADMIN", user_role: "Administrator" },
            { type_id: "USER", user_role: "Regular User" },
            { type_id: "MOD", user_role: "Moderator" },
        ],
        skipDuplicates: true, // avoids error if values already exist
    });
}

main()
    .then(() => {
        console.log("Seed data added successfully");
    })
    .catch(e => {
        console.error(e);
    })
    .finally(async () => {
        await prisma.$disconnect();
    });
