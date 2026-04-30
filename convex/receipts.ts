import { v } from "convex/values";
import { mutation, query } from "./_generated/server";

//Function to generate a Convex upload URL for the client
export const generateUploadUrl = mutation({
    args: {},
    handler: async (ctx) => {
        return await ctx.storage.generateUploadUrl();
    },
});


// Storage a receipt file and add it to the database
export const store = mutation({
    args: {
        fileId: v.id("_storage"),
        fileName: v.string(),
        fileDisplayName: v.string(),
        size: v.number(),
        mimeType: v.string(),
        userId: v.string(),
        uploadedAt: v.number(),
    },
    handler: async (ctx, args) => {
        const receiptId = await ctx.db.insert("receipts", {
            userId: args.userId,
            fileName: args.fileName,
            fileId: args.fileId,
            uploadedAt: Date.now(),
            size: args.size,
            mimeType: args.mimeType,
            status: "pending",
            // Initialize extracted datafelds as null
            merchantName: undefined,
            merchantAddress: undefined,
            merchantContacts: undefined,
            transactionDate: undefined,
            transactionAmount: undefined,
            currency: undefined,
            receiptSummary: undefined,
            items: [],
            fileDisplayName: ""
        });
        return receiptId;
    },
});

// Function to get all receipts
export const getReceipts = query({
    args: {},
    handler: async (ctx) => {
        const identity = await ctx.auth.getUserIdentity();
        if (!identity) {
            return [];
        }

        return await ctx.db
            .query("receipts")
            .withIndex("by_userId", (q) => q.eq("userId", identity.subject))
            .order("desc")
            .take(100);
    },
});

// Function to get a single receipt by ID
export const getReceiptById = query({
    args: { id: v.id("receipts") },
    handler: async (ctx, args) => {

        const receipt = await ctx.db.get(args.id);

        if (receipt) {
            const identity = await ctx.auth.getUserIdentity();
            if (!identity) {
                throw new Error("Not authenticated");
            }

            const userId = identity.subject;

            if (receipt.userId !== userId) {
                throw new Error("Unauthorized");
            }
        }
        return receipt;
    },
});

// Generate a URL to download a receipt file
export const getReceiptDownloadUrl = query({
    args: {
        fileId: v.id("_storage"),
    },
    handler: async (ctx, args) => {
        return await ctx.storage.getUrl(args.fileId);
    },
});

// Update the status of a receipt
export const updateReceiptStatus = mutation({
    args: {
        id: v.id("receipts"),
        status: v.string(),
    },
    handler: async (ctx, args) => {
        const receipt = await ctx.db.get(args.id);
        if (!receipt) {
            throw new Error("Receipt not found");
        }

        const identity = await ctx.auth.getUserIdentity();
        if (!identity) {
            throw new Error("Not authenticated");
        }

        const userId = identity.subject;
        if (receipt.userId !== userId) {
            throw new Error("Not authorized to update this receipt");
        }
        await ctx.db.patch(args.id, {
            status: args.status,
        });
    },
});

// Delete a receipt and it's file
export const deleteReceipt = mutation({
    args: {
        id: v.id("receipts"),
    },
    handler: async (ctx, args) => {
        const receipt = await ctx.db.get(args.id);
        if (!receipt) {
            throw new Error("Receipt not found");
        }

        const identity = await ctx.auth.getUserIdentity();
        if (!identity) {
            throw new Error("Not authenticated");
        }

        const userId = identity.subject;
        if (receipt.userId !== userId) {
            throw new Error("Not authorized to delete this receipt");
        }

        await ctx.storage.delete(receipt.fileId);
        await ctx.db.delete(args.id);

        return true;
    },
});

// Update a receipt with extracted data
export const updateReceiptWithExtractedData = mutation({
    args: {
        id: v.id("receipts"),
        fileDisplayName: v.optional(v.string()),
        merchantName: v.optional(v.string()),
        merchantAddress: v.optional(v.string()),
        merchantContacts: v.optional(v.string()),
        transactionDate: v.optional(v.string()),
        transactionAmount: v.optional(v.number()),
        currency: v.optional(v.string()),
        receiptSummary: v.optional(v.string()),
        items: v.array(
            v.object({
                name: v.string(),
                quantity: v.number(),
                unitPrice: v.number(),
                totalPrice: v.number(),
            })
        ),
        systemKey: v.optional(v.string()),
    },
    handler: async (ctx, args) => {
        const receipt = await ctx.db.get(args.id);
        if (!receipt) {
            throw new Error("Receipt not found");
        }

        // Authentication check: Allow if authenticated user OR if valid system key is provided
        const identity = await ctx.auth.getUserIdentity();
        const isValidSystemKey = args.systemKey === "sk_agent_123456789";

        if (!identity && !isValidSystemKey) {
            throw new Error("Not authenticated or invalid system key");
        }

        if (identity && receipt.userId !== identity.subject) {
            throw new Error("Not authorized");
        }

        await ctx.db.patch(args.id, {
            fileDisplayName: args.fileDisplayName,
            merchantName: args.merchantName,
            merchantAddress: args.merchantAddress,
            merchantContacts: args.merchantContacts,
            transactionDate: args.transactionDate,
            transactionAmount: args.transactionAmount,
            currency: args.currency,
            receiptSummary: args.receiptSummary,
            items: args.items,
            status: "processed",
        });
        return {
            userId: receipt?.userId,
        }
    },
});
