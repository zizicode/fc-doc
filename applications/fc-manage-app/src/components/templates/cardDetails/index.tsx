import React from "react";
import { FiCopy, FiEye } from "react-icons/fi";
import "./cardDetails.scss";
import { Link } from "react-router-dom";
import showToast from "../../../utils/toast";

interface CardDetailsProps {
  label: string;
  value: any;
  editable?: boolean;
  type?: "text" | "select" | "number";
  options?: string[];
  isEditing?: boolean;
  onChange?: (value: any) => void;
  fn?: React.ReactNode;
}

export const Copy: React.FC<{value:string}> = ({value}) => {

  function handleClick(){
    navigator.clipboard.writeText(value);
    showToast.success(`Copiado!`)
  }

  return (
    <>
      <span style={{cursor:'pointer'}} onClick={handleClick}><FiCopy /></span>
    </>
  );
};
export const View = () => {
  return (
    <>
      <Link to={'#'}><FiEye/></Link>
    </>
  );
};

const CardDetails: React.FC<CardDetailsProps> = ({
  label,
  value,
  editable,
  type = "text",
  options = [],
  isEditing = false,
  onChange,
  fn,
}) => {
  return (
    <div className="card_details_modal">
      <h5>
        <span>{label}</span>
        {fn && <>{fn}</>}
      </h5>
      <div className="content_detail">
        {editable ? (
          type === "select" ? (
            <select
              value={String(value)}
              disabled={!isEditing}
              onChange={(e) => onChange?.(e.target.value)}
            >
              {options.map((opt) => (
                <option key={opt} value={opt}>
                  {opt}
                </option>
              ))}
            </select>
          ) : (
            <input
              type={type === "number" ? "number" : "text"}
              value={String(value)}
              disabled={!isEditing}
              onChange={(e) =>
                onChange?.(
                  type === "number" ? Number(e.target.value) : e.target.value
                )
              }
            />
          )
        ) : (
          <span>{String(value)}</span>
        )}
      </div>
    </div>
  );
};

export default CardDetails;
