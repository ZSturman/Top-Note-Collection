import { useEffect, useState } from "react";
import { NoteCardType } from "../types"; // Assuming this is the correct path to your types
import { getNoteCardById } from "../api"; // Placeholder for your actual API call to get note card details
import { FaCaretDown, FaCaretSquareDown } from "react-icons/fa";

interface NoteCardForNoteProps {
  id: string;
}

const NoteCardForNote: React.FC<NoteCardForNoteProps> = ({ id }) => {
  const [noteCard, setNoteCard] = useState<NoteCardType | null>(null);

  useEffect(() => {
    const loadNoteCardDetails = async () => {
      const details = await getNoteCardById(id); // Replace with your actual API call
      setNoteCard(details);
    };

    loadNoteCardDetails();
  }, [id]);

  if (!noteCard) return <div>Loading...</div>;

  return (
    <>
      <div className="flex items-center w-full">
        <div className="text-gray-800 text-left">{noteCard.content}</div>
      </div>
    </>
  );
};

export default NoteCardForNote;
