const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

async function main() {
    try {
        const teams = await prisma.teams.findMany({
            select: {
                id: true,
                name: true
            }
        });
        console.log(JSON.stringify(teams, null, 2));
    } catch (error) {
        console.error(error);
        process.exit(1);
    } finally {
        await prisma.$disconnect();
    }
}

main();
