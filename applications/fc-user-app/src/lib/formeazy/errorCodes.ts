export const ERROR_CODES = {
  // Reglas generales
  REQUIRED: 'Este campo es obligatorio.',
  INVALID_EMAIL: 'El correo electrónico no es válido.',
  INVALID_FORMAT: 'El formato ingresado es inválido.',
  INVALID_NUMBER: 'Debe ingresar un número válido.',

  // Longitud
  MIN_LENGTH: (min: number) => `Debe tener al menos ${min} caracteres.`,
  MAX_LENGTH: (max: number) => `Debe tener como máximo ${max} caracteres.`,
  EXACT_LENGTH: (len: number) => `Debe tener exactamente ${len} caracteres.`,

  // Regex
  MATCHES: 'El valor no coincide con el formato esperado.',

  // Contraseñas
  WEAK_PASSWORD: 'La contraseña es demasiado débil. Usa mayúsculas, números y símbolos.',
  UPPERCASE_REQUIRED: 'Debe contener al menos una letra mayúscula.',
  LOWERCASE_REQUIRED: 'Debe contener al menos una letra minúscula.',
  NUMBER_REQUIRED: 'Debe contener al menos un número.',
  SYMBOL_REQUIRED: 'Debe contener al menos un carácter especial.',

  // Confirmación
  NOT_EQUALS: (fieldName: string) => `Este valor no coincide con el campo ${fieldName}.`,

  // Fecha
  INVALID_DATE: 'La fecha ingresada no es válida.',
  DATE_TOO_EARLY: (minDate: string) => `La fecha debe ser posterior a ${minDate}.`,
  DATE_TOO_LATE: (maxDate: string) => `La fecha debe ser anterior a ${maxDate}.`,

  // Campos específicos
  USERNAME_INVALID: 'El nombre de usuario contiene caracteres no permitidos.',
  PHONE_INVALID: 'El número de teléfono no es válido.',
  DNI_INVALID: 'El número de documento no es válido.',
  URL_INVALID: 'La URL ingresada no es válida.',

  // Otros
  VALUE_NOT_ALLOWED: 'Este valor no está permitido.',
  VALUE_MUST_BE_TRUE: 'Debe aceptar esta condición.',
  INVALID_USERNAME: 'El nombre de usuario no puede contener espacios ni caracteres especiales',
};
