"use client"
import { useEffect, useState } from "react";
import Header from "@/components/Header";
import NoteTextbox from "@/components/NoteTextbox";
import Sidebar from "@/components/Sidebar";
import {dummyData} from "../dummyData"

const defaultPoppedNote: PoppedNote = {
  id: "",
  content: "",
  dateCreated: "",
  dateUpdated: "",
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
    notifyStrength: 0
  }
};


export default function Home() {
  const [selectedPoppedNote, setSelectedPoppedNote] = useState<PoppedNote>(defaultPoppedNote);
  const [poppedNotesList, setPoppedNotesList] = useState<PoppedNote[]>(dummyData);
  const [sortBy, setSortBy] = useState<SortBy>('dateUpdated')
  
  useEffect(() => {
    if (poppedNotesList.length > 0) {
      setSelectedPoppedNote(poppedNotesList[0]);
    }
  }
  , [poppedNotesList]);

  return (
    <div className="w-full h-full">
      <Header poppedNotesList={poppedNotesList} setPoppedNotesList={setPoppedNotesList} setSortBy={setSortBy}/>
      <div className="flex w-full h-full">
        <div className="w-48 bg-slate-800">
          <Sidebar sortBy={sortBy} notesList={poppedNotesList} />
        </div>
        <div className="flex-1 bg-slate-900 h-full">
          <NoteTextbox selectedPoppedNote={selectedPoppedNote}/>
        </div>
      </div>
    </div>
  );
}
