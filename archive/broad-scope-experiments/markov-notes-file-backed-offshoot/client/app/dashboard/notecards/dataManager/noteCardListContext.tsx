import {
  createContext,
  useContext,
  useState,
  ReactNode,
  useEffect,
} from "react";
import { NoteCardType } from "../types/noteCardType";
import { getNoteCards } from "../api";
import { onNoteCardsChange } from "../api/databaseService";

interface NoteCardListContextType {
  noteCardList: NoteCardType[];
  noteCardQueue: NoteCardType[];
  justAdded: NoteCardType | null,
  setNoteCardList: (noteCardList: NoteCardType[]) => void;
  setNoteCardQueue: (noteCardQueue: NoteCardType[]) => void;
  updateNoteCardInList: (updatedNoteCard: NoteCardType) => void;
}

const defaultNoteCardListContextValue: NoteCardListContextType = {
  noteCardList: [],
  noteCardQueue: [],
  justAdded: null,
  setNoteCardList: () => {},
  setNoteCardQueue: () => {},
  updateNoteCardInList: () => {},
};

const NoteCardListContext = createContext<NoteCardListContextType>(
  defaultNoteCardListContextValue
);

export function useNoteCardList() {
  return useContext(NoteCardListContext);
}

interface Props {
  children: ReactNode;
}

export function NoteCardListProvider({ children }: Props) {
  const [noteCardList, setNoteCardList] = useState<NoteCardType[]>([]);
  const [noteCardQueue, setNoteCardQueue] = useState<NoteCardType[]>([]);
  const [justAdded, setJustAdded] = useState<NoteCardType | null>(null);

  const checkForJustAdded = (noteCards: NoteCardType[]) => {
    const threeMinutesAgo = Date.now() - 3 * 60 * 1000;
    return noteCards.find(
      (card) => new Date(card.date.created).getTime() > threeMinutesAgo
    );
  };
  
  useEffect(() => {
    const unsubscribe = onNoteCardsChange((newNoteCards) => {
      const sortedCards = newNoteCards.sort((a, b) =>
        new Date(a.date.removedFromQueue).getTime() - new Date(b.date.removedFromQueue).getTime()
      );
      setNoteCardList(sortedCards);
  
      // Check and set justAdded note card
      const justAddedCard = checkForJustAdded(sortedCards);
      setJustAdded(justAddedCard || null);
    });
  
    return () => unsubscribe();
  }, []);
  

  

  useEffect(() => {
    const loadNoteCards = async () => {
      try {
        const cards = await getNoteCards();
        const sortedCards = cards.sort(
          (a, b) =>
            new Date(a.date.removedFromQueue).getTime() -
            new Date(b.date.removedFromQueue).getTime()
        );
        setNoteCardList(sortedCards);
  
        // Check and set justAdded note card
        const justAddedCard = checkForJustAdded(sortedCards);
        setJustAdded(justAddedCard || null);
  
        // Filter for inStack = true and take the first 3
        const filteredAndLimitedCards = sortedCards
          .filter((card) => card.inStack)
          .slice(0, 3);
        setNoteCardQueue(filteredAndLimitedCards);
      } catch (error) {
        console.error("Failed to load note cards:", error);
      }
    };
  
    loadNoteCards();
  }, []);
  

  useEffect(() => {
    // Filter for inStack = true and sort by removedFromQueue
    const filteredCards = noteCardList
      .filter((card) => card.inStack)
      .sort(
        (a, b) =>
          new Date(a.date.removedFromQueue).getTime() -
          new Date(b.date.removedFromQueue).getTime()
      )
      .slice(0, 3); 

      if (justAdded) {
        setNoteCardQueue([justAdded, ...filteredCards]);
      }

    setNoteCardQueue(filteredCards);
  }, [noteCardList, justAdded]);


  const updateNoteCardInList = (updatedNoteCard: NoteCardType) => {
    setNoteCardList((currentList) =>
      currentList.map((card) =>
        card.id === updatedNoteCard.id ? updatedNoteCard : card
      )
    );
  };

  const value = {
    noteCardList,
    setNoteCardList,
    noteCardQueue,
    justAdded,
    setNoteCardQueue,
    updateNoteCardInList,
  };

  return (
    <NoteCardListContext.Provider value={value}>
      {children}
    </NoteCardListContext.Provider>
  );
}
