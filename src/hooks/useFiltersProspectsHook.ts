"use client";
import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { useSearchParams, usePathname, useRouter } from "next/navigation";
import { DEFAULT_FILTERS_VALUES_PROSPECTS, CONVERT_ARRAY_FILTERS_VALUES } from "@/app/admin/prospectos/utils/constants";

export interface FormInputsProspects {
  firstName: string;
  lastName: string;
  phone: string;
  email: string;
  contactMethod: string;
  propertyType: string;
  leadStatus: string;
  operation: string;
  responsible: string;
}

export default function useFiltersProspectsHook() {
  const { handleSubmit, control, reset, setValue } = useForm<FormInputsProspects>({
    defaultValues: DEFAULT_FILTERS_VALUES_PROSPECTS,
  });

  const [isOpenModal, setIsOpenModal] = useState(false);
  const pathname = usePathname();
  const { replace } = useRouter();
  const searchParams = useSearchParams();

  useEffect(() => {
    const params = Object.fromEntries(searchParams.entries());
    for (const key of CONVERT_ARRAY_FILTERS_VALUES) {
      if (params[key]) {
        setValue(key as keyof FormInputsProspects, params[key]); // Usa el tipo
      }
    }
  }, [searchParams, setValue]);

  const onSubmit = (data: FormInputsProspects) => {
    console.log(data, "DATA-HOOK-FILTERS-RENTS");

    const params = new URLSearchParams();
    params.set("page", "1");

    // if (data.firstName) {
    //   params.set("nombre_prospecto", data.firstName);
    // }

    // if (data.nombre_locatario) {
    //   params.set("nombre_locatario", data.nombre_locatario);
    // }

    // if (data.id_personalizada_propiedad) {
    //   params.set("id_personalizada_propiedad", data.id_personalizada_propiedad);
    // }

    CONVERT_ARRAY_FILTERS_VALUES.forEach((param) => {
      console.log("🚀 ~ CONVERT_ARRAY_FILTERS_VALUES.forEach ~ param:", param)
      if (data[param as keyof FormInputsProspects]) {
        params.set(param, data[param as keyof FormInputsProspects]);
      }
    });

    replace(`${pathname}?${params.toString()}`);
  };

  const handleReset = () => {
    const params = new URLSearchParams();
    CONVERT_ARRAY_FILTERS_VALUES.forEach((param) => {
      params.delete(param);
    });
    params.set("page", "1");
    replace(`${pathname}?${params.toString()}`);
    reset(DEFAULT_FILTERS_VALUES_PROSPECTS);
  };

  return {
    isOpenModal,
    pathname,
    replace,
    searchParams,
    handleSubmit,
    control,
    reset,
    onSubmit,
    handleReset,
  };
}
