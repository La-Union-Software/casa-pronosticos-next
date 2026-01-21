import { Controller } from "react-hook-form";
import { useState } from "react";
import DatePicker from "react-datepicker";
import { es } from "date-fns/locale/es";
import "react-datepicker/dist/react-datepicker.css";

const colorDefaultFocus = `focus:ring-[#5c7e96] focus:border-[#5c7e96] focus-visible:border-[#5c7e96]`;

export default function DatePickerCustom({
  control,
  name,
  placeholder,
  labelName,
}: any) {
  return (

    <>
    <div>
      {labelName && (
        <label
          htmlFor={name}
          className="w-full text-sm font-medium leading-6 text-[#5C7E96]"
        >
          {labelName}
        </label>
      )}
      <Controller
        control={control}
        name={name}
        render={({ field }) => (
          <DatePicker
            {...field}
            autoComplete="off"
            placeholderText={placeholder}
            dateFormat="dd/MM/yyyy"
            locale={es}
            selected={field.value}
            onChange={(date: any) => field.onChange(date)}
            className={`block w-full border-gray-300 py-[10px] px-4 mt-2 rounded-lg text-gray-500 shadow-sm focus:outline-none focus:ring-1 focus-visible:ring-2 ring-1 ring-inset ring-gray-300 focus:ring-inset outline-none ${colorDefaultFocus}`}
          />
        )}
      />
      </div>
    </>
  );
}