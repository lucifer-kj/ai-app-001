"use client";

import { useParams, useRouter } from "next/navigation";
import { useQuery, useMutation } from "convex/react";
import { api } from "@/convex/_generated/api";
import { Id } from "@/convex/_generated/dataModel";
import { 
    ArrowLeft, 
    Calendar, 
    CreditCard, 
    FileText, 
    MapPin, 
    Phone, 
    ShoppingBag, 
    Trash2, 
    Loader2,
    ExternalLink,
    Clock,
    CheckCircle2,
    AlertCircle,
    Sparkles
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { 
    Table, 
    TableBody, 
    TableCell, 
    TableHead, 
    TableHeader, 
    TableRow 
} from "@/components/ui/table";
import { useState } from "react";

export default function ReceiptPage() {
    const params = useParams<{ id: string }>();
    const router = useRouter();
    const [isDeleting, setIsDeleting] = useState(false);

    const receipt = useQuery(api.receipts.getReceiptById, { 
        id: params.id as Id<"receipts"> 
    });

    const fileUrl = useQuery(api.receipts.getReceiptDownloadUrl, 
        receipt ? { fileId: receipt.fileId } : "skip"
    );

    const deleteReceipt = useMutation(api.receipts.deleteReceipt);

    const handleDelete = async () => {
        if (!window.confirm("Are you sure you want to delete this receipt?")) return;
        
        setIsDeleting(true);
        try {
            await deleteReceipt({ id: params.id as Id<"receipts"> });
            router.push("/receipts");
        } catch (error) {
            console.error("Failed to delete receipt:", error);
            setIsDeleting(false);
        }
    };

    if (receipt === undefined) {
        return (
            <div className="flex flex-col items-center justify-center min-h-screen bg-gray-50 dark:bg-black">
                <Loader2 className="w-12 h-12 text-blue-600 animate-spin mb-4" />
                <p className="text-gray-500 font-mono">Loading intelligence...</p>
            </div>
        );
    }

    if (receipt === null) {
        return (
            <div className="flex flex-col items-center justify-center min-h-screen bg-gray-50 dark:bg-black">
                <AlertCircle className="w-16 h-16 text-red-500 mb-4" />
                <h1 className="text-2xl font-bold mb-2">Receipt not found</h1>
                <Button onClick={() => router.push("/receipts")}>Back to list</Button>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-white dark:bg-black text-gray-900 dark:text-gray-100 pb-20">
            {/* Navigation Header */}
            <header className="sticky top-0 z-50 bg-white/80 dark:bg-black/80 backdrop-blur-md border-b border-gray-100 dark:border-gray-800">
                <div className="container mx-auto px-4 h-16 flex items-center justify-between">
                    <div className="flex items-center gap-4">
                        <Button 
                            variant="ghost" 
                            size="icon" 
                            onClick={() => router.push("/receipts")}
                            className="rounded-full hover:bg-gray-100 dark:hover:bg-gray-800"
                        >
                            <ArrowLeft className="w-5 h-5" />
                        </Button>
                        <h1 className="text-lg font-bold truncate max-w-[200px] md:max-w-md font-mono">
                            {receipt.fileDisplayName || receipt.fileName}
                        </h1>
                        <span className={`hidden md:inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                            receipt.status === 'processed' 
                            ? 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400' 
                            : 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400'
                        }`}>
                            {receipt.status === 'processed' ? <CheckCircle2 className="w-3 h-3 mr-1" /> : <Clock className="w-3 h-3 mr-1" />}
                            {receipt.status.charAt(0).toUpperCase() + receipt.status.slice(1)}
                        </span>
                    </div>
                    <div className="flex items-center gap-2">
                        <Button 
                            variant="destructive" 
                            size="sm" 
                            disabled={isDeleting}
                            onClick={handleDelete}
                            className="gap-2"
                        >
                            {isDeleting ? <Loader2 className="w-4 h-4 animate-spin" /> : <Trash2 className="w-4 h-4" />}
                            <span className="hidden sm:inline">Delete</span>
                        </Button>
                    </div>
                </div>
            </header>

            <main className="container mx-auto px-4 py-8">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                    
                    {/* Left Column: PDF Preview */}
                    <div className="lg:col-span-7 space-y-4">
                        <div className="aspect-[3/4] md:aspect-auto md:h-[calc(100vh-200px)] bg-gray-100 dark:bg-gray-900 rounded-2xl border border-gray-200 dark:border-gray-800 overflow-hidden relative group">
                            {fileUrl ? (
                                <iframe 
                                    src={`${fileUrl}#toolbar=0`} 
                                    className="w-full h-full border-none"
                                    title="Receipt PDF"
                                />
                            ) : (
                                <div className="flex items-center justify-center h-full">
                                    <Loader2 className="w-8 h-8 animate-spin text-gray-400" />
                                </div>
                            )}
                            
                            <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity">
                                <a href={fileUrl || "#"} target="_blank" rel="noopener noreferrer">
                                    <Button size="sm" variant="secondary" className="gap-2 shadow-lg">
                                        <ExternalLink className="w-4 h-4" />
                                        Open Full PDF
                                    </Button>
                                </a>
                            </div>
                        </div>
                    </div>

                    {/* Right Column: Extracted Data */}
                    <div className="lg:col-span-5 space-y-6">
                        
                        {/* Status Card (Mobile Only) */}
                        <div className="md:hidden p-4 rounded-xl border border-gray-100 dark:border-gray-800 bg-gray-50 dark:bg-gray-950/50 flex items-center justify-between">
                            <span className="text-sm font-medium text-gray-500">Status</span>
                            <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                                receipt.status === 'processed' 
                                ? 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400' 
                                : 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400'
                            }`}>
                                {receipt.status === 'processed' ? <CheckCircle2 className="w-3 h-3 mr-1" /> : <Clock className="w-3 h-3 mr-1" />}
                                {receipt.status.charAt(0).toUpperCase() + receipt.status.slice(1)}
                            </span>
                        </div>

                        {/* Summary Section */}
                        <div className="p-6 rounded-2xl border border-gray-100 dark:border-gray-800 bg-gradient-to-br from-white to-gray-50 dark:from-gray-950 dark:to-gray-900 shadow-sm relative overflow-hidden">
                             <div className="absolute top-0 right-0 p-4 opacity-10">
                                <FileText className="w-24 h-24" />
                             </div>
                             
                             <h3 className="text-sm font-bold uppercase tracking-widest text-blue-600 mb-4 flex items-center gap-2">
                                <Sparkles className="w-4 h-4" />
                                AI Analysis Summary
                             </h3>
                             <p className="text-gray-600 dark:text-gray-300 leading-relaxed italic">
                                {receipt.receiptSummary || "Scanning and analyzing the receipt content. This usually takes a few seconds..."}
                             </p>
                        </div>

                        {/* Merchant & Transaction Details */}
                        <div className="grid grid-cols-1 gap-4">
                            <div className="p-6 rounded-2xl border border-gray-100 dark:border-gray-800 bg-white dark:bg-gray-950 shadow-sm">
                                <h3 className="text-sm font-bold uppercase tracking-widest text-gray-400 mb-6">Details</h3>
                                
                                <div className="space-y-6">
                                    <DetailItem 
                                        icon={ShoppingBag} 
                                        label="Merchant" 
                                        value={receipt.merchantName} 
                                        placeholder="Merchant name will appear here"
                                    />
                                    <DetailItem 
                                        icon={MapPin} 
                                        label="Address" 
                                        value={receipt.merchantAddress} 
                                    />
                                    <DetailItem 
                                        icon={Phone} 
                                        label="Contacts" 
                                        value={receipt.merchantContacts} 
                                    />
                                    <div className="grid grid-cols-2 gap-4">
                                        <DetailItem 
                                            icon={Calendar} 
                                            label="Date" 
                                            value={receipt.transactionDate} 
                                        />
                                        <DetailItem 
                                            icon={CreditCard} 
                                            label="Total Amount" 
                                            value={receipt.transactionAmount ? `${receipt.currency || ""} ${receipt.transactionAmount.toLocaleString()}` : undefined} 
                                        />
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Items Table */}
                        {receipt.items && receipt.items.length > 0 && (
                            <div className="p-6 rounded-2xl border border-gray-100 dark:border-gray-800 bg-white dark:bg-gray-950 shadow-sm overflow-hidden">
                                <h3 className="text-sm font-bold uppercase tracking-widest text-gray-400 mb-4 flex items-center justify-between">
                                    <span>Line Items</span>
                                    <span className="bg-gray-100 dark:bg-gray-800 px-2 py-1 rounded text-[10px]">{receipt.items.length} items</span>
                                </h3>
                                
                                <div className="overflow-x-auto -mx-6">
                                    <Table>
                                        <TableHeader className="bg-gray-50/50 dark:bg-gray-900/50">
                                            <TableRow>
                                                <TableHead className="pl-6">Item</TableHead>
                                                <TableHead className="text-center">Qty</TableHead>
                                                <TableHead className="text-right pr-6">Total</TableHead>
                                            </TableRow>
                                        </TableHeader>
                                        <TableBody>
                                            {receipt.items.map((item, i) => (
                                                <TableRow key={i} className="hover:bg-gray-50 dark:hover:bg-gray-900/30 transition-colors border-gray-50 dark:border-gray-900">
                                                    <TableCell className="font-medium pl-6 py-4">
                                                        <div className="text-sm">{item.name}</div>
                                                        <div className="text-xs text-gray-500">{receipt.currency} {item.unitPrice} / unit</div>
                                                    </TableCell>
                                                    <TableCell className="text-center">{item.quantity}</TableCell>
                                                    <TableCell className="text-right font-bold pr-6">
                                                        {receipt.currency} {item.totalPrice}
                                                    </TableCell>
                                                </TableRow>
                                            ))}
                                        </TableBody>
                                    </Table>
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            </main>
        </div>
    );
}

function DetailItem({ icon: Icon, label, value, placeholder = "Not detected yet" }: { icon: React.ElementType, label: string, value?: string, placeholder?: string }) {
    return (
        <div className="flex gap-4">
            <div className="flex-shrink-0 w-10 h-10 rounded-xl bg-blue-50 dark:bg-blue-900/20 flex items-center justify-center text-blue-600 dark:text-blue-400 border border-blue-100 dark:border-blue-800/50">
                <Icon className="w-5 h-5" />
            </div>
            <div className="flex-1 min-w-0">
                <p className="text-[10px] font-bold uppercase tracking-tighter text-gray-400 mb-0.5">{label}</p>
                <p className={`text-sm font-medium truncate ${!value ? 'text-gray-400 italic font-normal' : 'text-gray-900 dark:text-gray-100'}`}>
                    {value || placeholder}
                </p>
            </div>
        </div>
    );
}