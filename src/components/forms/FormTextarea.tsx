import { DictationField } from '@bitbaum/chatkit/react';

interface FormTextareaProps {
  label: string;
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  rows?: number;
  required?: boolean;
  helpText?: string;
}

/** The app's prose field: chatkit's DictationField (microphone included). */
export default function FormTextarea({
  label,
  value,
  onChange,
  placeholder,
  rows = 4,
  required = false,
  helpText,
}: FormTextareaProps) {
  return (
    <DictationField
      label={label}
      value={value}
      onValueChange={onChange}
      placeholder={placeholder}
      rows={rows}
      required={required}
      hint={helpText}
    />
  );
}
