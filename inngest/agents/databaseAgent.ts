import { api } from "@/convex/_generated/api";
import { Id } from "@/convex/_generated/dataModel";
import convex from "@/lib/convexClient";
import { client } from "@/lib/schematic";
import { createAgent, createTool, gemini } from "@inngest/agent-kit";
import { z } from "zod";
import Events from "../constants";


const saveToDatabaseTool = createTool({
    name: "save-to-database",
    description: "Save the given data to the convex database.",
    parameters: z.object({
        fileDisplayName: z
            .string()
            .describe("The readable display name of the receipt to show in the UI. If the file name is not human readable, use this to give a more readable name"
            ),
        receiptId: z.string().describe("The ID of the receipt to update"),
        merchantName: z.string(),
        merchantAddress: z.string(),
        merchantContacts: z.string(),
        transactionDate: z.string(),
        transactionAmount: z
            .string()
            .describe(
                "The total amount of the transaction, summing all the items on the receipt.",
            ),
        receiptSummary: z
            .string()
            .describe(
                "A summary of the receipt, including the merchant name, address, contact, transaction date, transaction amount, and currency. Include a human-readable summary of the receipt. Mention both invoice number and receipt number if both are present. Include some key details about the items on the receipt. This is a special feature summary so it should include some key details about the items on the receipt with some context."
            ),
        currency: z.string(),
        items: z.array(
            z.object({
                name: z.string(),
                quantity: z.number(),
                unitPrice: z.number(),
                totalPrice: z.number(),
            })
                .describe(
                    "An array of items included in the receipt. Each item should have a name, quantity, unit price, and total price."
                ),
        )
    }),
    handler: async (params, context) => {
        const {
            fileDisplayName,
            receiptId,
            merchantName,
            merchantAddress,
            merchantContacts,
            transactionDate,
            transactionAmount,
            receiptSummary,
            currency,
            items,
        } = params;
        const result = await context.step?.run(
            "save-receipt-details-to-database",
            async () => {
                try {
                    // call the convex mutation to update the receipt with the extracted details
                    const { userId } = await convex.mutation(
                        api.receipts.updateReceiptWithExtractedData,
                        {
                            id: receiptId as Id<"receipts">,
                            fileDisplayName,
                            merchantName,
                            merchantAddress,
                            merchantContacts,
                            transactionDate,
                            transactionAmount: parseFloat(transactionAmount),
                            receiptSummary,
                            currency,
                            items,
                            systemKey: Events.SYSTEM_KEY,
                        }
                    );

                    // Track event in schematic
                    await client.track({
                        event: "scan",
                        company: {
                            id: userId,
                        },
                        user: {
                            id: userId,
                        },
                    });

                    return {
                        addedToDo: "Success",
                        receiptId,
                        fileDisplayName,
                        merchantName,
                        merchantAddress,
                        merchantContacts,
                        transactionDate,
                        transactionAmount,
                        currency,
                        receiptSummary,
                        items,
                    };

                } catch (error) {
                    return {
                        addedToDo: "Failed",
                        error: error instanceof Error ? error.message : "unknown error",
                    };
                }
                // ...
            },
        );

        if (result?.addedToDo === "Success") {
            // Only set KV values ifthe operation was successful
            context.network?.state.kv.set("saved-to-database", true);
            context.network?.state.kv.set("receipt", receiptId);
        }

        return result;
    },
});


export const databaseAgent = createAgent({
    name: "Database Agent",
    description: "responsible for taking key information regarding receipts and saving it to convex database",
    system: "You are a database agent that is responsible for taking key information regarding receipts and saving it to convex database. Use the ",
    model: gemini({
        model: "gemini-2.5-flash",
        // defaultParameters: {
        //     max_tokens: 10000,
        // },
    }),
    tools: [saveToDatabaseTool]

})