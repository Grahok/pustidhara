"use server";

import { connectToDatabase } from "@/lib/mongoose";
import CustomerEntry from "@/models/CustomerEntry";
import Product from "@/models/Product";

export default async function deleteCustomerEntry(entryId) {
  try {
    await connectToDatabase();
    const deletedEntry = await CustomerEntry.findByIdAndDelete(entryId);

    if (deletedEntry?.products?.length) {
      for (const p of deletedEntry.products) {
        if (p.product && p.quantity) {
          await Product.findByIdAndUpdate(p.product, {
            $inc: { inStock: p.quantity },
          });
        }
      }
    }

    return { success: true };
  } catch (_) {
    return { success: false };
  }
}
