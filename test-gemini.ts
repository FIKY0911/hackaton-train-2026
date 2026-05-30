import { prisma } from './src/lib/prisma';
import { generateBusinessInsight } from './src/lib/gemini';
import 'dotenv/config';

async function test() {
  try {
    const user = await prisma.user.findFirst();
    const transactions = await prisma.transaction.findMany({ where: { userId: user!.id } });
    const inventory = await prisma.inventory.findMany({ where: { userId: user!.id } });
    console.log('Generating insight...');
    const result = await generateBusinessInsight({ transactions, inventory });
    console.log(result);
  } catch (e) {
    console.error(e);
  }
}
test();
