import { PropsWithChildren } from "react";
import { FindPostStoreContext } from "./FindQuizStoreContext";
import { FindPostStore } from "./FindQuizStore";
import { postModuleContainer } from "@/src/post/QuizModule";

export const FindPostStoreProvider = ({ children }: PropsWithChildren) => {
  return (
    <FindPostStoreContext.Provider
      value={postModuleContainer.get(FindPostStore)}
    >
      {children}
    </FindPostStoreContext.Provider>
  );
};
