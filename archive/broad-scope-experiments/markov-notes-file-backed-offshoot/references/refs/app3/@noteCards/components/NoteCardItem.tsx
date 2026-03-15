"use client";

import React from "react";
import { NoteCardT } from "../../../../types/data";
import { handleTime } from "../../../../lib/utils/handleTime";
import { RiArrowTurnBackLine } from "react-icons/ri";
import { VscMove } from "react-icons/vsc";
import { MdModeEdit } from "react-icons/md";
import { RiDeleteBinLine } from "react-icons/ri";
import { IoMdInformationCircleOutline } from "react-icons/io";

import {
  editNote,
  moveNote,
  temporarilyDeleteNoteCard,
} from "../api/NoteCardManager";
import Link from "next/link";

interface Props {
  noteCard: NoteCardT;
  handleSkip: (id: string) => void;
}

const NoteCardItem = ({ noteCard, handleSkip }: Props) => {
  const noteCardTime = noteCard.date.addedToQueue;

  const elapsedTime = handleTime(noteCardTime);

  return (
    <div className="group">
      <div className="bg-slate-200 p-1 rounded-md text-black overflow-y-auto h-48">
        <h2 className="text-center">{noteCard.title}</h2>
        <h6>Skipped: {noteCard.count.skip}</h6>
        <h6>Viewed: {noteCard.count.view + 1}</h6>
        <h6>Time in Queue: {elapsedTime}</h6>
        <p className="text-left">{noteCard.content}</p>
      </div>
      <div className="opacity-0 text-lg flex flex-row gap-3 justify-end px-1 items-center group-hover:opacity-100">
        <button
          className="p-1"
          type="button"
          onClick={() => handleSkip(noteCard.id)}
        >
          <RiArrowTurnBackLine />
        </button>
        <button
          className="p-1"
          type="button"
          onClick={() => moveNote(noteCard)}
        >
          <VscMove />
        </button>
        <button
          className="p-1"
          type="button"
          onClick={() => editNote(noteCard)}
        >
          <MdModeEdit />
        </button>
        <button
          className="p-1"
          type="button"
          onClick={() => temporarilyDeleteNoteCard(noteCard)}
        >
          <RiDeleteBinLine />
        </button>

        <Link
          className="p-1"
          href={`/noteCards/${noteCard.id}`}
          key={noteCard.id}
        >
          <IoMdInformationCircleOutline />
        </Link>
      </div>
    </div>
  );
};

export default NoteCardItem;
