import { NoteUserInputType } from "../types";

interface ValidationRule {
  required?: { value: boolean; message: string };
  minLength?: { value: number; message: string };
  maxLength?: { value: number; message: string };
  // Adding a custom rule for array length to validate content array
  minArrayLength?: { value: number; message: string };
}

type ValidationRules = {
  [K in keyof NoteUserInputType]?: ValidationRule;
};

const validationRules: ValidationRules = {
  title: {
    required: { value: true, message: "Title is required" },
    minLength: { value: 1, message: "Title must have at least 1 character" },
    maxLength: { value: 50, message: "Title cannot be more than 50 characters" },
  },
  content: {
    minArrayLength: { value: 1, message: "At least one content block is required" },
  },
  // Add validation rules for other fields as necessary
};

export const validateForm = (
  formData: NoteUserInputType
): { isValid: boolean; errors: { [K in keyof NoteUserInputType]?: string } } => {
  let errors: { [K in keyof NoteUserInputType]?: string } = {};
  Object.keys(validationRules).forEach((field) => {
    const key = field as keyof NoteUserInputType;
    const rules = validationRules[key];
    const fieldValue = formData[key];

    if (rules?.required?.value && !fieldValue) {
      errors[key] = rules.required.message;
    } else if (
      rules?.minLength?.value &&
      typeof fieldValue === 'string' && // Additional type check for string-specific validation
      fieldValue.length < rules.minLength.value
    ) {
      errors[key] = rules.minLength.message;
    } else if (
      rules?.minArrayLength?.value &&
      Array.isArray(fieldValue) && // Type check for array-specific validation
      fieldValue.length < rules.minArrayLength.value
    ) {
      errors[key] = rules.minArrayLength.message;
    }
  });

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  };
};
