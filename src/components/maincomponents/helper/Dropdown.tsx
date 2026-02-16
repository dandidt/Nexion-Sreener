// Dropdown.tsx
"use client";

import { useState, useRef, useEffect } from "react";
import "./Dropdown.css";

interface Option {
  label: string;
  value: string;
}

interface OptionGroup {
  title: string;
  options: Option[];
}

interface DropdownProps {
  value: string | null;
  placeholder?: string;
  options: Option[] | OptionGroup[]; // support both
  onChange: (value: string) => void;
  grouped?: boolean; // flag to indicate grouped mode
}

export default function Dropdown({
  value,
  placeholder = "Select...",
  options,
  onChange,
  grouped = false,
}: DropdownProps) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const close = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener("click", close);
    return () => document.removeEventListener("click", close);
  }, []);

  const isGrouped =
    grouped && Array.isArray(options) && (options as OptionGroup[])[0]?.title;

  return (
    <div ref={ref} className={`dropdown-wrapper ${open ? "open-state" : ""}`}>
      <div
        className={`dropdown-trigger ${open ? "open" : ""}`}
        onClick={() => setOpen(!open)}
      >
        <span className="trigger-text">{value ?? placeholder}</span>
        <svg
          className="chevron-svg"
          viewBox="0 0 16 16"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path d="M4 6 L8 10 L12 6" />
        </svg>
      </div>

      {open && (
        <div className="dropdown-panel open">
          <div className="panel-inner">
            {isGrouped
              ? (options as OptionGroup[]).map((group, idx) => (
                  <div>
                    <div key={`title-${idx}`} className="group-title">
                      {group.title}
                    </div>
                    {group.options.map((opt) => (
                      <div
                        key={opt.value}
                        className={`option-item ${value === opt.value ? "active" : ""}`}
                        onClick={() => {
                          onChange(opt.value);
                          setOpen(false);
                        }}
                      >
                        {opt.label}
                      </div>
                    ))}
                    {idx < (options as OptionGroup[]).length - 1 && (
                      <div className="group-divider"></div>
                    )}
                  </div>
                ))
              : (options as Option[]).map((opt) => (
                  <div
                    key={opt.value}
                    className={`option-item ${value === opt.value ? "active" : ""}`}
                    onClick={() => {
                      onChange(opt.value);
                      setOpen(false);
                    }}
                  >
                    {opt.label}
                  </div>
                ))}
          </div>
        </div>
      )}
    </div>
  );
}
