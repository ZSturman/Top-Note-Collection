import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { useEffect, useState } from "react";
import { getNoteCardById, updateNoteCard } from "../api";
import { NoteType } from "../../notes/types";
import { NoteCardType } from "../types";
import { getNoteById } from "../../notes/api";
import { useDashboard } from "../../dashboardContext/dashboardContext";

interface DeleteNoteCardAlertProps {
  id: string;
}

const DeleteNoteCardAlert: React.FC<DeleteNoteCardAlertProps> = ({ id }) => {
  const [open, setOpen] = useState(true);
  const { appDataManager } = useDashboard();

  const dialogTitle = "Are you sure you want to remove this NoteCard?";
  const dialogDescription =
    "If you remove this note card the corresponding items will be affected";

  const associateNotes: NoteType[] = [];

  const noteCard: Promise<NoteCardType> = getNoteCardById(id);

  console.log("Note Card", noteCard)
  

  noteCard.then((noteCard) => {
    noteCard.notes.forEach((noteId) => {
      const note: Promise<NoteType> = getNoteById(noteId);
      note.then((note) => {
        associateNotes.push(note);
      });
    });
  });

  //if (isDesktop) {
  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle className="text-center text-xl">
            {dialogTitle}
          </DialogTitle>
          <DialogDescription>{dialogDescription}</DialogDescription>

     
            <h3>Associated Notes</h3>
            <ul>
                {associateNotes.length === 0 && <li className="text-slate-500 text-center"><i>No associated notes</i></li>}
              {associateNotes.map((note) => (
                <li key={note.id}>{note.id}</li>
              ))}
            </ul>


          <div className="flex flex-row gap-1 w-full justify-center ">
            <Button
              className="w-full bg-red-600 text-white"
              type="button"
              onClick={() => appDataManager.executeBatchOperations()}
            >
              Delete
            </Button>
            <Button
              className="border-2 border-slate-900 bg-slate-100 text-slate-900 w-full"
              type="button"
              onClick={() => setOpen(false)}
            >
              Cancel
            </Button>
          </div>
        </DialogHeader>
      </DialogContent>
    </Dialog>
  );
};

export default DeleteNoteCardAlert;
