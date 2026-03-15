import React, { useEffect, useState } from "react";
import { ContentBlock, NoteType } from "../types"; // Assuming this is the correct path to your types
import { getNoteById } from "../api"; // Placeholder for your actual API call to get note card details
import { format } from "date-fns";
import { useRouter } from "next/navigation";
import { RiArrowGoBackLine } from "react-icons/ri";
import { NoteCardType } from "../../notecards/types";
import { getNoteCardById } from "../../notecards/api";

interface NoteDetailsProps {
  id: string;
}

type NoteContent = string | { id: string; content: string };

const NoteDetails: React.FC<NoteDetailsProps> = ({ id }) => {
  const [note, setNote] = useState<NoteType | null>(null);
  const [noteContents, setNoteContents] = useState<NoteContent[]>([]);
  const [showDetails, setShowDetails] = useState<boolean>(false);

  const router = useRouter();

  useEffect(() => {
    const loadNoteDetails = async () => {
      const details = await getNoteById(id); // Replace with your actual API call
      if (details) {
        const contentBlocks = await Promise.all(
          details.content.map(async (block: ContentBlock) => {
            if (block.type === "noteCard") {
              const card = await getNoteCardById(block.content);
              return card
                ? card
                : { id: block.content, content: "Note card not found" };
            } else {
              // For text blocks, just return the text content
              return block.content;
            }
          })
        );
        setNoteContents(contentBlocks as NoteContent[]);
      }
      setNote(details);
    };

    loadNoteDetails();
  }, [id]);

  if (!note) return <div>Loading...</div>;

  const formatTimeInQueue = (milliseconds: number) => {
    const seconds = Math.floor(milliseconds / 1000);
    const minutes = Math.floor(seconds / 60);
    const hours = Math.floor(minutes / 60);
    const days = Math.floor(hours / 24);

    const remainingHours = hours % 24;
    const remainingMinutes = minutes % 60;
    const remainingSeconds = seconds % 60;

    return `${days > 0 ? `${days} days, ` : ""}${
      remainingHours > 0 ? `${remainingHours} hours, ` : ""
    }${
      remainingMinutes > 0 ? `${remainingMinutes} minutes, ` : ""
    }${remainingSeconds} seconds`;
  };

  return (
    <div className="max-w-4xl mx-auto py-4 bg-white shadow-lg rounded-lg">
      <div className="px-4 bg-slate-300 flex flex-row justify-between">
        <button
          onClick={() => setShowDetails(!showDetails)}
          className="text-sm text-slate-400 hover:text-slate-600"
        >
          {showDetails ? "Hide details" : "Show details"}
        </button>

        <div>Buttons for Edit, Delete and stuff</div>

        <button
          onClick={() => router.back()}
          className="flex items-center text-sm text-blue-500 hover:text-blue-700 transition duration-150 ease-in-out"
        >
          <RiArrowGoBackLine className="mr-2" /> Back
        </button>
      </div>

      <div className="mb-4 flex flex-col w-full  ">


        {showDetails && (
          <div className="p-4 w-full bg-slate-300 ">
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-gray-100 p-3 rounded">
                <h3 className="font-semibold text-gray-800">Statistics</h3>
                <ul className="mt-2">
                  <li>Views: {note.count.view}</li>
                  <li>Skips: {note.count.skip}</li>
                  <li>
                    Time in Queue: {formatTimeInQueue(note.count.timeInQueue)}
                  </li>
                </ul>
              </div>
              <div className="bg-gray-100 p-3 rounded">
                <h3 className="font-semibold text-gray-800">Dates</h3>
                <ul className="mt-2">
                  <li className="flex flex-row justify-between">
                    <p className="text-slate-500">Created:</p>
                    <p className="">
                      {format(new Date(note.date.created), "PPpp")}
                    </p>
                  </li>

                  <li className="flex flex-row justify-between">
                    <p className="text-slate-500">Updated:</p>
                    <p>{format(new Date(note.date.updated), "PPpp")}</p>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        )}
      </div>

      <div className="flex px-4">
          <h1 className="text-2xl font-bold text-gray-900">{note.title}</h1>
        </div>

      <div className="p-4 text-gray-700 ">
        {noteContents.map((content, index) => {
          if (typeof content === "string") {
            return <p key={`text-${index}`}>{content}</p>;
          } else {
            return (
              <div key={`noteCard-${content.id}`}>
                <p>{content.content}</p>
              </div>
            );
          }
        })}
      </div>
    </div>
  );
};

export default NoteDetails;
