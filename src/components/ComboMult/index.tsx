import { useState } from "react";
import { Controller } from "react-hook-form";

interface Option {
  name: string;
  value?: number;
}

const options_default = [
  { name: "A", value: 0 },
  { name: "B", value: 1 },
  { name: "C", value: 2 },
  { name: "D", value: 3 },
  { name: "E", value: 4 },
  { name: "F", value: 5 },
];

interface ComboBoxProps {
  labelName: string;
  name: string;
  placeholder?: string;
  control: any;
  id: any;
  options: Option[];
  defaultValue: string;
  otherValue?: boolean;
  rules?: Record<string, any>;
  edit?: string;
}

const colorDefaultFocus = `focus:ring-primary-500 focus:border-primary-500 focus-visible:border-primary-500`;

export default function ComboBox({
  labelName = "",
  id,
  control,
  name = "combo",
  rules = {},
  otherValue = false,
  options = options_default,
  defaultValue = "Elegir*",
  edit,
}: ComboBoxProps) {
  const [selectedOptions, setSelectedOptions] = useState<string[]>([]);

  const handleSelectChange = (event: React.ChangeEvent<HTMLSelectElement>, field: any) => {
    const selectedValues = Array.from(event.target.selectedOptions, (option) => option.value);
    if (selectedValues.length <= 2) {
      setSelectedOptions(selectedValues);
      field.onChange(selectedValues); // Actualiza el valor en react-hook-form
    } else {
      event.preventDefault();
    }
  };

  return (
    <div className="w-full">
      {labelName && (
        <label
          htmlFor={id}
          className="block mb-2 text-sm font-medium leading-6 text-gray-900"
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
            <select
              {...field}
              multiple
              value={selectedOptions}
              onChange={(e) => handleSelectChange(e, field)}
              id={id}
              name={id}
              autoComplete="category"
              className={`block w-full border-gray-300 py-[10px] px-4 rounded-lg text-gray-500 shadow-sm focus:outline-none focus:ring-1 focus-visible:ring-2 ring-1 ring-inset ring-gray-300 focus:ring-inset outline-none ${colorDefaultFocus} ${edit}`}
            >
              <option key={"defaultValue"} value={defaultValue} disabled>
                {defaultValue}
              </option>
              {!otherValue && (
                options.map((opt) => (
                  <option className="uppercase" key={opt.name} value={opt.name}>
                    {opt.name}
                  </option>
                ))
              )}
              {otherValue && (
                options.map((opt) => (
                  <option className="uppercase" key={opt.value} value={opt.name}>
                    {opt.name}
                  </option>
                ))
              )}
            </select>
            {fieldState.invalid && fieldState.error && (
              <div className="w-full my-2 bg-red-400 p-2 flex flex-grow items-center text-white rounded-lg">
                {fieldState.error.message}
              </div>
            )}
          </>
        )}
      />
    </div>
  );
}
