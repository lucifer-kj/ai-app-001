import { createAgent, createTool, gemini } from "@inngest/agent-kit";
import { z } from "zod";
import { api } from "@/convex/_generated/api";
import { Id } from "@/convex/_generated/dataModel";
import convex from "@/lib/convexClient";

export const receiptScanningAgent = createAgent({
    name: "Receipt Scanning Agent",
    description: "responsible for scanning receipts and extracting key information.",
    system: `You are a receipt scanning agent. 
    Your goal is to extract key information from a receipt file.
    
    1. Use the 'get-receipt-file-url' tool to get the download URL for the receipt.
    2. Use the 'get-receipt-base64' tool to get the content of the file if you need to analyze it directly.
    3. Extract the following information:
       - Merchant Name
       - Merchant Address
       - Merchant Contacts
       - Transaction Date
       - Transaction Amount
       - Currency
       - Receipt Summary (a human-readable summary)
       - Items (an array of objects with name, quantity, unitPrice, and totalPrice)
    4. Provide this information to the Database Agent to save it.
    
    If you are unable to see the file content directly, report the URL to the team.`,
    model: gemini({
        model: "gemini-2.5-flash",
    }),
    tools: [
        createTool({
            name: "get-receipt-file-url",
            description: "Get the download URL for a receipt file by its storage ID.",
            parameters: z.object({
                fileId: z.string().describe("The Convex storage ID of the file"),
            }),
            handler: async ({ fileId }) => {
                const url = await convex.query(api.receipts.getReceiptDownloadUrl, {
                    fileId: fileId as Id<"_storage">,
                });
                return { url };
            },
        }),
        createTool({
            name: "get-receipt-base64",
            description: "Get the base64 encoded content of a receipt file.",
            parameters: z.object({
                url: z.string().describe("The download URL of the receipt file"),
            }),
            handler: async ({ url }) => {
                const response = await fetch(url);
                const buffer = await response.arrayBuffer();
                return { 
                    base64: Buffer.from(buffer).toString("base64"),
                    mimeType: response.headers.get("content-type") || "application/pdf"
                };
            },
        })
    ]
});
