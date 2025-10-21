import { createContext } from "react";
import { FindPostStore } from "./FindQuizStore";

export const FindPostStoreContext = createContext<FindPostStore | null>(null);

FindPostStoreContext.displayName = "FindPostStoreContext";
