"use client";

import NewNoteCard from "@/app/dashboard/notecards/components/NewNoteCard";
import ModalWrapper from "../../components/ModalWrapper";

export default function DefaultModal() {
  return (
    <ModalWrapper>
      <NewNoteCard />
    </ModalWrapper>
  );
}
