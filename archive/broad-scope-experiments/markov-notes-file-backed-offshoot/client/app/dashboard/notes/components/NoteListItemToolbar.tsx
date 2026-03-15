import Link from "next/link";
import { deleteNote } from "../api";
import { RiArrowTurnBackLine, RiDeleteBinLine } from "react-icons/ri";
import { VscMove } from "react-icons/vsc";
import { IoMdInformationCircleOutline } from "react-icons/io";
import { MdModeEdit } from "react-icons/md";
import { moveNote, skipNote, useNoteList } from "../dataManager";
import { NoteType } from "../types";
import { useDashboard } from "../../dashboardContext/dashboardContext";

interface NoteListItemToolbarProps {
  noteId: string;
  className?: string;
}

const NoteListItemToolbar: React.FC<NoteListItemToolbarProps> = ({
  noteId,
  className,
}) => {
  const { setDragging, setDropping } = useDashboard()
  const { noteQueue, updateNoteInList } = useNoteList();

  const handleSkipNote = async (noteId: string) => {
    const updatedQueue = noteQueue.filter((card) => card.id !== noteId);
    const updatedNote = await skipNote(noteId);
    updateNoteInList(updatedNote);
  }

  const handleMoveNote = (noteCardId: string) => {
    setDragging({
      active: true,
      dragging: {
        section: "notes",
        id: noteCardId
      }
    })
  }


  return (
    <div className={` ${className} flex flex-row gap-3 text-slate-100 text-xs`}>
      <button
        className="p-1"
        type="button"
        onClick={() => handleSkipNote(noteId)}
      >
        <RiArrowTurnBackLine />
      </button>

      <button
        className="p-1"
        type="button"
        onClick={() => handleMoveNote(noteId)}
      >
        <VscMove />
      </button>
      <button
        className="p-1"
        type="button"
        onClick={() => deleteNote(noteId)}
      >
        <RiDeleteBinLine />
      </button>
      <Link href={`/dashboard/notes/${noteId}`} className="p-1">
        <IoMdInformationCircleOutline />
      </Link>
      <Link href={`/dashboard/notes/${noteId}/edit`} className="p-1">
        <MdModeEdit />
      </Link>
    </div>
  );
};

export default NoteListItemToolbar;
