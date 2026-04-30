'use client'
import { uploadPDF } from '@/actions/uploadPDF';
import { useUser } from '@clerk/nextjs';
import { DndContext, useSensor, useSensors, PointerSensor } from '@dnd-kit/core';
import { Button } from '@/components/ui/button';
import { useSchematicEntitlement } from '@schematichq/schematic-react';
import { AlertCircle, CheckCheck, CloudUpload } from 'lucide-react';
import { useRouter } from 'next/navigation';
import React, { useState, useCallback, useRef } from 'react';

function PDFDropzone() {
    const [isUploading, setIsUploading] = useState(false);
    const [isDraggingOver, setIsDraggingOver] = useState(false);
    const [uploadedFiles, setUploadedFiles] = useState<string[]>([]);
    const fileInputRef = useRef<HTMLInputElement>(null);
    const router = useRouter();
    const { user } = useUser();
    const { value: isFeatureEnabled, featureUsageExceeded, featureAllocation } = useSchematicEntitlement("scans")


    // Set up sensors for drag detection
    const sensors = useSensors(
        useSensor(PointerSensor)
    );

    const handleUpload = useCallback(async (files: FileList | File[]) => {
        if (!user) {
            alert("Please sign in to upload files");
            return;
        }

        const fileArray = Array.from(files);
        const pdfFiles = fileArray.filter((file) => file.type === "application/pdf" || file.name.toLowerCase().endsWith(".pdf"));

        if (pdfFiles.length === 0) {
            alert("Please upload valid PDF files.");
            return;
        }

        setIsUploading(true);

        try {
            // Upload files
            const newUploadedFiles: string[] = [];

            for (const file of pdfFiles) {
                const formData = new FormData();
                formData.append("file", file);

                // Call the server action to handle the upload
                const result = await uploadPDF(formData);

                if (!result.success) {
                    throw new Error(result.error)
                }

                newUploadedFiles.push(file.name);
            }

            setUploadedFiles((prev) => [...prev, ...newUploadedFiles]);

            // Clear uploaded files list after 5 seconds
            setTimeout(() => {
                setUploadedFiles([]);
            }, 5000);

            router.push("/receipts");
        } catch (error) {
            console.error("Upload failed:", error);
            alert(`Upload failed: ${error instanceof Error ? error.message : "Unknown error"}`);
        } finally {
            setIsUploading(false);
        }
    }, [user, router])

    // Handle file drop via native browser events for better PDF support
    const handleDragOver = useCallback((e: React.DragEvent) => {
        e.preventDefault();
        setIsDraggingOver(true);
    }, []);

    const handleDragLeave = useCallback((e: React.DragEvent) => {
        e.preventDefault();
        setIsDraggingOver(false);
    }, []);

    const handleDrop = useCallback((e: React.DragEvent<HTMLDivElement>) => {
        e.preventDefault();
        setIsDraggingOver(false);


        if (!user) {
            alert("Please sign in to upload files");
            return;
        }

        if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
            handleUpload(e.dataTransfer.files);
        }

    }, [user, handleUpload]);

    const handleFileInputChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files.length > 0) {
            handleUpload(e.target.files);
        }
    }, [handleUpload])

    const triggerFileInput = useCallback(() => {
        fileInputRef.current?.click();
    }, [])

    const isUserSignnedIn = !!user;
    const canUpload = isUserSignnedIn && isFeatureEnabled;

    return (
        <DndContext sensors={sensors}>
            <div className="w-full max-w-md mx-auto">
                <div
                    onDragOver={canUpload ? handleDragOver : undefined}
                    onDragLeave={canUpload ? handleDragLeave : undefined}
                    onDrop={canUpload ? handleDrop : (e) => e.preventDefault()}
                    className={`border-2 border-dashed rounded-lg p-8 text-center transition-colors ${isDraggingOver ? "border-blue-500 bg-blue-50" : "border-gray-300"
                        } ${!canUpload ? "opacity-70 cursor-not-allowed" : ""}`}
                >
                    {isUploading ? (
                        <div className="flex flex-col items-center">
                            <div className="animate-spin rounded-full h-10 w-10 border-4 border-gray-200 border-t-blue-500 mb-2"></div>
                            <p>Processing your receipts...</p>
                        </div>
                    ) : !isUserSignnedIn ? (
                        <>
                            <CloudUpload className="mx-auto h-12 w-12 text-gray-400" />
                            <p className="mt-2 text-sm text-gray-600">Please sign in to upload</p>
                        </>
                    ) : (
                        <>
                            <CloudUpload className="mx-auto h-12 w-12 text-gray-400" />
                            <p className="mt-2 text-sm text-gray-600">Drag and drop PDF files here, or click to select files</p>
                            <input
                                type="file"
                                ref={fileInputRef}
                                accept="application/pdf,.pdf"
                                multiple
                                onChange={handleFileInputChange}
                                className="hidden"
                            />
                            <Button
                                type="button"
                                variant="default"
                                className="mt-4"
                                disabled={!isFeatureEnabled || isUploading}
                                onClick={triggerFileInput}
                            >
                                {isUploading ? "Uploading..." : "Upload PDF"}
                            </Button>
                        </>
                    )}
                </div>

                <div className="mt-4">
                    {featureUsageExceeded && (
                        <div className="flex items-center p-3 bg-red-50 border border-red-200 rounded-md text-red-600">
                            <AlertCircle className="w-5 h-5 mr-2 flex-shrink-0" />
                            <span>
                                You&apos;ve reached your monthly limit of {featureAllocation} scans. Please upgrade to continue.
                            </span>
                        </div>
                    )}
                </div>

                {uploadedFiles?.length > 0 && (
                    <div className="mt-4">
                        <h3 className="font-medium">Uploaded files</h3>
                        {uploadedFiles.map((fileName, i) => (
                            <li key={i} className="flex items-center">
                                <CheckCheck className="h-5 w-5 text-green-500 mr-2" />
                                {fileName}
                            </li>
                        ))}
                    </div>
                )}
            </div>
        </DndContext>
    )
}

export default PDFDropzone