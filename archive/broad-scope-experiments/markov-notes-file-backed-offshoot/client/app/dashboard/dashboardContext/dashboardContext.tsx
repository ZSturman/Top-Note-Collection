"use client";
import React, {
  createContext,
  useContext,
  useState,
  ReactNode,
  FC,
} from "react";
import { DraggingType, DroppingType } from "../types/dragAndDropTypes";
import appDataManagerInstance from "../../appDataManager/appDataManagerSingleton"; // Ensure this path is correct
import { AppDataManager } from "@/app/appDataManager/appDataManager"; // Ensure this import is necessary for type definitions

interface DashboardContextType {
  dragging: DraggingType;
  setDragging: (dragging: DraggingType) => void;
  dropping: DroppingType;
  setDropping: (dropping: DroppingType) => void;
  appDataManager: AppDataManager;
}

// This default value setup might not be necessary if you're always providing the values through the provider
const defaultDashboardContextValue: DashboardContextType = {
  dragging: { active: false, dragging: null },
  setDragging: () => {},
  dropping: { active: false, dropping: null },
  setDropping: () => {},
  appDataManager: appDataManagerInstance, // Referencing the singleton instance directly
};

const DashboardContext = createContext<DashboardContextType>(
  defaultDashboardContextValue
);

export function useDashboard() {
  return useContext(DashboardContext);
}

interface Props {
  children: ReactNode;
}

export const DashboardProvider: FC<Props> = ({ children }) => {
  const [dragging, setDragging] = useState<DashboardContextType["dragging"]>({
    active: false,
    dragging: null,
  });
  const [dropping, setDropping] = useState<DashboardContextType["dropping"]>({
    active: false,
    dropping: null,
  });

  const value = {
    appDataManager: appDataManagerInstance,
    dragging,
    setDragging,
    dropping,
    setDropping,
  };

  return (
    <DashboardContext.Provider value={value}>
      {children}
    </DashboardContext.Provider>
  );
};
