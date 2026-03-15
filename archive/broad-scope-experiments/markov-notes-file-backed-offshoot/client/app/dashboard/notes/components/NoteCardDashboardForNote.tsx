"use client"

import {
  useNoteCardList,
} from "../../notecards/dataManager";

interface NoteCardDashboardForNoteProps {
  onSelectNoteCard?: (noteCardId: string) => void;
}

// Update the component to accept an onSelectNoteCard prop
const NoteCardDashboardForNote: React.FC<NoteCardDashboardForNoteProps> = ({ onSelectNoteCard }) => {
  const { noteCardList } = useNoteCardList();

  // Handler for when a note card is selected
  const handleSelectNoteCard = (noteCardId: string) => {
    if (typeof onSelectNoteCard === "function") {
      console.log("NoteCardDashboardForNote: handleSelectNoteCard: ", noteCardId);
      onSelectNoteCard(noteCardId);
    }
  };

  return (
    <div className="w-full flex flex-col gap-2">

      <h1>Option to Show All</h1>
      <h1>Only show the ones that havent been added to the note.</h1>
      {noteCardList.map((noteCard) => (
        <div key={noteCard.id} className="flex flex-row">
          <div className="p-1">
            
            <button type="button" onClick={() => handleSelectNoteCard(noteCard.content)}>+</button>
          </div>
          <div className="border-slate-500 border-2 rounded-md p-1 flex-1">
            {noteCard.content}
          </div>
        </div>
      ))}
    </div>
  );
};

export default NoteCardDashboardForNote;
