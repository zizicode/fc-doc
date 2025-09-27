import type { ValidatorFn } from './rules'; // Asegúrate de importar desde donde definas tus reglas

export const validateForm = <T extends Record<string, string>>(
  schema: Record<keyof T, ValidatorFn<string>[]>,
  values: T
): Record<string, string> => {
  const errors: Record<string, string> = {};

  for (const key in schema) {
    const rules = schema[key];
    const value = values[key];

    for (const rule of rules) {
      const error = rule(value, values); // ✅ ahora value es string
      if (error) {
        errors[key] = error;
        break;
      }
    }
  }

  return errors;
};