import { ERROR_CODES } from './errorCodes';

// Tipo genérico de función validadora: recibe un valor y un payload opcional, retorna un string de error o null si es válido
export type ValidatorFn<T = string, P = Record<string, unknown>> = (value: T, payload?: P) => string | null;

// Valida que el campo no esté vacío
export const required = (): ValidatorFn<string> => (value) =>
  value && value.trim() !== '' ? null : ERROR_CODES.REQUIRED;

// Valida que el formato sea de email
export const isEmail = (): ValidatorFn<string> => (value) =>
  /\S+@\S+\.\S+/.test(value) ? null : ERROR_CODES.INVALID_EMAIL;

// Valida que la longitud mínima sea igual o mayor a "min"
export const minLength = (min: number): ValidatorFn<string> => (value) =>
  value.length >= min ? null : ERROR_CODES.MIN_LENGTH(min);

// Valida que la longitud máxima sea igual o menor a "max"
export const maxLength = (max: number): ValidatorFn<string> => (value) =>
  value.length <= max ? null : ERROR_CODES.MAX_LENGTH(max);

// Valida que el valor cumpla con una expresión regular
export const matches = (regex: RegExp): ValidatorFn<string> => (value) =>
  regex.test(value) ? null : ERROR_CODES.MATCHES;

// Valida que el valor sea igual a otro campo específico
export const equalsTo = <T = string>(field: string): ValidatorFn<T> => (value, payload) =>
  value === payload?.[field] ? null : `No coincide con el campo ${field}`;

// Valida que el valor contenga al menos una letra mayúscula
export const hasUppercase = (): ValidatorFn<string> => (value) =>
  /[A-Z]/.test(value) ? null : ERROR_CODES.UPPERCASE_REQUIRED;

// Valida que el valor contenga al menos un número
export const hasNumber = (): ValidatorFn<string> => (value) =>
  /\d/.test(value) ? null : ERROR_CODES.NUMBER_REQUIRED;

// Valida que el valor contenga al menos un símbolo o caracter especial
export const hasSymbol = (): ValidatorFn<string> => (value) =>
  /[^A-Za-z0-9]/.test(value) ? null : ERROR_CODES.SYMBOL_REQUIRED;

// Valida que la contraseña sea fuerte (mín. 8 caracteres, 1 mayúscula, 1 número, 1 símbolo)
export const isStrongPassword = (): ValidatorFn<string> => (value) => {
  const tests = [
    /.{8,}/.test(value),        // mínimo 8 caracteres
    /[A-Z]/.test(value),        // al menos una mayúscula
    /\d/.test(value),           // al menos un número
    /[^A-Za-z0-9]/.test(value), // al menos un símbolo
  ];
  return tests.every(Boolean) ? null : ERROR_CODES.WEAK_PASSWORD;
};

// Valida que el username solo tenga letras y números, sin espacios ni caracteres especiales
export const isValidUsername = (): ValidatorFn<string> => (value) =>
  /^[A-Za-z0-9]+$/.test(value) ? null : ERROR_CODES.INVALID_USERNAME;
