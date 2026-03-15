
import { createContext, useContext, useState, ReactNode } from 'react';

// Define the shape of the context data
interface NoteDetailsContextType {
  noteDetails: any; // Consider replacing any with a more specific type
  setNoteDetails: (noteDetails: any) => void; // Replace any with the specific type of your note details
}

// Create a default context value
const defaultNoteDetailsContextValue: NoteDetailsContextType = {
  noteDetails: {}, // Initial default value
  setNoteDetails: () => {}, // Placeholder function
};

// Create context with the default value
const NoteDetailsContext = createContext<NoteDetailsContextType>(defaultNoteDetailsContextValue);

export function useNoteDetails() {
  return useContext(NoteDetailsContext);
}

interface Props {
  children: ReactNode;
}

export function NoteDetailsProvider({ children }: Props) {
  const [noteDetails, setNoteDetails] = useState({}); // Initialize state

  // Provide the current state and the function to modify it
  const value = { noteDetails, setNoteDetails };

  return (
    <NoteDetailsContext.Provider value={value}>
      {children}
    </NoteDetailsContext.Provider>
  );
}

