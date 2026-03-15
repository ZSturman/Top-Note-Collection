import React from "react";
import NoteSettings from "./NoteSettings";

type HeaderProps = {
    poppedNotesList: PoppedNote[];
  setPoppedNotesList: React.Dispatch<React.SetStateAction<PoppedNote[]>>;
  setSortBy:React.Dispatch<React.SetStateAction<SortBy>>;
};

const Header = ({ poppedNotesList, setPoppedNotesList, setSortBy }: HeaderProps) => {
  const addNewNote = () => {
    const newNote: PoppedNote = {
      id: Math.random().toString(36).substring(7),
      content: "",
      dateCreated: new Date().toISOString(),
      dateUpdated: new Date().toISOString(),
      tags: [],
      categories: [],
      meantFor: [],
      skipCount: 0,
      seeAgainInterval: 0,
      lastSeen: "",
      seeNext: "",
      inQueue: false,
      settings: {
        requiredToDoSomethingWith: false,
        allowDelete: false,
        allowSkip: false,
        seeAgain: false,
        notifyStrength: 0,
      },
    };
        
    setPoppedNotesList([...poppedNotesList, newNote]);
  };

  const setSorting = (sortBy: SortBy) => {
    setSortBy(sortBy);
  }

  return (
    <div className="bg-slate-700 w-full h-16">
      <button onClick={addNewNote}>Add</button>

        <button onClick={() => setSorting("dateUpdated")}>Sort by Updated</button>
        <button onClick={() => setSorting("dateCreated")}>Sort by Created</button>
        <button onClick={() => setSorting("skipCount")}>Sort by Skip Count</button>

      <NoteSettings />
    </div>
  );
};

export default Header;
