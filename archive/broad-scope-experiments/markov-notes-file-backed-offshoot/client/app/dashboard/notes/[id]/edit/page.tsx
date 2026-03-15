"use client";

import EditNote from "../../components/EditNote";

const NotecardEdit = ({ params }: { params: { id: string } }) => {
  return <EditNote id={params.id} />;
};

export default NotecardEdit;
