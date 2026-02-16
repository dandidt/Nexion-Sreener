"use client";

import React from "react";
import "./columnVisibility.css";

interface ColumnVisibilityProps {
  activeFields: string[];
  setActiveFields: React.Dispatch<React.SetStateAction<string[]>>;
  onClose: () => void;
}

/* ===== CONFIG ===== */
const CORE_FIELDS = ["price", "openInterestUsd", "fundingRate", "mcap"];

const DEFAULT_FIELDS = [
  ...CORE_FIELDS,
  "tf15m.volume",
  "tf15m.oiChange",
];

const TIMEFRAMES = ["5m", "15m", "1h", "4h", "8h", "12h", "1d"];

const SECTIONS = [
  { title: "Change %", field: "changePercent" },
  { title: "Change $", field: "changeDollar" },
  { title: "Volume", field: "volume" },
  { title: "Trades", field: "trades" },
  { title: "Volatility", field: "volatility" },
  { title: "Oi Change %", field: "oiChange" },
  { title: "Oi Change $", field: "oiChangeDollar" },
  { title: "Cvd", field: "vdelta" },
  { title: "Vol Change %", field: "volumeChange" },
  { title: "Vol Change $", field: "volumeChangeDollar" },
  { title: "Btc Corr", field: "btcCorrelation" },
];

export default function ColumnVisibility({ 
  activeFields, 
  setActiveFields, 
  onClose 
}: ColumnVisibilityProps) {

  /* ===== HELPERS ===== */
  const isChecked = (field: string) => activeFields.includes(field);

  const toggleField = (field: string) => {
    setActiveFields(prev => {
      const next = new Set(prev);
      next.has(field) ? next.delete(field) : next.add(field);
      return Array.from(next);
    });
  };

  const toggleSection = (sectionField: string, checked: boolean) => {
    const fields = TIMEFRAMES.map(tf => `tf${tf}.${sectionField}`);
    setActiveFields(prev => {
      const next = new Set(prev);
      fields.forEach(f => {
        if (checked) next.add(f);
        else next.delete(f);
      });
      return Array.from(next);
    });
  };

  const setOnly = (fields: string[]) => {
    setActiveFields(fields);
  };

  const setAll = () => {
    const all: string[] = [...CORE_FIELDS];
    SECTIONS.forEach(sec =>
      TIMEFRAMES.forEach(tf => all.push(`tf${tf}.${sec.field}`))
    );
    setActiveFields(all);
  };

  /* ===== JSX ===== */
  return (
    <div className="container-column show">
      {/* HEADER */}
      <div className="wrapper-header">
        <span className="title-header">Column Visibility</span>
        <button className="btn btn-default btn-close" onClick={onClose}>X</button>
      </div>

      {/* CORE */}
      <div className="wrapper-core">
        <div className="column-header">
          <span>Core</span>
        </div>
        <div className="wrapper-column">
          <label className="box-column disabled">
            <input type="checkbox" className="ui-checkbox" checked disabled />
            <span>Symbol</span>
          </label>

          {[
            { label: "Price", field: "price" },
            { label: "Oi $", field: "openInterestUsd" },
            { label: "Funding", field: "fundingRate" },
            { label: "MCAP", field: "mcap" },
          ].map(item => (
            <label className="box-column" key={item.field}>
              <input
                type="checkbox"
                className="ui-checkbox"
                checked={isChecked(item.field)}
                onChange={() => toggleField(item.field)}
              />
              <span>{item.label}</span>
            </label>
          ))}
        </div>
      </div>

      {/* SUB CORE */}
      <div className="wrapper-subcore">
        {SECTIONS.map(section => {
          const fields = TIMEFRAMES.map(tf => `tf${tf}.${section.field}`);
          const allChecked = fields.every(f => activeFields.includes(f));

          return (
            <div className="wrapper-core" key={section.title}>
              <div className="column-header">
                <span>{section.title}</span>
                <button
                  className={`btn btn-column ${allChecked ? "hidden-all" : ""}`}
                  onClick={() => toggleSection(section.field, !allChecked)}
                >
                  {allChecked ? "Hidden All" : "Show All"}
                </button>
              </div>

              <div className="wrapper-column">
                {TIMEFRAMES.map(tf => {
                  const field = `tf${tf}.${section.field}`;
                  return (
                    <label className="box-column" key={field}>
                      <input
                        type="checkbox"
                        className="ui-checkbox"
                        checked={isChecked(field)}
                        onChange={() => toggleField(field)}
                      />
                      <span>{tf}</span>
                    </label>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>

      {/* FOOTER BUTTON */}
      <div className="wrapper-button">
        <button className="btn btn-default btn-popup" onClick={setAll}>
          ALL
        </button>
        <button
          className="btn btn-default btn-popup"
          onClick={() => setOnly(DEFAULT_FIELDS)}
        >
          Defaults
        </button>
        <button
          className="btn btn-default btn-popup"
          onClick={() => setOnly(CORE_FIELDS)}
        >
          Core Only
        </button>
      </div>
    </div>
  );
}