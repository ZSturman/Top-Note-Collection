"use client"
import React, { useState, useEffect } from "react";
import NoteListItemToolbar from "./NoteListItemToolbar";
import { NoteType, ContentBlock } from "../types"; // Ensure ContentBlock is imported
import { handleTime } from "@/lib/utils";
import { getNoteCardById } from "../../notecards/api";
import { NoteCardType } from "../../notecards/types";
import { useDashboard } from "../../dashboardContext/dashboardContext";
import { useRouter } from "next/navigation"

interface NoteListItemProps {
  note: NoteType;
}

type NoteContent = string | NoteCardType | { id: string; content: string; };

const NoteListItem: React.FC<NoteListItemProps> = ({ note }) => {
  const noteTime = note.date.addedToQueue;
  const elapsedTime = handleTime(noteTime);
  const [noteContents, setNoteContents] = useState<NoteContent[]>([]);
  const { dragging, dropping, setDragging, setDropping } = useDashboard();
  const router = useRouter();

  useEffect(() => {
    const fetchContentBlocks = async () => {
      const contentBlocks = await Promise.all(
        note.content.map(async (block: ContentBlock) => {
          if (block.type === "noteCard") {
            const card = await getNoteCardById(block.content);
            return card ? card : { id: block.content, content: "Note card not found" };
          } else {
            // For text blocks, just return the text content
            return block.content;
          }
        })
      );
      setNoteContents(contentBlocks as NoteContent[]);

    };

    fetchContentBlocks();
  }, [note.content]);

  const handleNoteClick = async () => {
    if (dragging.active) {
      setDropping({
        active: true,
        dropping: { section: "notes", id: note.id },
      });

      // Assuming `/dashboard/notes/${note.id}/edit` is the base path you want to navigate to
      let basePath = `/dashboard/notes/${note.id}/edit`;
      let params = new URLSearchParams();
      // Append your parameters here
      params.append("dragging", JSON.stringify(dragging.dragging));

      // Construct the final URL with query parameters
      let finalUrl = `${basePath}?${params.toString()}`;

      // Use router.push to navigate without reloading the page
      router.push(finalUrl);
    } else {
      router.push(`/dashboard/notes/${note.id}`)
    }
  };

  let itemStyle = "bg-slate-300 shadow-lg transition-all duration-200";

  if (dragging.active) {
    if (dragging.dragging.id === note.id) {
      // Item being dragged
      itemStyle = "bg-slate-200 scale-105 shadow-xl border-2 border-blue-500";
    } else if (dragging.dragging.section === "notes") {
      // Items that are disabled
      itemStyle =
        "bg-slate-400 text-slate-600 opacity-50 hover:cursor-not-allowed shadow-inner";
    } else {
      // Items that can be dropped onto
      itemStyle =
        "bg-green-500 hover:bg-green-400 hover:cursor-pointer shadow-lg";
    }
  }

  return (
    <div className={`group w-72`} onClick={handleNoteClick}>
      {!dragging.active && (
        <div className="opacity-0 flex flex-row justify-end gap-2 text-sm items-center group-hover:opacity-100 text-nowrap">
                    <p>
            skipped:
            <b>{note.count.skip}</b>
          </p>
          <p>
            viewed: <b>{note.count.view + 1}</b>
          </p>
          <p>
            in queue: <b>{elapsedTime}</b>
          </p>
        </div>
      )}

      <div
        className={`cursor-pointer p-4 rounded-md text-black overflow-hidden h-36 text-left ${itemStyle}`}
        onClick={handleNoteClick}
      >
        <h2 className="text-lg font-semibold">{note.title}</h2>

        {noteContents.map((content, index) => {
          if (typeof content === "string") {
            return <p key={`text-${index}`} className="text-slate-900">{content}</p>;
          } else {
            // Render NoteCard content or a placeholder if not found
            return <p key={`noteCard-${content.id}`} className="text-slate-900">{content.content}</p>;
          }
        })}
      </div>

      {!dragging.active && <NoteListItemToolbar noteId={note.id} className="opacity-0 text-lg flex flex-row gap-3 justify-end px-4 py-2 items-center group-hover:opacity-100" />}
    </div>
  );
};

export default NoteListItem;
