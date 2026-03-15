import Link from "next/link";
import { deleteNoteCard } from "../api";
import { RiArrowTurnBackLine, RiDeleteBinLine } from "react-icons/ri";
import { VscMove } from "react-icons/vsc";
import { IoMdInformationCircleOutline } from "react-icons/io";
import { MdModeEdit } from "react-icons/md";
import { skipNoteCard, useNoteCardList } from "../dataManager";
import { useDashboard } from "../../dashboardContext/dashboardContext";
import { useState } from "react";
import { Delete } from "lucide-react";
import DeleteNoteCardAlert from "./DeleteNoteCardAlert";

interface NoteCardListItemToolbarProps {
  noteCardId: string;
  className?: string;
}

const NoteCardListItemToolbar: React.FC<NoteCardListItemToolbarProps> = ({
  noteCardId,
  className,
}) => {
    const { appDataManager, setDragging} = useDashboard()
  const { noteCardQueue, updateNoteCardInList } = useNoteCardList();
  const [deleteClicked, setDeleteClickerd] = useState<boolean>(false)

  const handleSkipNoteCard = async (noteCardId: string) => {
    const updatedQueue = noteCardQueue.filter((card) => card.id !== noteCardId);
    const updatedNoteCard = await skipNoteCard(noteCardId);
    updateNoteCardInList(updatedNoteCard);
  };

  const handleMoveNotecard = (noteCardId: string) => {
    setDragging({
      active: true,
      dragging: {
        section: "noteCards",
        id: noteCardId
      }
    })
  }

  const handleDeleteNoteCard = (noteCardId: string) => {
    setDeleteClickerd(true)
    appDataManager.queueDeleteNoteCard(noteCardId);
};


  return (
    <div className={` ${className} flex flex-row gap-3 text-slate-100 text-xs`}>

      {deleteClicked && (
        <DeleteNoteCardAlert id={noteCardId}/>
      )}


      <button
        className="p-1"
        type="button"
        onClick={() => handleSkipNoteCard(noteCardId)}
      >
        <RiArrowTurnBackLine />
      </button>

      <button
        className="p-1"
        type="button"
        onClick={() => handleMoveNotecard(noteCardId)}
      >
        <VscMove />
      </button>
      <button
        className="p-1"
        type="button"
        onClick={() => handleDeleteNoteCard(noteCardId)}
      >
        <RiDeleteBinLine />
      </button>
      <Link href={`/dashboard/notecards/${noteCardId}`} className="p-1">
        <IoMdInformationCircleOutline />
      </Link>
      <Link href={`/dashboard/notecards/${noteCardId}/edit`} className="p-1">
        <MdModeEdit />
      </Link>
    </div>
  );
};

export default NoteCardListItemToolbar;
