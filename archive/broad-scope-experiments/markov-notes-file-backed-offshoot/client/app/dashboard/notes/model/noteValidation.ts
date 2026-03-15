import { NoteCardType } from "../../notecards/types";
import { NoteUserInputType } from "../types";

export interface NoteInputs {
  title: string;
  noteCards: string[];
}

export interface ValidationRule {
  required?: { value: boolean; message: string };
  minLength?: { value: number; message: string };
  maxLength?: { value: number; message: string };
}

export type ValidationRules = {
  [K in keyof NoteUserInputType]?: ValidationRule;
};

export const validationRules: ValidationRules = {
  title: {
    required: { value: true, message: "Title is required" },
    minLength: { value: 1, message: "Title must have at least 5 characters" },
    maxLength: {
      value: 100,
      message: "Title cannot be more than 100 characters",
    },
  },
  noteCards: {
    required: { value: true, message: "Note Cards are required" },
  },
};
