"use client";
import { deleteOldPostits } from "@/lib/deleteOldPostits";
import { TServerPostit } from "@/lib/types";
import { createContext, useEffect, useOptimistic, useState } from "react";

export const PostitContext = createContext<{
  optimisticPostits: TServerPostit[];
  setOptimisticPostits: (newPostit: TServerPostit) => void;
  selectedPostit: TServerPostit | null;
  setSelectedPostit: (postit: TServerPostit) => void;
}>({
  optimisticPostits: [],
  setOptimisticPostits: () => {},
  selectedPostit: null,
  setSelectedPostit: () => {},
});

export const PostitContextProvider = ({
  initialPostits,
  children,
}: {
  initialPostits: TServerPostit[];
  children: React.ReactNode;
}) => {
  /*   useEffect(() => {
    deleteOldPostits()
  }, []) */

  const [selectedPostit, setSelectedPostit] = useState<TServerPostit | null>(
    null
  );

  const [optimisticPostits, setOptimisticPostits] = useOptimistic(
    initialPostits,
    (state, newPostit: TServerPostit) => {
      if (state.some((postit) => postit.id === newPostit.id)) {
        return state.map((postit) =>
          postit.id === newPostit.id ? newPostit : postit
        );
      }
      return [...state, newPostit];
    }
  );

  return (
    <PostitContext.Provider
      value={{
        optimisticPostits,
        setOptimisticPostits,
        selectedPostit,
        setSelectedPostit,
      }}
    >
      {children}
    </PostitContext.Provider>
  );
};
