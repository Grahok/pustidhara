"use server";

import { connectToDatabase } from "@/lib/mongoose";
import CustomerEntry from "@/models/CustomerEntry";
import Product from "@/models/Product";
import mongooseDocumentToPlainObject from "@/utils/mongooseDocumentToPlainObject";

export default async function updateCustomerEntry(customerEntryId, updateData) {
  try {
    await connectToDatabase();
    const existingEntry = await CustomerEntry.findById(customerEntryId).lean();
    if (!existingEntry) {
      return { success: false, updatedCustomerEntry: null };
    }

    const updatedCustomerEntry = await CustomerEntry.findByIdAndUpdate(
      customerEntryId,
      updateData,
      { new: true },
    );

    if (Array.isArray(updateData.products)) {
      const stockDeltaByProduct = new Map();

      for (const p of existingEntry.products || []) {
        const id = p.product?.toString();
        if (id && p.quantity) {
          stockDeltaByProduct.set(id, (stockDeltaByProduct.get(id) || 0) + p.quantity);
        }
      }

      for (const p of updateData.products) {
        const id = p.product?.toString();
        if (id && p.quantity) {
          stockDeltaByProduct.set(id, (stockDeltaByProduct.get(id) || 0) - p.quantity);
        }
      }

      for (const [productId, delta] of stockDeltaByProduct.entries()) {
        if (delta !== 0) {
          await Product.findByIdAndUpdate(productId, {
            $inc: { inStock: delta },
          });
        }
      }
    }

    await updatedCustomerEntry.populate("customer products.product");
    return {
      success: true,
      updatedCustomerEntry: mongooseDocumentToPlainObject(updatedCustomerEntry),
    };
  } catch (_) {
    return { success: false, updatedCustomerEntry: null };
  }
}
