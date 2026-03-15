"use client";

import NoteCardDetails from "@/app/dashboard/notecards/components/NoteCardDetails";
import ModalWrapper from "../../components/ModalWrapper";


export default function DefaultModal({ params }: { params: { id: string } }) {
  return (
   <ModalWrapper>
    <NoteCardDetails id={params.id} />
   </ModalWrapper>
  );
}
