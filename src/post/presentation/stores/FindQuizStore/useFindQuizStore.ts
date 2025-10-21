import { FindPostStore } from "./FindQuizStore";
import { FindPostStoreContext } from "./FindQuizStoreContext";
import { useContextStore } from "src/core/presentation/hooks/useContextStore";

export const useFindPostStore = (): FindPostStore => {
  const store = useContextStore(FindPostStoreContext);

  return store;
};
