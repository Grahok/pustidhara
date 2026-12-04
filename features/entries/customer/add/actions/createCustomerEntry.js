"use server";

import { connectToDatabase } from "@/lib/mongoose";
import CustomerEntry from "@/models/CustomerEntry";
import Product from "@/models/Product";
import mongooseDocumentToPlainObject from "@/utils/mongooseDocumentToPlainObject";

export default async function createCustomerEntry(entryData) {
  try {
    await connectToDatabase();
    const createdCustomerEntry = await CustomerEntry.create(entryData);

    for (const p of entryData.products || []) {
      if (p.product && p.quantity) {
        await Product.findByIdAndUpdate(p.product, {
          $inc: { inStock: -p.quantity },
        });
      }
    }

    await createdCustomerEntry.populate("customer products.product");
    return {
      success: true,
      createdCustomerEntry: mongooseDocumentToPlainObject(createdCustomerEntry),
    };
  } catch (_) {
    return { success: false, createdCustomerEntry: null };
  }
}
