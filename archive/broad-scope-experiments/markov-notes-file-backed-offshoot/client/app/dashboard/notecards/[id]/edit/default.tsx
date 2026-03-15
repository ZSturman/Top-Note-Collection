"use client"

import EditNoteCard from "../../components/EditNoteCard";

const NotecardEdit = ({ params }: { params: { id: string } }) => {
  return (
    <>
      <EditNoteCard id={params.id} />
    </>
  );
};

export default NotecardEdit;
