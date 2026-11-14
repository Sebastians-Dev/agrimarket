import { createContext } from "react";
import type { Market } from "@/lib/market";

// Keep context identity outside the provider's Fast Refresh boundary. Otherwise
// a provider update can leave route consumers reading a different context.
export const MarketContext = createContext<Market | null>(null);