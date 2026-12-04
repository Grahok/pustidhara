import fs from "node:fs";
import path from "node:path";
import mongoose from "mongoose";

function loadEnvIfNeeded() {
  if (process.env.MONGODB_URI) {
    return;
  }

  for (const envFile of [".env.local", ".env"]) {
    const filePath = path.resolve(process.cwd(), envFile);
    if (!fs.existsSync(filePath)) {
      continue;
    }

    if (typeof process.loadEnvFile === "function") {
      process.loadEnvFile(filePath);
    } else {
      const content = fs.readFileSync(filePath, "utf8");
      for (const line of content.split(/\r?\n/)) {
        const trimmed = line.trim();
        if (!trimmed || trimmed.startsWith("#")) continue;
        const eqIndex = trimmed.indexOf("=");
        if (eqIndex === -1) continue;
        const key = trimmed.slice(0, eqIndex).trim();
        let value = trimmed.slice(eqIndex + 1).trim();
        if (
          (value.startsWith('"') && value.endsWith('"')) ||
          (value.startsWith("'") && value.endsWith("'"))
        ) {
          value = value.slice(1, -1);
        }
        if (!(key in process.env)) {
          process.env[key] = value;
        }
      }
    }

    if (process.env.MONGODB_URI) {
      return;
    }
  }
}

async function backfillAddNoteInInvoice() {
  loadEnvIfNeeded();

  const uri = process.env.MONGODB_URI;
  if (!uri) {
    throw new Error(
      "MONGODB_URI is not set. Provide it in the environment or .env.local.",
    );
  }

  await mongoose.connect(uri);

  try {
    const collection = mongoose.connection.db.collection("Customer Entries");
    const result = await collection.updateMany(
      {
        $or: [
          { addNoteInInvoice: { $exists: false } },
          { addNoteInInvoice: null },
        ],
      },
      { $set: { addNoteInInvoice: false } },
    );

    console.log(
      `Backfill complete for "Customer Entries": matched=${result.matchedCount}, modified=${result.modifiedCount}`,
    );
  } finally {
    await mongoose.disconnect();
  }
}

backfillAddNoteInInvoice().catch((error) => {
  console.error("Failed to backfill addNoteInInvoice:", error);
  process.exit(1);
});
