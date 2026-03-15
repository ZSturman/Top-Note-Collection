import { NoteCardT } from "@/types/data";

const NoteCardDetails = ({noteCard} :{noteCard: NoteCardT}) => {
  return (
    <div className="bg-neutral-800 min-h-screen text-3xl">
      <article className="p-12 bg-white">{noteCard.id}</article>
    </div>
  )
};

export default NoteCardDetails;
