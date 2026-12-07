"use client";
import "./checkbox.css";

export default function Checkbox({ id, checked, onChange, children }) {
  return (
    <label htmlFor={id} className="gx-check">
      <input id={id} className="gx-check-input" type="checkbox" checked={checked} onChange={onChange} />
      <span className="gx-check-box" aria-hidden="true" />
      {children}
    </label>
  );
}
