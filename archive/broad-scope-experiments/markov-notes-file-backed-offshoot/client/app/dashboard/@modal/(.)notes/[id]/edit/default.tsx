"use client";

import EditNote from "@/app/dashboard/notes/components/EditNote";
import ModalWrapper from "../../../components/ModalWrapper";

export default function DefaultModal({ params }: { params: { id: string } }) {
  return (
   <ModalWrapper>
    <EditNote id={params.id} />
   </ModalWrapper>
  );
}
