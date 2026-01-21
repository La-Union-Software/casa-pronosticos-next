"use client";
import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { useSearchParams, usePathname, useRouter } from "next/navigation";
import {
  DEFAULT_FILTERS_VALUES_POSTS,
  CONVERT_ARRAY_FILTERS_VALUES,
} from "@/app/admin/propiedades/utils/constants";

export interface FormInputsClients {
  name?: string;
  num?: string;
  status?: string;
  fecha?: string;
  type?: string;
  direccion?: string;
  id_tipologia?: any;
}

export default function useFiltersHook() {
  const { handleSubmit, control, reset, setValue } = useForm<FormInputsClients>(
    {
      defaultValues: DEFAULT_FILTERS_VALUES_POSTS,
    }
  );

  const [isOpenModal, setIsOpenModal] = useState(false);
  const pathname = usePathname();
  const { replace } = useRouter();
  const searchParams = useSearchParams();

  useEffect(() => {
    const params = Object.fromEntries(searchParams.entries());
    for (const key of CONVERT_ARRAY_FILTERS_VALUES) {
      if (params[key]) {
        setValue(key as keyof FormInputsClients, params[key]); // Usa el tipo
      }
    }
  }, [searchParams, setValue]);

  const onSubmit = (data: FormInputsClients) => {
    console.log(data, "filterData");

    const params = new URLSearchParams();
    params.set("page", "1");

    if (data.status) {
      params.set("status", data.status);
    }

    if (data.num) {
      params.set("number", data.num);
    }

    if (data.type) {
      params.set("type", data.type);
    }

    if (data.name) {
      params.set("name", data.name);
    }

    if (data.direccion) {
      params.set("direccion", data.direccion);
    }

    CONVERT_ARRAY_FILTERS_VALUES.forEach((param) => {
      if (data[param as keyof FormInputsClients]) {
        params.set(param, data[param as keyof FormInputsClients]);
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
    reset(DEFAULT_FILTERS_VALUES_POSTS);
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
