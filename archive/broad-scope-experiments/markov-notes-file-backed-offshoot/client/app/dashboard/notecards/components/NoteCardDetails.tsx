import React, { useEffect, useState } from "react";
import { NoteCardType } from "../types"; // Assuming this is the correct path to your types
import { getNoteCardById } from "../api"; // Placeholder for your actual API call to get note card details
import { format } from "date-fns";
import { useRouter } from "next/navigation";
import { RiArrowGoBackLine } from "react-icons/ri";

interface NoteCardDetailsProps {
  id: string;
}

const NoteCardDetails: React.FC<NoteCardDetailsProps> = ({ id }) => {
  const [noteCard, setNoteCard] = useState<NoteCardType | null>(null);

  const router = useRouter();

  useEffect(() => {
    const loadNoteCardDetails = async () => {
      const details = await getNoteCardById(id); // Replace with your actual API call
      setNoteCard(details);
    };

    loadNoteCardDetails();
  }, [id]);

  if (!noteCard) return <div>Loading...</div>;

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
    <div className="max-w-4xl mx-auto p-4 bg-white shadow-lg rounded-lg">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold text-gray-900">{noteCard.title}</h1>
        <button
        onClick={()=>router.back()}
        className="flex items-center text-sm text-blue-500 hover:text-blue-700 transition duration-150 ease-in-out"
      >
        <RiArrowGoBackLine className="mr-2" /> Back
      </button>
      </div>
      <div className="mb-4">
        <h2 className="text-xl font-semibold text-gray-800">Details</h2>
        <p className="text-gray-700 mt-1">{noteCard.content}</p>
      </div>
      <div className="grid grid-cols-2 gap-4">
        <div className="bg-gray-100 p-3 rounded">
          <h3 className="font-semibold text-gray-800">Statistics</h3>
          <ul className="mt-2">
            <li>Views: {noteCard.count.view}</li>
            <li>Skips: {noteCard.count.skip}</li>
            <li>
              Time in Queue: {formatTimeInQueue(noteCard.count.timeInQueue)}
            </li>
          </ul>
        </div>
        <div className="bg-gray-100 p-3 rounded">
          <h3 className="font-semibold text-gray-800">Dates</h3>
          <ul className="mt-2">
            <li className="flex flex-row justify-between">
              <p className="text-slate-500">Created:</p>
              <p className="">
                {format(new Date(noteCard.date.created), "PPpp")}
              </p>
            </li>

            <li className="flex flex-row justify-between">
              <p className="text-slate-500">Updated:</p>
              <p>{format(new Date(noteCard.date.updated), "PPpp")}</p>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default NoteCardDetails;
