/* export interface NoteCardInputs {
  title: string;
  content: string;
}

export interface NoteCardUserInputType {
  title: string;
  content: string;
  creationDate: string;
  priority: number;
  isUrgent: boolean;
  attachment: File;
}

interface PatternRule {
  value: RegExp;
  message: string;
}

interface CustomRule<T> {
  validator: (value: T) => boolean;
  message: string;
}

export interface ValidationRule {
  required?: { value: boolean; message: string };
  minLength?: { value: number; message: string };
  maxLength?: { value: number; message: string };
  pattern?: PatternRule;
  custom?: CustomRule<any>;
  date?: DateRule;
  number?: NumberRule;
  file?: FileRule;
}

interface DateRule {
  before?: { value: string; message: string };
  after?: { value: string; message: string };
}

interface NumberRule {
  min?: { value: number; message: string };
  max?: { value: number; message: string };
  integer?: { value: boolean; message: string };
}

interface FileRule {
  maxSize?: { value: number; message: string }; // Size in bytes
  acceptedTypes?: { value: string[]; message: string };
}



export type ValidationRules = {
  [K in keyof NoteCardUserInputType]?: ValidationRule;
};

export const validationRules: ValidationRules = {
  title: {
    required: { value: true, message: "Title is required" },
    minLength: { value: 1, message: "Title must have at least 1 character" },
    maxLength: { value: 50, message: "Title must be at most 50 characters long" },
    pattern: { value: /^[a-zA-Z0-9 ]*$/, message: "Title can only contain alphanumeric characters and spaces" },
  },
  content: {
    required: { value: true, message: "Content is required" },
    minLength: { value: 5, message: "Content must have at least 5 characters" },
    maxLength: { value: 500, message: "Content cannot be more than 500 characters" },
    custom: {
      validator: (content) => !content.includes("forbidden"),
      message: "Content cannot include forbidden words",
    },
  },
  creationDate: {
    date: {
      after: { value: '2023-01-01', message: "Date must be after Jan 1, 2023" },
      before: { value: '2024-01-01', message: "Date must be before Jan 1, 2024" }
    }
  },
  priority: {
    number: {
      min: { value: 1, message: "Priority must be at least 1" },
      max: { value: 5, message: "Priority must be at most 5" },
      integer: { value: true, message: "Priority must be an integer" }
    }
  },
  isUrgent: {
    // For boolean toggles, you might not need additional rules besides `required`
  },
  attachment: {
    file: {
      maxSize: { value: 2 * 1024 * 1024, message: "File size must not exceed 2MB" },
      acceptedTypes: { value: ['image/jpeg', 'image/png', 'application/pdf'], message: "Invalid file type" }
    }
  },
};
















 */