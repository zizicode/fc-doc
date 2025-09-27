import React from 'react';
import { BsInfoCircle } from "react-icons/bs";

const Create: React.FC = () => {
  return (
    <div>
      <h5><BsInfoCircle /> Coloca un nuevo banner </h5>
      <div className="select-wrapper">
        <select className="select-input">
          <option value="">Selecciona una opción</option>
          <option value="1">Opción 1</option>
          <option value="2">Opción 2</option>
          <option value="3" disabled>Opción deshabilitada</option>
        </select>
      </div>
    </div>
  )
}

export default Create