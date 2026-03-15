"use client";

import { useEffect } from "react";
import { useDashboard } from "../../dashboardContext/dashboardContext";

const ModalWrapper = ({ children }: { children: React.ReactNode }) => {
  const { setDragging, setDropping } = useDashboard();

  useEffect(() => {
    setDragging({ active: false, dragging: null });
    setDropping({ active: false, dropping: null });
    return () => {
      setDragging({ active: false, dragging: null });
    };
  }, [setDragging, setDropping]);

  return (
    <div className="fixed inset-0 bg-zinc-900/20 z-10 overflow-y-scroll">
      <div className="flex items-top justify-center max-h-screen py-5">
        <div className="relative w-full max-w-3xl mx-auto p-2 my-8 bg-slate-300 rounded-lg overflow-scroll">
          {children}
        </div>
      </div>
    </div>
  );
};

export default ModalWrapper;
