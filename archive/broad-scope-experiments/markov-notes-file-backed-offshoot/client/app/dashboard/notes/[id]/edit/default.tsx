"use client"

import EditNote from "../../components/EditNote";

const DefaultNotecardEdit = ({ params }: { params: { id: string } }) => {
  return (
    <>
      <EditNote id={params.id} />
    </>
  );
};

export default DefaultNotecardEdit;
