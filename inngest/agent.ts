import { createNetwork, gemini, getDefaultRoutingAgent } from "@inngest/agent-kit"
import { databaseAgent } from "./agents/databaseAgent";
import { receiptScanningAgent } from "./agents/receiptScanningAgent";

export const agentNetwork = createNetwork({
    name: "Agent Team",
    agents: [databaseAgent, receiptScanningAgent],
    defaultModel: gemini({
        model: "gemini-2.5-flash",
        // defaultParameters: {
        //     max_tokens: 1000,
        // },
    }),
    defaultRouter: ({ network }) => {
        const savedToDatabase = network.state.kv.get("saved-to-database");

        if (savedToDatabase !== undefined) {
            return undefined;
        }
        return getDefaultRoutingAgent();
    }
});