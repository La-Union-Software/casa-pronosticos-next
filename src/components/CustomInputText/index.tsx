import { useState, ChangeEvent } from "react";
import { Controller } from "react-hook-form";

interface InputProps {
  labelName: string;
  name: string;
  placeholder?: string;
  control?: any;
  type?: string;
  rules?: Record<string, any>;
  inputRounded?: string;
  disabled?: boolean;
  mask?: boolean;
  edit?: string;
}

const colorDefaultFocus = `focus:border-[#5c7e96] focus:ring-[#5c7e96]`;

export default function CustomInputText({
  labelName,
  name,
  placeholder = "",
  type = "text",
  control,
  edit = "",
  rules = {},
  inputRounded = "rounded-lg",
  disabled = false,
  mask = false,
}: InputProps) {
  
  return (
    <>
      {labelName && (
        <label
          htmlFor={name}
          className={`block text-sm text-[#5c7e96] font-normal leading-6 mb-2 ${edit}`}
        >
          {labelName}
        </label>
      )}
      <Controller
        name={name}
        control={control}
        rules={rules}
        render={({ field, fieldState }) => (
          <>
            <input
              {...field}
              id={name}
              type={type}
              disabled={disabled}
              placeholder={placeholder}
              className={`text-gray-500 border border-gray-300 py-2 px-4 ${inputRounded} ${colorDefaultFocus} outline-none focus:ring-1 w-full`}
              // onChange={handleChange}
            />
            {fieldState.invalid && (
              <div className="w-full my-2 bg-red-400 p-2 flex flex-grow items-center text-white rounded-lg">
                {fieldState?.error?.message}
              </div>
            )}
          </>
        )}
      />
    </>
  );
}