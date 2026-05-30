import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export async function GET() {
  try {
    const user = await prisma.user.findFirst();
    if (!user) return NextResponse.json({ message: 'No user found' }, { status: 404 });

    const inventory = await prisma.inventory.findMany({
      where: { userId: user.id },
      orderBy: { itemName: 'asc' },
    });

    return NextResponse.json(inventory, { status: 200 });
  } catch (error) {
    console.error('API Error:', error);
    return NextResponse.json({ message: 'Internal server error' }, { status: 500 });
  }
}

export async function POST(req: Request) {
  try {
    const user = await prisma.user.findFirst();
    if (!user) return NextResponse.json({ message: 'No user found' }, { status: 404 });

    const body = await req.json();
    const { itemName, quantity, minStock, price } = body;

    if (!itemName || quantity === undefined || price === undefined) {
      return NextResponse.json({ message: 'Missing required fields' }, { status: 400 });
    }

    const inventory = await prisma.inventory.create({
      data: {
        userId: user.id,
        itemName,
        quantity: Number(quantity),
        minStock: minStock ? Number(minStock) : 5,
        price: Number(price),
      },
    });

    return NextResponse.json(inventory, { status: 201 });
  } catch (error) {
    console.error('API Error:', error);
    return NextResponse.json({ message: 'Internal server error' }, { status: 500 });
  }
}
