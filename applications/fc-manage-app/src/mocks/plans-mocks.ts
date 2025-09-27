import type { Name } from "../types/plans.type";

export const PlansMocks: Record<Name, {
    name: string;
    price: number;
    description: string;
    duration: "Mensual" | "Trimestral" | "Semestral" | "Anual";
}> = {
    centurion: {
        name: "Plan Centurio",
        price: 69,
        description: "Acceso básico a las funciones principales.",
        duration: "Mensual",
    },
    gladiador: {
        name: "Plan Gladiador",
        price: 120,
        description: "Funciones avanzadas y soporte prioritario.",
        duration: "Trimestral",
    },
    titanio: {
        name: "Plan Titanio",
        price: 360,
        description: "Acceso completo con beneficios exclusivos.",
        duration: "Semestral",
    },
    leyenda: {
        name: "Plan Leyenda",
        price: 740,
        description: "Todo incluido + asesoría personalizada.",
        duration: "Anual",
    },
};
