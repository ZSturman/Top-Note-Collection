import { NoteCardUserInputType } from "../types/noteCardUserInputType";

interface ValidationRule {
  required?: { value: boolean; message: string };
  minLength?: { value: number; message: string };
  maxLength?: { value: number; message: string };
}

type ValidationRules = {
  [K in keyof NoteCardUserInputType]?: ValidationRule;
};

const validationRules: ValidationRules = {
  content: {
    required: { value: true, message: "Content is required" },
    minLength: { value: 1, message: "Content must have at least 5 characters" },
    maxLength: {
      value: 7500,
      message: "Content cannot be more than 500 characters",
    },
  },
};



export const validateForm = (
    formData: NoteCardUserInputType
  ): { isValid: boolean; errors: { [K in keyof NoteCardUserInputType]?: string } } => {
    let errors: { [K in keyof NoteCardUserInputType]?: string } = {};
    Object.keys(validationRules).forEach((field) => {
      const key = field as keyof NoteCardUserInputType;
      const rules = validationRules[key];
      const fieldValue = formData[key];
  
      if (rules?.required?.value && !fieldValue) {
        errors[key] = rules.required.message;
      } else if (
        rules?.minLength?.value &&
        fieldValue.length < rules.minLength.value
      ) {
        errors[key] = rules.minLength.message;
      }
    });
  
    return {
      isValid: Object.keys(errors).length === 0,
      errors,
    };
  };