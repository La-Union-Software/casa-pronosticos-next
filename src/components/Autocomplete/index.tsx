import { useState, Fragment } from "react";

interface Props {
    handleSearch: (query: string) => void;
    query: string;
    options?: { direccion_ubicacion: string, id_propiedad: number }[];
    inputRounded?: string;
    placeholder?: string;
    labelName?: string;
    edit?: string;
    setDataStep?: any;
    dataStep?: any;
}

const people = [
    { direccion_ubicacion: "Durward Reynolds" },
    { direccion_ubicacion: "Kenton Towne" },
    { direccion_ubicacion: "Therese Wunsch" },
    { direccion_ubicacion: "Benedict Kessler" },
    { direccion_ubicacion: "Katelyn Rohan" },
];

const colorDefaultFocus = `focus:border-[#5c7e96] focus:ring-[#5c7e96]`;

export default function AutoComplete({
    handleSearch,
    inputRounded = "rounded-lg",
    placeholder = "Buscar por dirección",
    labelName = "",
    setDataStep,
    dataStep,
    edit = "",
    query,
    options = [],
}: Props) {
    const [selected, setSelected] = useState(false);
    const [showOptions, setShowOptions] = useState(false); // No mostrar opciones al inicio

    const filteredOptions =
        query === ""
            ? []
            : options.filter((option) =>
                option.direccion_ubicacion.toLowerCase().includes(query.toLowerCase())
            );

    return (
        <div>
            {labelName && (
                <label
                    htmlFor={"autocomplete"}
                    className={`block text-sm text-[#5c7e96] font-normal leading-6 mb-2 ${edit}`}
                >
                    {labelName}
                </label>
            )}
            <input
                value={query}
                onChange={(e) => {
                    handleSearch(e.target.value);
                    setSelected(false);
                    setShowOptions(true);
                }}
                id="search"
                type="text"
                placeholder={placeholder}
                className={`text-gray-500 border border-gray-300 py-2 px-4 ${inputRounded} ${colorDefaultFocus} outline-none focus:ring-1 w-full`}
            />
            {/* Mostrar el box solo si no se ha seleccionado una opción y hay texto */}
            {!selected && showOptions && (
                <>
                    {filteredOptions.length > 0 ? (
                        <div className="border-2 border-[#5C7E96] rounded-sm mt-2 max-h-40 overflow-y-auto">
                            {filteredOptions.map((option) => (
                                <li
                                    key={option.id_propiedad}
                                    onClick={() => {
                                        handleSearch(option.direccion_ubicacion);
                                        setSelected(true); // Marcar como seleccionado
                                        setShowOptions(false); // Ocultar el box
                                        setDataStep({ ...dataStep, id_propiedad: option.id_propiedad });
                                    }}
                                    className={`${query === option.direccion_ubicacion
                                            ? "bg-[#5C7E96] text-white"
                                            : "bg-white text-black"
                                        } hover:bg-gray-300 hover:text-black cursor-pointer list-none px-2 py-2`}
                                >
                                    {option.direccion_ubicacion}
                                </li>
                            ))}
                        </div>
                    ) : (
                        <p className="text-sm font-semibold text-gray-500 mt-3 py-2">
                            No se encontró ninguna opción
                        </p>
                    )}
                </>
            )}
        </div>
    );
}
