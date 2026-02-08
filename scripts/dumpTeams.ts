import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
    console.log('Fetching teams...');
    const teams = await prisma.teams.findMany({
        select: {
            id: true,
            name: true
        }
    });
    console.log('RESULT_START');
    console.log(JSON.stringify(teams, null, 2));
    console.log('RESULT_END');
}

main()
    .catch((e) => {
        console.error('Error occurred:', e);
        process.exit(1);
    })
    .finally(async () => {
        await prisma.$disconnect();
    });
