"use client";
import React, { useState } from "react";

type PoppedNoteSectionProps = {
    sectionHeader: string;
    notes: PoppedNote[];
}

const PoppedNoteSection = ({ sectionHeader, notes }: PoppedNoteSectionProps) => {
  const [sectionCollapsed, setSectionCollapsed] = useState<boolean>(false);

  const handleSectionHeaderClick = () => {
    setSectionCollapsed(!sectionCollapsed);
  };
  return (
    <div className="py-3">
      <button className="text-zinc-400 text-lg" onClick={handleSectionHeaderClick}>
      {sectionHeader}
      </button>
      {sectionCollapsed ? null : (
        <ul className="pl-2">
          {notes.map((note) => (
            <li key={note.id} className="border-b-2 border-zinc-500 py-2">
              {note.content}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default PoppedNoteSection;
