import {
  createContext,
  useContext,
  useState,
  ReactNode,
  useEffect,
} from "react";
import { NoteType } from "../types";
import { getNotes } from "../api";

interface NoteListContextType {
  noteList: NoteType[];
  noteQueue: NoteType[];
  setNoteList: (noteList: NoteType[]) => void;
  setNoteQueue: (noteQueue: NoteType[]) => void;
  updateNoteInList: (updatedNote: NoteType) => void;
}

const defaultNoteListContextValue: NoteListContextType = {
  noteList: [],
  noteQueue: [],
  setNoteList: () => {},
  setNoteQueue: () => {},
  updateNoteInList: () => {},
};

const NoteListContext = createContext<NoteListContextType>(
  defaultNoteListContextValue
);

export function useNoteList() {
  return useContext(NoteListContext);
}

interface Props {
  children: ReactNode;
}

export function NoteListProvider({ children }: Props) {
  const [noteList, setNoteList] = useState<NoteType[]>([]);
  const [noteQueue, setNoteQueue] = useState<NoteType[]>([]);

  useEffect(() => {
    const loadNotes = async () => {
      try {
        console.log("Loading note cards...");
        const cards = await getNotes();
        // Sort cards by removedFromQueue date
        const sorteds = cards.sort(
          (a, b) =>
            new Date(a.date.removedFromQueue).getTime() -
            new Date(b.date.removedFromQueue).getTime()
        );
        setNoteList(sorteds);

        // Filter for inStack = true and take the first 3
        const filteredAndLimiteds = sorteds
          .filter((card) => card.inStack)
          .slice(0, 3);
        setNoteQueue(filteredAndLimiteds);
      } catch (error) {
        console.error("Failed to load note cards:", error);
      }
    };

    loadNotes();
  }, []);

  useEffect(() => {
    // Filter for inStack = true and sort by removedFromQueue
    const filtereds = noteList
      .filter((card) => card.inStack)
      .sort(
        (a, b) =>
          new Date(a.date.removedFromQueue).getTime() -
          new Date(b.date.removedFromQueue).getTime()
      )
      .slice(0, 3); // Take the first 3

    setNoteQueue(filtereds);
  }, [noteList]); // This effect runs whenever noteList changes


  const updateNoteInList = (updatedNote: NoteType) => {
    setNoteList((currentList) =>
      currentList.map((card) =>
        card.id === updatedNote.id ? updatedNote : card
      )
    );
  };

  const value = {
    noteList,
    setNoteList,
    noteQueue,
    setNoteQueue,
    updateNoteInList,
  };

  return (
    <NoteListContext.Provider value={value}>
      {children}
    </NoteListContext.Provider>
  );
}
