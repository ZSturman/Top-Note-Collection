"use client";

import NewNote from "@/app/dashboard/notes/components/NewNote";
import ModalWrapper from "../../components/ModalWrapper";

export default function Modal({ params }: { params: { id: string } }) {
  return (
    <ModalWrapper>
      <NewNote />
    </ModalWrapper>
  );
}
