import React from "react";
import CollapsableSettings from "./CollapsableSettings";

type NoteTextboxProps = {
  selectedPoppedNote: PoppedNote;
};

const NoteTextbox = ({ selectedPoppedNote }: NoteTextboxProps) => {
  return (
    <div>
      <CollapsableSettings />

      <div className="p-3">
        <textarea
          className="w-full h-96 bg-zinc-800 p-3"
          value={selectedPoppedNote.content}
          onChange={(e) => {
            console.log(e.target);
          }}
        />
      </div>
    </div>
  );
};

export default NoteTextbox;
