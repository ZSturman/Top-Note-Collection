import React from "react";
import NoteCardDashboard from "./components/NoteCardDashboard";
import NewNoteCard from "./components/NewNoteCard";

const NoteCardPage = () => {
  return (
    <div>
      <NoteCardDashboard />
      <NewNoteCard />
    </div>
  );
};

export default NoteCardPage;
