"use server";

import { api } from "@/convex/_generated/api";
import convex from "@/lib/convexClient";
import { currentUser } from "@clerk/nextjs/server"
import { inngest } from "@/inngest/client";
import Events from "@/inngest/constants";

export async function uploadPDF(formData: FormData) {
    const user = await currentUser();

    if (!user) {
        return { success: false, error: "Not authenticated" };
    }

    try {
        const file = formData.get("file") as File;
        if (!file) {
            return { success: false, error: "No file provided" };
        }

        if (!file.type.includes("pdf") &&
            !file.name.toLowerCase().endsWith(".pdf")
        ) {
            return { success: false, error: "File is not a PDF" };
        }

        const uploadUrl = await convex.mutation(api.receipts.generateUploadUrl, {});

        const arrayBuffer = await file.arrayBuffer();
        const uploadResponse = await fetch(uploadUrl, {
            method: "POST",
            headers: {
                "Content-Type": file.type,
            },
            body: new Uint8Array(arrayBuffer)
        });

        if (!uploadResponse.ok) {
            throw new Error(`Failed to upload file: ${uploadResponse.statusText}`);
        }

        const { storageId } = await uploadResponse.json();

        if (!storageId) {
            throw new Error("No storage ID returned from server");
        }

        const receiptId = await convex.mutation(api.receipts.store, {
            fileId: storageId,
            fileName: file.name,
            fileDisplayName: file.name,
            size: file.size,
            mimeType: file.type,
            userId: user.id,
            uploadedAt: Date.now(),
        });

        // Trigger inngest agent flow
        await inngest.send({
            name: Events.EXTRACT_DATA_FROM_PDF_AND_SAVE_TO_DATABASE,
            data: {
                receiptId,
                fileId: storageId,
            }
        });

        return {
            success: true,
            data: {
                receiptId,
                fileName: file.name,
            },
        };

    } catch (error) {
        console.error("Server action upload error:", error);
        return { success: false, error: error instanceof Error ? error.message : "Unknown error" };
    }

}