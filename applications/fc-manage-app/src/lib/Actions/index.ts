// src/components/Actions/index.ts
export { default as Actions } from "./Action";
export type { ItemHandle, ButtonProps, Buttons } from "./type";

// 👇 aquí añadimos los iconos
export * from "./icons"; // exporta FiEdit, AiOutlineDelete, etc.
export { Icons } from "./icons"; // exporta el objeto centralizado
