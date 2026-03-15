"use client";

import NoteDetails from "@/app/dashboard/notes/components/NoteDetails";
import ModalWrapper from "../../components/ModalWrapper";

export default function DefaultModal({ params }: { params: { id: string } }) {
  return (
    <ModalWrapper>
      <NoteDetails id={params.id} />
    </ModalWrapper>
  );
}
