import { NoteCardUserInputType } from "../types/noteCardUserInputType";

export interface NoteCardInputs {
  content: string;
}

export interface ValidationRule {
  required?: { value: boolean; message: string };
  minLength?: { value: number; message: string };
  maxLength?: { value: number; message: string };
}

export type ValidationRules = {
  [K in keyof NoteCardUserInputType]?: ValidationRule;
};

export const validationRules: ValidationRules = {
  content: {
    required: { value: true, message: "Content is required" },
    minLength: { value: 5, message: "Content must have at least 5 characters" },
    maxLength: {
      value: 500,
      message: "Content cannot be more than 500 characters",
    },
  },
};
