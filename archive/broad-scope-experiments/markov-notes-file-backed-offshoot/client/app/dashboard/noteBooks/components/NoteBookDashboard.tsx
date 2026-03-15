"use client";

import { useState } from "react";
import NoteBookList from "./NoteBookList";
//import { NoteBookListProvider } from "../context/noteBookListContext";

const NoteBookDashboard = () => {
  const [viewAll, setViewAll] = useState(false);

  return (
    <div className="w-screen bg-slate-400 p-1">
        <NoteBookList />
{/*       <NoteBookListProvider>
      <NoteBookList />
      </NoteBookListProvider> */}
    </div>
  );
};

export default NoteBookDashboard;
