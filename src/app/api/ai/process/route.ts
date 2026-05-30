import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { generateBusinessInsight, generatePurchaseOrder } from '@/lib/gemini';

export async function POST() {
  try {
    // Authentication disabled: Use the first user found
    const user = await prisma.user.findFirst();
    if (!user) {
      return NextResponse.json({ message: 'No user found' }, { status: 404 });
    }

    const userId = user.id;

    // Fetch data for AI analysis
    const [transactions, inventory] = await Promise.all([
      prisma.transaction.findMany({
        where: { userId },
        orderBy: { date: 'desc' },
        take: 50,
      }),
      prisma.inventory.findMany({
        where: { userId },
      }),
    ]);

    // 1. Generate Insight
    const insightContent = await generateBusinessInsight({ transactions, inventory });
    
    await prisma.aIInsight.create({
      data: {
        userId,
        content: insightContent,
        type: 'DAILY',
      },
    });

    // 2. Check for low stock and generate POs
    const lowStockItems = inventory.filter(item => item.quantity <= item.minStock);
    
    for (const item of lowStockItems) {
      // Check if PO already exists for this item today to avoid duplicates
      const existingPO = await prisma.purchaseOrder.findFirst({
        where: {
          userId,
          content: { contains: item.itemName },
          createdAt: {
            gte: new Date(new Date().setHours(0, 0, 0, 0)),
          },
        },
      });

      if (!existingPO) {
        const poContent = await generatePurchaseOrder(item);
        await prisma.purchaseOrder.create({
          data: {
            userId,
            content: poContent,
            status: 'DRAFT',
          },
        });
      }
    }

    return NextResponse.json({ message: 'AI processing complete' }, { status: 200 });

  } catch (error) {
    console.error('AI Processing error:', error);
    return NextResponse.json({ message: 'Internal server error' }, { status: 500 });
  }
}
