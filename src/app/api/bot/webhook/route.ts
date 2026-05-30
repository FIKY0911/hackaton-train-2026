import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { extractTransaction } from '@/lib/gemini';

// NOTE: This is a simplified Telegram webhook handler.
// In a real scenario, you'd need to verify the request and map the Telegram user ID to our database user.

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const message = body.message;

    if (!message || !message.text) {
      return NextResponse.json({ ok: true });
    }

    const chatId = message.chat.id;
    const text = message.text;

    // TODO: Map chatId to userId. For now, we'll assume a demo user for testing.
    // In production, users would link their Telegram account in the dashboard.
    const user = await prisma.user.findFirst(); 
    if (!user) return NextResponse.json({ ok: true });

    const userId = user.id;

    // AI Extraction
    const extraction = await extractTransaction(text);

    // Save Transaction
    await prisma.transaction.create({
      data: {
        userId,
        type: extraction.type,
        amount: extraction.amount,
        description: extraction.description,
        category: extraction.category || 'General',
        date: new Date(),
      },
    });

    // Update Inventory if item is mentioned
    if (extraction.itemName) {
      const inventoryItem = await prisma.inventory.findFirst({
        where: { userId, itemName: extraction.itemName },
      });

      if (inventoryItem) {
        const newQuantity = extraction.type === 'INCOME' 
          ? inventoryItem.quantity - (extraction.quantity || 0) // Sold items reduce inventory
          : inventoryItem.quantity + (extraction.quantity || 0); // Bought items increase inventory

        await prisma.inventory.update({
          where: { id: inventoryItem.id },
          data: { quantity: Math.max(0, newQuantity) },
        });
      }
    }

    // Prepare response for Telegram
    const responseText = `✅ Transaksi berhasil dicatat\n\nProduk: ${extraction.itemName || '-'}\nJumlah: ${extraction.quantity || '-'}\nTotal: Rp${extraction.amount.toLocaleString('id-ID')}`;

    // Send message back to Telegram (placeholder for actual API call)
    console.log(`Sending to Telegram (${chatId}): ${responseText}`);

    return NextResponse.json({ ok: true });

  } catch (error) {
    console.error('Telegram webhook error:', error);
    return NextResponse.json({ ok: true }); // Always return 200 to Telegram
  }
}
