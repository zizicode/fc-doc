import React from 'react'
import { IoClose } from "react-icons/io5";

const HeaderModal: React.FC<{label?: string, fn: () => void}> = ({label, fn}) => {
  function handleCloseModal(){
    fn &&  fn()
  }
  return (
    <div className='header-modal'>
      <h3 className="label">{label ? label : 'Custom modal'}</h3>
      <button onClick={handleCloseModal}>
        <IoClose/>
      </button>
    </div>
  )
}

export default HeaderModal