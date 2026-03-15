import React from "react";
import NoteDashboard from "./components/NoteDashboard";
import NewNote from "./components/NewNote";
import NoteList from "./components/NoteList";

const NotePage = () => {
  return (
    <div>
      <NoteDashboard />
      <NewNote />
    </div>
  );
};

export default NotePage;
