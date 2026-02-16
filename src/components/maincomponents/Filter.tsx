// Filter.tsx
"use client";
import "./filter.css";
import Dropdown from "./helper/Dropdown";
import { FIELD_OPTIONS_GROUPED, OPERATOR_OPTIONS } from "@/config/filter.data";

interface FilterProps {
  field: string | null;
  operator: string | null;
  value: number | "";
  onFieldChange: (value: string) => void;
  onOperatorChange: (value: string) => void;
  onValueChange: (value: number | "") => void;
  onClearAll: () => void;
  onClose: () => void;
}

export default function Filter({
  field,
  operator,
  value,
  onFieldChange,
  onOperatorChange,
  onValueChange,
  onClearAll,
  onClose,
}: FilterProps) {
  return (
    <div className="container-filter show">
      {/* HEADER */}
      <div className="wrapper-header">
        <span className="title-header">Filters</span>
        <button className="btn btn-default btn-close" onClick={onClose}>
          X
        </button>
      </div>

      {/* BODY */}
      <div className="wrapper-filter">
        <Dropdown
          value={field}
          onChange={onFieldChange}
          options={FIELD_OPTIONS_GROUPED}
          grouped={true}
        />

        <div className="column-filter">
          <Dropdown
            value={operator}
            onChange={onOperatorChange}
            options={OPERATOR_OPTIONS}
          />
          <input
            id="inputFilterValue"
            type="number"
            placeholder="0"
            value={value}
            onChange={(e) =>
              onValueChange(e.target.value === "" ? "" : Number(e.target.value))
            }
          />
        </div>
      </div>

      {/* FOOTER */}
      <div className="wrapper-button">
        <button
          className="btn btn-default btn-popup"
          onClick={() => {
            console.log({ field, operator, value });
          }}
        >
          Add Filters
        </button>
        <button
          className="btn btn-default btn-popup"
          onClick={onClearAll}
        >
          Clear All
        </button>
      </div>
    </div>
  );
}