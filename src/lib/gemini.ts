import { GoogleGenerativeAI } from "@google/generative-ai";

const genAI = new GoogleGenerativeAI(process.env.API_GEMINI || "");

export async function extractTransaction(text: string) {
  const model = genAI.getGenerativeModel({ model: "gemini-2.0-flash" });

  const prompt = `
    Extract transaction details from the following text in Indonesian or English.
    Text: "${text}"

    Return ONLY a JSON object with this format:
    {
      "type": "INCOME" | "EXPENSE",
      "amount": number,
      "description": string,
      "itemName": string | null,
      "quantity": number | null,
      "category": string | null
    }

    Examples:
    - "jual kopi 3 gelas 45000" -> {"type": "INCOME", "amount": 45000, "description": "Penjualan Kopi", "itemName": "Kopi", "quantity": 3, "category": "Sales"}
    - "beli gula 10kg 150000" -> {"type": "EXPENSE", "amount": 150000, "description": "Pembelian Gula", "itemName": "Gula", "quantity": 10, "category": "Supplies"}
  `;

  const result = await model.generateContent(prompt);
  const response = await result.response;
  const jsonText = response.text().replace(/```json|```/g, "").trim();
  return JSON.parse(jsonText);
}

export async function generateBusinessInsight(data: {
  transactions: any[];
  inventory: any[];
}) {
  const model = genAI.getGenerativeModel({ model: "gemini-2.0-flash" });

  const prompt = `
    Anda adalah asisten bisnis AI untuk UMKM bernama SakuUsaha AI.
    Berdasarkan data berikut, buatlah ringkasan eksekutif singkat (maksimal 3 paragraf) dalam bahasa Indonesia yang mudah dipahami (jargon-free).
    Gunakan gaya bercerita yang memotivasi dan berikan insight yang dapat langsung ditindaklanjuti.

    Data Transaksi: ${JSON.stringify(data.transactions)}
    Data Inventaris: ${JSON.stringify(data.inventory)}

    Fokus pada:
    1. Tren pendapatan vs pengeluaran.
    2. Produk terlaris.
    3. Peringatan stok jika ada yang rendah.
    4. Saran praktis untuk meningkatkan keuntungan.
  `;

  const result = await model.generateContent(prompt);
  const response = await result.response;
  return response.text();
}

export async function generatePurchaseOrder(item: { itemName: string; quantity: number; minStock: number }) {
  const model = genAI.getGenerativeModel({ model: "gemini-2.0-flash" });

  const prompt = `
    Buatlah draft pesan pemesanan barang (Purchase Order) yang sopan untuk dikirim ke supplier melalui WhatsApp.
    Barang: ${item.itemName}
    Stok saat ini: ${item.quantity}
    Batas aman: ${item.minStock}

    Draft harus berisi:
    1. Sapaan sopan.
    2. Maksud pemesanan barang yang stoknya hampir habis.
    3. Jumlah pesanan yang disarankan (biasanya 2-3x lipat dari batas aman).
    4. Permintaan informasi harga dan estimasi pengiriman.
  `;

  const result = await model.generateContent(prompt);
  const response = await result.response;
  return response.text();
}
