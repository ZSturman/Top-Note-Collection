import React from "react";
import NoteCardListItemToolbar from "./NoteCardListItemToolbar";
import { NoteCardType } from "../types";
import { handleTime } from "@/lib/utils";
import { useDashboard } from "../../dashboardContext/dashboardContext";
import { useNoteCardList } from "../dataManager";
import { FaCheckDouble } from "react-icons/fa";


interface NoteCardListItemProps {
  noteCard: NoteCardType;
}

const NoteCardListItem: React.FC<NoteCardListItemProps> = ({ noteCard }) => {
  const noteCardTime = noteCard.date.addedToQueue;
  const elapsedTime = handleTime(noteCardTime);
  const { dragging, setDragging } = useDashboard();
  const { justAdded } = useNoteCardList();

  let itemStyle = "bg-slate-300 shadow-lg";

  let overlayStyle = "absolute top-0 left-0 w-full h-full bg-black bg-opacity-50 flex items-center justify-center text-white text-xl font-bold opacity-0";

  if (dragging.active) {
    if (dragging.dragging.id === noteCard.id) {
      itemStyle += " animate-pulse bg-slate-200 scale-105 shadow-xl border-2 border-blue-500 shadow-lg shadow-cyan-500/50 ";
      overlayStyle = "absolute top-0 left-0 w-full h-full bg-black bg-opacity-50 flex items-center justify-center text-white opacity-100"; 
    } else if (dragging.dragging.section === "noteCards") {
      itemStyle +=
        "bg-slate-400 text-slate-600 opacity-70 hover:cursor-not-allowed shadow-inner";
    } else {
      itemStyle +=
        "bg-green-500 hover:bg-green-400 hover:cursor-pointer shadow-lg";
    }
  }

  return (
    <div className="group w-72 relative">
      {!dragging.active && (
        <div className="opacity-0 flex flex-row justify-end gap-2 text-sm items-center group-hover:opacity-100 text-nowrap">
          <p>skipped: <b>{noteCard.count.skip}</b></p>
          <p>viewed: <b>{noteCard.count.view + 1}</b></p>
          <p>in queue: <b>{elapsedTime}</b></p>
        </div>
      )}


      <div className={`bg-slate-200 p-1 rounded-md text-black overflow-y-scroll h-36 text-left ${itemStyle}`}>
        {dragging.dragging?.id === noteCard.id && (
          <div className={`${overlayStyle} flex flex-col`}>
            <p className="m-2">Add to: </p>
            <div className="flex flex-row gap-2 items-center justify-center">
            <button className=" text-white p-2 bg-slate-700 rounded-md hover:bg-slate-800" onClick={() => setDragging({ active: false, dragging: null })}>Note</button>
            <p>or</p>
            <button className=" text-white p-2 bg-slate-800 rounded-md hover:bg-slate-900" onClick={() => setDragging({ active: false, dragging: null })}>Project</button>


            </div>
            <button className=" text-white text-sm p-1 m-2 bg-slate-500 rounded-md hover:bg-slate-600" onClick={() => setDragging({ active: false, dragging: null })}>Cancel</button>
          </div>
        )}
        <h2 className="text-lg font-semibold flex flex-row">
          {justAdded && justAdded.id === noteCard.id && (
            <div className="text-green-600 text-sm items-center justify-center flex pr-1">
              <FaCheckDouble /> New
              </div>
          )}
          
          {noteCard.title}
          
          </h2>
        <p>{noteCard.content}</p>
      </div>

      {!dragging.active && (
        <NoteCardListItemToolbar
          noteCardId={noteCard.id}
          className="opacity-0 text-lg flex flex-row gap-3 justify-end px-1 items-center group-hover:opacity-100"
        />
      )}
    </div>
  );
};


export default NoteCardListItem;
