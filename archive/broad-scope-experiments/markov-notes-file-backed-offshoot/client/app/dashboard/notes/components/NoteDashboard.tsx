"use client";

import { useState } from "react";
import NoteList from "./NoteList";
import NoteQueue from "./NoteQueue";
import { NoteListProvider } from "../dataManager";
import  Link  from "next/link"

const NoteDashboard = () => {
  const [viewAll, setViewAll] = useState(true);


  return (
    <div className="w-screen bg-slate-500 p-1">
      <div className="flex flex-row gap-3">
        <button onClick={() => setViewAll(!viewAll)}>
          {viewAll ? "Queue" : "View All"}
        </button>
        <Link href="/dashboard/notes/new">Add</Link>
      </div>
      <NoteListProvider>
        {viewAll ? <NoteList /> : <NoteQueue />}
      </NoteListProvider>
    </div>
  );
};

export default NoteDashboard;
