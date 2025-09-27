import React, { useState } from 'react';
import './form.scss';

interface InputForm {
  type?: string;
  placeholder?: string;
  label?: string;
  value: Record<string, string | number>;
  name: string;
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
  onClick?: () => void;
  errorInput?: boolean | false;
  clss?: string | '';
}

const Input: React.FC<InputForm> = ({
  type = 'text',
  placeholder = 'Custom Input',
  label = 'Custom Input',
  value,
  name,
  onChange,
  onClick,
  errorInput = false,
  clss,
}) => {
  const [focused, setFocused] = useState(false); // <-- nuevo estado
  const valueInput = value?.[name] ?? '';

  return (
    <div
      className={`input-wrapper ${clss} ${errorInput ? 'invalid' : ''} ${focused ? 'focused' : ''}`}
    >
      {label && <label htmlFor={name}>{label}</label>}
      <input
        className="input"
        type={type}
        placeholder={placeholder}
        value={valueInput}
        name={name}
        onChange={onChange}
        onClick={onClick}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        id={name}
        autoComplete='true'
      />
    </div>
  );
};

export default Input;
