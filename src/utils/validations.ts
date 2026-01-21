import { format } from "date-fns";

const PATTERN_MAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const patternDigitsNumber = () => {
  return /^\d{1,6}$/;
};
const patternThreeDigitsNumber = () => {
  return /^\d{1,3}$/;
};

const validationPassword = () => {
  return {
    required: "La contraseña es requerida",
    minLength: {
      value: 8,
      message: "La contraseña debe tener al menos 8 caracteres!",
    },
  };
};


const validationMail = () => {
  return {
    required: "El correo electrónico es requerido",
    pattern: {
      value: PATTERN_MAIL,
      message: "Ingresa un correo electrónico válido",
    },
  };
};

const convertDate = (dateString: string): string => {
  const date = new Date(dateString);
  const options: Intl.DateTimeFormatOptions = {
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  };
  return date.toLocaleDateString('es-ES', options);
};

const convertDateDMA = (dateString: string | number | Date) => {
  const date = new Date(dateString);
  const formattedDate = format(date, "dd/MM/yyyy");
  return formattedDate;
};

function formatToISODate(date: string | number | Date) {
  return new Date(date).toISOString()
}

const formatNumberWithCommas = (value: { toString: () => string; }) => {
  try {
    const parts = value.toString().split(".");
    const integerPart = parts[0].replace(/\B(?=(\d{3})+(?!\d))/g, ".");
    const decimalPart = parts[1] ? parts[1].substring(0, 2) : "00";
    return `${integerPart},${decimalPart}`;
  } catch (error) {
    return "0,00";
  }
};

const validationString = (str: string | null | undefined, msg: any) => {
  if (str === undefined || str === null || str === "") {
    return `${msg}`;
  }

  return str;
};

const validationErrorAction = (err: any) => {
  console.log("ERROR-VALID", err);
  return JSON.stringify(err);
};

export {
  patternDigitsNumber,
  patternThreeDigitsNumber,
  formatNumberWithCommas,
  validationPassword,
  validationMail,
  convertDate,
  validationErrorAction,
  convertDateDMA,
  validationString,
  formatToISODate
};
