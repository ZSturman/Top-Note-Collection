"use client";
import { useEditor, EditorContent } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import Toolbar from "./Toolbar";
import Heading from "@tiptap/extension-heading";
import { useEffect, useState } from "react";

export default function Tiptap({
  content,
  onChange,
  clearNode,
}: {
  content: string;
  onChange: (richText: string) => void;
  clearNode?: boolean;
}) {
  const [showToolbar, setShowToolbar] = useState(false);

  const editor = useEditor({
    extensions: [
      StarterKit.configure({}),
      Heading.configure({
        HTMLAttributes: {
          class: "text-xl font-bold",
          levels: [2],
        },
      }),
    ],
    content,
    editorProps: {
      attributes: {
        class: "rounded-md border min-h-[150px] border-input w-full bg-white p-2 focus:ring-2 focus:ring-primary focus:ring-opacity-50 focus:outline-none",
      },
    },
    onUpdate({ editor }) {
      onChange(editor.getText());
      console.log(editor.getJSON())
    },
    onFocus() {
      setShowToolbar(true);
    },
  });

  useEffect(() => {
    if (clearNode && editor) {
      editor.commands.clearContent();
    }
  }, [clearNode]);

  return (
    <div className="flex flex-col justify-stretch min-h-[1rem] min-w-[300px]">
      {showToolbar && <Toolbar editor={editor} />}
      <EditorContent editor={editor} />
    </div>
  );
}
