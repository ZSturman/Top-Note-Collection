"use client";

import EditNoteCard from "@/app/dashboard/notecards/components/EditNoteCard";
import ModalWrapper from "../../../components/ModalWrapper";

export default function DefaultModal({ params }: { params: { id: string } }) {
  return (
    <ModalWrapper>
      <EditNoteCard id={params.id} />
    </ModalWrapper>
  )
}
