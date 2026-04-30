"use server"

import { Id } from "@/convex/_generated/dataModel";
import { api } from "@/convex/_generated/api";
import convex from "@/lib/convexClient";

export async function getFileDownloadUrl(fileId: Id<"_storage"> | string) {
    try {
        // Get download URL from Convex DB
        const downloadUrl = await convex.query(api.receipts.getReceiptDownloadUrl, {
            fileId: fileId as Id<"_storage">
        });

        if (!downloadUrl) {
            throw new Error("Could not generate the download URL");
        }

        return {
            success: true,
            downloadUrl,
        };

    } catch (error) {
        console.error("Error generating download URL:", error);
        return {
            success: false,
            error:
                error instanceof Error ? error.message : "An unknown error occurred",
        };
    }
}