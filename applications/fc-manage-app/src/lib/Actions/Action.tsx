import React from "react"
import { ActionConfig } from "./config"
import type { Buttons, ButtonProps } from "./type"
import { CgOptions } from "react-icons/cg";
import './Actions.scss';

interface Props {
  config: Buttons
}


const Action: React.FC<Props> = ({ config }) => {
  if (!config.type || config.button.length === 0) return null

  const Actions = ActionConfig[config.type]

  if (!Actions || Actions.length === 0) {
    console.warn(`Aún no se han configurado botones para ${config.type}`)
    return null
  }

  return (
    <div className="menu-container" tabIndex={-1}>
      {/* Botón principal */}
      <button className="menu-main-btn">
        <CgOptions/>
      </button>

      {/* Opciones */}
      <div className="menu-options">
        {config.button.map((btn, index) => {
          const action: ButtonProps | undefined = Actions.find((a) => a.key === btn)
          if (!action) return null
          if (action.condition && !action.condition(config.data)) return null

          return (
            <button
              key={index}
              className="menu-option-btn"
              onClick={() => action.handle(config.data)}
            >
              {action.icon ?? "❓"}
            </button>
          )
        })}
      </div>
    </div>
  )
}

export default Action