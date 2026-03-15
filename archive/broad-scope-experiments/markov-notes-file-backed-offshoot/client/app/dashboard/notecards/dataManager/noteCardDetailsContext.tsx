
import { createContext, useContext, useState, ReactNode } from 'react';

// Define the shape of the context data
interface NoteCardDetailsContextType {
  noteCardDetails: any; // Consider replacing any with a more specific type
  setNoteCardDetails: (noteCardDetails: any) => void; // Replace any with the specific type of your noteCard details
}

// Create a default context value
const defaultNoteCardDetailsContextValue: NoteCardDetailsContextType = {
  noteCardDetails: {}, // Initial default value
  setNoteCardDetails: () => {}, // Placeholder function
};

// Create context with the default value
const NoteCardDetailsContext = createContext<NoteCardDetailsContextType>(defaultNoteCardDetailsContextValue);

export function useNoteCardDetails() {
  return useContext(NoteCardDetailsContext);
}

interface Props {
  children: ReactNode;
}

export function NoteCardDetailsProvider({ children }: Props) {
  const [noteCardDetails, setNoteCardDetails] = useState({}); 

  const value = { noteCardDetails, setNoteCardDetails };

  return (
    <NoteCardDetailsContext.Provider value={value}>
      {children}
    </NoteCardDetailsContext.Provider>
  );
}

