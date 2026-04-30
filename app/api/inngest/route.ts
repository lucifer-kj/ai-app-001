import { serve } from "inngest/next";
import { inngest } from "@/inngest/client";
import { processReceipt } from "@/inngest/functions";

export const { GET, POST, PUT } = serve({
  client: inngest,
  functions: [processReceipt],
});