const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();
async function main() {
  const agent = await prisma.agent.upsert({
    where: { name: 'attacker-agent' },
    update: {},
    create: {
      name: 'attacker-agent',
      type: 'ATTACKER',
      wallet_address: '0x0000000000000000000000000000000000000099',
      wallet_index: 99,
      reputation_score: 10,
      budget_phrs: 2.0
    }
  });
  console.log('Inserted:', agent);
}
main().finally(() => prisma.$disconnect());
