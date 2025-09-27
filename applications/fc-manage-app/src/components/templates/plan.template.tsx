import { useState, useEffect } from "react";
import { useAuthStore } from "../../store/useAuthStore";

export function PlanTemplate({ id }: { id: string }) {
  const data = useAuthStore((state) => state.data);
  const plan = data?.plans?.find((u) => u.id === id);
  const [formData, setFormData] = useState(plan);

  // 👇 Mantener formData sincronizado con el plan del store
  useEffect(() => {
    if(!formData) return
    setFormData(plan);
  }, [plan]);

  if (!plan) return <p>Cargando plan...</p>;

  return (
    <div>
      <div className="container_details_modal">
        
      </div>
    </div>
  );
}
