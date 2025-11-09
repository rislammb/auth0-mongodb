import { FC } from "react";

interface InputProps {
  label?: string;
  name: string;
  type?: string;
  value: string;
  placeholder?: string;
  handleChange: (value: string) => void;
  className?: string;
  required?: boolean;
}

const Input: FC<InputProps> = ({
  label,
  name,
  type,
  value,
  placeholder,
  handleChange,
  className,
  required,
}) => {
  return (
    <div className={`flex flex-col gap-1 ${className}`}>
      {label && <label htmlFor={name}>{label}</label>}
      <input
        name={name}
        id={name}
        type={type ?? "text"}
        value={value}
        placeholder={placeholder}
        onChange={(e) => handleChange(e.target.value)}
        required={required}
        className="border outline-none rounded-md p-2"
      />
    </div>
  );
};

export default Input;
