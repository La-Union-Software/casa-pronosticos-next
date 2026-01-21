import { ChangeEvent, useState } from "react";
import { Controller } from "react-hook-form";

interface TextAreaProps {
  labelName: string;
  name: string;
  placeholder?: string;
  control?: any;
  rules?: Record<string, any>;
  maxLength?: number;
  counter?: boolean;
  currentChars?: number;
  defaultValue?: string;
  edit?: string;
}

const colorDefaultFocus = `focus:border-[#5c7e96] focus:ring-[#5c7e96]`;

export default function TextArea({
  labelName,
  name,
  placeholder = "",
  control,
  rules = {},
  maxLength = 250,
  counter = false,
  currentChars = 0,
  defaultValue = "",
  edit = ''
}: TextAreaProps) {
  const [value, setValue] = useState("");

  const handleChange = (event: ChangeEvent<HTMLTextAreaElement>) => {
    setValue(event.target.value);
  };

  return (
    <div>
      <label className="" htmlFor={name}>{labelName}</label>
      <Controller
        name={name}
        control={control}
        rules={rules}
        render={({ field }) => (
          <textarea
            {...field}
            id={name}
            defaultValue={defaultValue}
            value={value}
            onChange={(e) => {
              handleChange(e);
              field.onChange(e);
            }}
            maxLength={maxLength}
            placeholder={placeholder}
            className={`resize-none text-gray-500 border border-gray-300 mt-2 py-2 px-4 rounded-lg outline-none focus:ring-1 w-full ${colorDefaultFocus} ${edit} h-20`}
          />
        )}
      />
      {counter && (
        <p className="ml-2">
          Caracteres:
          <span className="text-primary-500 ml-2">{currentChars}/{maxLength}</span> 
        </p>
      )}
    </div>
  );
}