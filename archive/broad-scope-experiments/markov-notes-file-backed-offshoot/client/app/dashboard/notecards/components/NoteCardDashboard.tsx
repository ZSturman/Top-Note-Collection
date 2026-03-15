"use client";

import { useState } from "react";
import NoteCardList from "./NoteCardList";
import NoteCardQueue from "./NoteCardQueue";
import { NoteCardListProvider } from "../dataManager";
import Link from "next/link";

const NoteCardDashboard = () => {
  const [viewAll, setViewAll] = useState(false);


  return (
    <div className="w-screen bg-slate-700 p-1">
      <ul>
        <li>Have ability to send to MarkovToDo or MarkovSDD</li>
      </ul>
      <div className="flex flex-row gap-3">
        <button onClick={() => setViewAll(!viewAll)}>
          {viewAll ? "Queue" : "View All"}
        </button>
        <Link href="/dashboard/notecards/new">Add</Link>
      </div>
      <NoteCardListProvider>
        {viewAll ? <NoteCardList /> : <NoteCardQueue />}
      </NoteCardListProvider>
    </div>
  );
};

export default NoteCardDashboard;
