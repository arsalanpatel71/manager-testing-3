import React from "react";

function Input({ type, name, placeholder, onKeyDown }, ref) {
  return (
    <input
      type={type}
      name={name}
      placeholder={placeholder}
      onKeyDown={onKeyDown}
    />
  );
}

export default Input;
