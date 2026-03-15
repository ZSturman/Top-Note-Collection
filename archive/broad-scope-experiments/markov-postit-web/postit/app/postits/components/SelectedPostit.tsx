"use client";
import { PostitContext } from "@/context/postitContext";
import React, { useContext, useState } from "react";
import { format } from "date-fns";
import { MdOutlineWatchLater, MdWatchLater } from "react-icons/md";
import UpdatePostitForm from "../forms/UpdatePostitForm";
import { VscEdit } from "react-icons/vsc";
import { EditorContent, useEditor } from '@tiptap/react'
import StarterKit from '@tiptap/starter-kit'

const SelectedPostit = () => {
  const { selectedPostit } = useContext(PostitContext);
  
  const [editable, setEditable] = useState(false);
  const editor = useEditor({
    editable,
    content: selectedPostit ? selectedPostit.content : "",
    extensions: [StarterKit],
  })

  if (!selectedPostit) {
    return null;
  }



  return (
    <>
      {selectedPostit.dateCreated && (
        <>
          <div>Created: </div>
          <div>
            <MdWatchLater />
            {format(new Date(selectedPostit.dateCreated), "MMMM d, yyyy, p")}
          </div>
        </>
      )}

      {selectedPostit.dateUpdated && (
        <>
          <div>Updated: </div>
          <div>
            <MdOutlineWatchLater />
            {format(new Date(selectedPostit.dateUpdated), "MMMM d, yyyy, p")}
          </div>
        </>
      )}

      

      {editable ? (
        <UpdatePostitForm postit={selectedPostit} editable={editable} setEditable={setEditable}/>
      ) : (
        <div>
          {selectedPostit.content}
          <button onClick={() => setEditable(!editable)}>
            <VscEdit />
          </button>
        </div>
      )}
    </>
  );
};

export default SelectedPostit;
