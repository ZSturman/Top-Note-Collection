import { useMediaQuery } from "@uidotdev/usehooks";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
} from "@/components/ui/drawer";
import { useEffect, useState } from "react";
import { getNoteCardById, updateNoteCard } from "../api";

interface RemoveFromStackModalProps {
  id: string;
  setNoteCardDealtWith: (noteCardDealtWith: boolean) => void;
  noteId: string
}

const RemoveFromStackModal: React.FC<RemoveFromStackModalProps> = ({
  id,
  setNoteCardDealtWith,
  noteId,
}) => {
  const [open, setOpen] = useState(true);
  const [keeping, setKeeping] = useState<boolean>(false);
  //const isDesktop = useMediaQuery("(min-width: 768px)");

  useEffect(() => {
    return () => {
      //console.log("Unsubscribing from keeping");
    };
  }, [keeping]);

  const drawerTitle = "Keep NoteCard in Stack?";
  const description =
    "If you remove this NoteCard from the stack, it will no longer be available for review. You can always add it back later.";

  const removeNoteCardFromStack = async () => {
    const currentDateTime = new Date();
    return getNoteCardById(id).then((noteCard) => {
      if (noteCard.inQueue === false) {
        const updatedNoteCard = {
          ...noteCard,
          inStack: false,
          date: {
            ...noteCard.date,
            removedFromQueue: currentDateTime,
          },
          notes: [...noteCard.notes, noteId]
        };
        updateNoteCard(updatedNoteCard);
      } else {
        const updatedNoteCard = {
          ...noteCard,
          inQueue: false,
          inStack: false,
          date: {
            ...noteCard.date,
            removedFromQueue: currentDateTime,
          },
          notes: [...noteCard.notes, noteId],
          count: {
            ...noteCard.count,
            timeInQueue:
              noteCard.count.timeInQueue +
              (new Date(currentDateTime).getTime() -
                new Date(noteCard.date.addedToQueue).getTime()),
            skip: noteCard.count.skip + 1,
            view: noteCard.count.view + 1,
          },
        };
        updateNoteCard(updatedNoteCard);
      }
      setNoteCardDealtWith(true);
    });
  };

  //if (isDesktop) {
  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle className="text-center text-xl">
            {drawerTitle}
          </DialogTitle>
          {!keeping && <DialogDescription>{description}</DialogDescription>}
          <div className="flex flex-row gap-1 w-full justify-center ">
            <Button
              className="w-full"
              type="button"
              onClick={removeNoteCardFromStack}
              disabled={keeping}
            >
              Remove
            </Button>
            <Button
              className="border-2 border-slate-900 bg-slate-100 text-slate-900 w-full"
              type="button"
              onClick={() => setKeeping(true)}
              disabled={keeping}
            >
              Keep
            </Button>
          </div>

          {keeping && (
            <MoveToBackOfStackDrawer
              className="px-4"
              id={id}
              setNoteCardDealtWith={setNoteCardDealtWith}
              noteId={noteId}
            />
          )}
        </DialogHeader>
      </DialogContent>
    </Dialog>
  );
  //}
/* 
  return (
    <Drawer open={open} onOpenChange={setOpen}>
      <DrawerContent>
        <DrawerHeader className="text-left">
          <DrawerTitle>{drawerTitle}</DrawerTitle>
          <DrawerDescription>{description}</DrawerDescription>
        </DrawerHeader>
        <MoveToBackOfStackDrawer
          className="px-4"
          id={id}
          setNoteCardDealtWith={setNoteCardDealtWith}
        />
        <DrawerFooter className="pt-2">
          <DrawerClose asChild>
            <Button variant="outline">Cancel</Button>
          </DrawerClose>
        </DrawerFooter>
      </DrawerContent>
    </Drawer>
  ); */
};

function MoveToBackOfStackDrawer({
  className,
  id,
  setNoteCardDealtWith,
  noteId
}: {
  className: string;
  id: string;
  setNoteCardDealtWith: (noteCardDealtWith: boolean) => void;
  noteId: string
}) {
  const drawerTitle = "Move to Back of Stack?";
  const description =
    "`Yes` will set it in the queue to be reviewed after you've gone through all other items before it. `No` will leave it in it's current location";

  const moveToBackOfStack = async () => {
    const currentDateTime = new Date();
    return getNoteCardById(id).then((noteCard) => {
      if (noteCard.inQueue === false) {
        const updatedNoteCard = {
          ...noteCard,
          inStack: true,
          date: {
            ...noteCard.date,
            removedFromQueue: currentDateTime,
          },
          notes: [...noteCard.notes, noteId],
        };
        updateNoteCard(updatedNoteCard);
      } else {
        const updatedNoteCard = {
          ...noteCard,
          inQueue: false,
          inStack: true,
          date: {
            ...noteCard.date,
            removedFromQueue: currentDateTime,
          },
          notes: [...noteCard.notes, noteId],
          count: {
            ...noteCard.count,
            timeInQueue:
              noteCard.count.timeInQueue +
              (new Date(currentDateTime).getTime() -
                new Date(noteCard.date.addedToQueue).getTime()),
          },
        };
        updateNoteCard(updatedNoteCard);
      }
      setNoteCardDealtWith(true);
    });
  };

  return (
    <div className={`${className}`}>
      <DialogTitle className={`${className} text-center text-xl`}>
        {drawerTitle}
      </DialogTitle>
      <DialogDescription>{description}</DialogDescription>
      <div className="flex flex-row gap-1 w-full justify-center ">
        <Button className="w-full" type="button" onClick={moveToBackOfStack}>
          Yes
        </Button>
        <Button
          className="border-2 border-slate-900 bg-slate-100 text-slate-900 w-full"
          type="button"
          onClick={() => setNoteCardDealtWith(true)}
        >
          No
        </Button>
      </div>
    </div>
  );
}

export default RemoveFromStackModal;
