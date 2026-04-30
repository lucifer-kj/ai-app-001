import { inngest } from "./client";
import { agentNetwork } from "./agent";
import Events from "./constants";

export const processReceipt = inngest.createFunction(
  { 
    id: "process-receipt", 
    name: "Process Receipt",
    triggers: [{ event: Events.EXTRACT_DATA_FROM_PDF_AND_SAVE_TO_DATABASE }]
  },
  async ({ event }: { event: { data: { receiptId: string; fileId: string } } }) => {
    const { receiptId, fileId } = event.data as { receiptId: string; fileId: string };
    
    const result = await agentNetwork.run(
        `Process the receipt with ID ${receiptId} and file storage ID ${fileId}.`
    );
    
    return result;
  }
);
