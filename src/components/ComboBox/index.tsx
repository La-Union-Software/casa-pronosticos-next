import { Controller } from "react-hook-form";

interface Option {
  name: string;
  value?: number | string;
}

const options_default = [
  { name: "A", value: 0 },
  { name: "B", value: 1 },
  { name: "C", value: 2 },
  { name: "D",  value: 3 },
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
  nameOptions?: string;
  defaultValue: string;
  otherValue?: boolean;
  rules?: Record<string, any>;
  edit?: string;
  valueKey?: string;
}

const colorDefaultFocus = `focus:ring-[#5c7e96] focus:border-[#5c7e96] focus-visible:border-[#5c7e96]`;

export default function ComboBox({
  labelName = "",
  id,
  control,
  name = "combo",
  rules = {},
  otherValue = false,
  nameOptions = "name",
  valueKey = "value",
  options = options_default,
  defaultValue = "Elegir*",
  edit,
}: ComboBoxProps) {
  return (
    <div className="w-full">
      {labelName && (
        <label
          htmlFor={id}
          className="block mb-2 text-sm font-normal leading-6 text-[#5c7e96]"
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
              id={id}
              name={id}
              autoComplete="category"
              className={`block w-full border-gray-300 py-[10px] px-4 rounded-lg text-gray-500 shadow-sm focus:outline-none focus:ring-1 focus-visible:ring-2 ring-1 ring-inset ring-gray-300 focus:ring-inset outline-none ${colorDefaultFocus} ${edit}`}
            >
              <option key={"defaultValue"} value={defaultValue}>
                {defaultValue}
              </option>
              {!otherValue && (
                options.map((opt: any) => (
                  <option className="uppercase" key={opt[valueKey]} value={opt[valueKey]}>
                    {opt[nameOptions]}
                  </option>
                ))
              )}
              {otherValue && (
                options.map((opt: any) => (
                  <option className="uppercase" key={opt.value} value={opt.value}>
                    {opt[nameOptions]}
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