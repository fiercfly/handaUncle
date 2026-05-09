import express, { Request, Response } from "express";
import cors from "cors";
import multer from "multer";
import fs from "fs";
import * as dotenv from "dotenv";
import { randomUUID } from "crypto";
import { LLMService } from "./services/llm.service";
import { Receipt } from "./types";

dotenv.config();

const app = express();
const upload = multer({ dest: "uploads/" });
const PORT = process.env.PORT || 3001;

app.use(cors());
app.use(express.json());
app.use("/uploads", express.static("uploads"));

let receipts: Receipt[] = [];

app.post("/api/upload", upload.single("image"), async (req: Request, res: Response) => {
  try {
    if (!req.file) {
      return res.status(400).json({ error: "No file uploaded" });
    }

    const buffer = fs.readFileSync(req.file.path);
    const extractedData = await LLMService.parseReceipt(buffer, req.file.mimetype);

    const receipt: Receipt = {
      id: randomUUID(),
      merchantName: extractedData.merchantName,
      date: extractedData.date ? new Date(extractedData.date) : null,
      total: extractedData.total,
      currency: extractedData.currency,
      imagePath: req.file.path,
      status: "extracted",
      lineItems: extractedData.lineItems,
      createdAt: new Date()
    };

    receipts.push(receipt);
    return res.status(201).json(receipt);
  } catch (error) {
    console.error("Upload process failed:", error);
    return res.status(500).json({ error: "Internal server error during processing" });
  }
});

app.put("/api/receipts/:id", (req: Request, res: Response) => {
  const { id } = req.params;
  const { merchantName, date, total, lineItems } = req.body;

  const index = receipts.findIndex(r => r.id === id);
  if (index === -1) {
    return res.status(404).json({ error: "Receipt not found" });
  }

  receipts[index] = {
    ...receipts[index],
    merchantName,
    date: date ? new Date(date) : null,
    total,
    status: "corrected",
    lineItems: lineItems.map((item: any) => ({
      name: item.name,
      amount: item.amount
    }))
  };

  return res.json(receipts[index]);
});

app.get("/api/receipts", (_req: Request, res: Response) => {
  const sorted = [...receipts].sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime());
  return res.json(sorted);
});

app.get("/api/receipts/:id", (req: Request, res: Response) => {
  const receipt = receipts.find(r => r.id === req.params.id);
  if (!receipt) {
    return res.status(404).json({ error: "Receipt not found" });
  }
  return res.json(receipt);
});

app.listen(PORT, () => {
  console.log(`Server started on port ${PORT}`);
});
