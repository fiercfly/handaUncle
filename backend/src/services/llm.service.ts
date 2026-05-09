import Groq from "groq-sdk";
import * as dotenv from "dotenv";
import { z } from "zod";

dotenv.config();

const groq = new Groq({
  apiKey: process.env.GROQ_API_KEY,
});

export const ReceiptSchema = z.object({
  merchantName: z.string().default("Unknown Merchant"),
  date: z.string().nullable().optional(),
  total: z.number().default(0),
  currency: z.string().default("USD"),
  lineItems: z.array(z.object({
    name: z.string(),
    amount: z.number()
  })).default([])
});

export type ExtractedReceipt = z.infer<typeof ReceiptSchema>;

export class LLMService {
  static async parseReceipt(imageBuffer: Buffer, mimeType: string): Promise<ExtractedReceipt> {
    const base64Image = imageBuffer.toString("base64");
    const dataUrl = `data:${mimeType};base64,${base64Image}`;

    const prompt = `
      Analyze the provided receipt image and extract structured data in JSON format:
      {
        "merchantName": "Store Name",
        "date": "ISO 8601 Date",
        "total": 0.00,
        "currency": "USD",
        "lineItems": [
          {"name": "Item Description", "amount": 0.00}
        ]
      }
      
      Constraints:
      1. Provide the final total amount.
      2. Return only valid JSON.
    `;

    try {
      const completion = await groq.chat.completions.create({
        messages: [
          {
            role: "user",
            content: [
              { type: "text", text: prompt },
              {
                type: "image_url",
                image_url: { url: dataUrl },
              },
            ],
          },
        ],
        model: "meta-llama/llama-4-scout-17b-16e-instruct",
        response_format: { type: "json_object" },
      });

      const content = completion.choices[0].message.content;
      if (!content) throw new Error("Empty AI response");

      const parsed = JSON.parse(content);
      return ReceiptSchema.parse(parsed);
    } catch (error) {
      console.error("AI extraction error:", error);
      return {
        merchantName: "Extraction Failed",
        date: null,
        total: 0,
        currency: "USD",
        lineItems: []
      };
    }
  }
}
