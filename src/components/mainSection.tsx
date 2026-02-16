"use client";

import { useState, useRef, CSSProperties, useEffect } from "react";
import ColumnVisibility from "./maincomponents/ColumnVisibility";
import Filter from "./maincomponents/Filter";
import { PRESET_FILTERS, type PresetKey } from "@/config/filter.presets";
import Table from "./maincomponents/Table";
import { DEFAULT_FIELDS } from "@/config/columns";
import "./main.css";
import binanceData from "@/data/binance.json";
import hyperliquidData from "@/data/hyperliquid.json";

interface MainSectionProps {
  source: "binance" | "hyperliquid";
}

type PopupType = "filter" | "column" | null;

export default function MainSection({ source }: MainSectionProps) {
  const data = source === "binance" ? binanceData : hyperliquidData;

  const STORAGE_KEY = "visible-columns";

  const [activeFields, setActiveFields] = useState<string[]>(() => {
    if (typeof window === "undefined") return DEFAULT_FIELDS;
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved ? JSON.parse(saved) : DEFAULT_FIELDS;
  });

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(activeFields));
  }, [activeFields]);

  // ========================
  // REFS
  // ========================
  const filterBtnRef = useRef<HTMLButtonElement>(null);
  const columnBtnRef = useRef<HTMLButtonElement>(null);
  const mainRef = useRef<HTMLDivElement>(null);

  // ========================
  // STATE
  // ========================
  const [activePopup, setActivePopup] = useState<PopupType>(null);
  const [popupStyle, setPopupStyle] = useState<CSSProperties>({});

  // ========================
  // FUNCTIONS
  // ========================
  const openPopup = (
    type: Exclude<PopupType, null>,
    btnRef: { current: HTMLButtonElement | null },
  ) => {
    if (!btnRef.current) return;

    const rect = btnRef.current.getBoundingClientRect();

    setPopupStyle({
      position: "absolute",
      top: rect.bottom + 8 + window.scrollY,
      right: window.innerWidth - rect.right - window.scrollX,
      zIndex: 9999,
    });

    setActivePopup(type);
  };

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (mainRef.current && !mainRef.current.contains(e.target as Node)) {
        setActivePopup(null);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // ========================
  // JSX
  // ========================

  const [filterField, setFilterField] = useState<string | null>(null);
  const [filterOperator, setFilterOperator] = useState<string | null>(null);
  const [filterValue, setFilterValue] = useState<number | "">("");
  const [activeShortcut, setActiveShortcut] = useState<PresetKey | null>(null);

  const handleShortcutClick = (key: PresetKey) => {
    const wasActive = activeShortcut === key;

    setFilterField(null);
    setFilterOperator(null);
    setFilterValue("");
    setActiveShortcut(null);

    if (!wasActive) {
      const preset = PRESET_FILTERS[key];
      setFilterField(preset.field);
      setFilterOperator(preset.op);
      setFilterValue(preset.value);
      setActiveShortcut(key);
    }
  };

  const handleClearAll = () => {
    setFilterField(null);
    setFilterOperator(null);
    setFilterValue("");
    setActiveShortcut(null);
  };

  const [searchQuery, setSearchQuery] = useState("");

  // Di MainSection.tsx
  const filterConfig =
    filterField && filterOperator && filterValue !== ""
      ? {
          field: filterField,
          operator: filterOperator,
          value: Number(filterValue),
        }
      : null;

  return (
    <main className="main" ref={mainRef}>
      <div className="wrapper-header">
        {/* LEFT */}
        <div className="column-left">
          <div className="box-search">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              width="20"
              height="20"
            >
              <path d="M21.71 20.29L18 16.61A9 9 0 1 0 16.61 18l3.68 3.68a1 1 0 0 0 1.42 0a1 1 0 0 0 0-1.39ZM11 18a7 7 0 1 1 7-7a7 7 0 0 1-7 7Z" />
            </svg>
            <input
              type="text"
              placeholder="Search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
            <span className="slash">/</span>
          </div>
        </div>

        {/* RIGHT */}
        <div className="column-right">
          {/* Ganti bagian tombol shortcut jadi: */}
          <button
            className={`btn btn-default btn-filter ${activeShortcut === "FilterHV" ? "active" : ""}`}
            onClick={() => handleShortcutClick("FilterHV")}
          >
            High Volume
          </button>
          <button
            className={`btn btn-default btn-filter ${activeShortcut === "FilterOS" ? "active" : ""}`}
            onClick={() => handleShortcutClick("FilterOS")}
          >
            OI Spike
          </button>
          <button
            className={`btn btn-default btn-filter ${activeShortcut === "FilterBM" ? "active" : ""}`}
            onClick={() => handleShortcutClick("FilterBM")}
          >
            Big Movers
          </button>
          <button
            className={`btn btn-default btn-filter ${activeShortcut === "FilterHF" ? "active" : ""}`}
            onClick={() => handleShortcutClick("FilterHF")}
          >
            High Funding
          </button>

          {/* FILTER BUTTON */}
          <button
            ref={filterBtnRef}
            className={`btn btn-default btn-filter-svg ${
              activePopup === "filter" ? "active" : ""
            }`}
            onClick={(e) => {
              e.stopPropagation();
              activePopup === "filter"
                ? setActivePopup(null)
                : openPopup("filter", filterBtnRef);
            }}
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              height="48px"
              viewBox="0 -960 960 960"
              width="48px"
              fill="#e3e3e3"
            >
              <path d="M440-154.02q-19.39 0-32.68-13.3-13.3-13.29-13.3-32.68v-237.85L156.46-741.41q-16.39-20.11-4.84-42.46T188-806.22h584q24.83 0 36.38 22.35 11.55 22.35-4.6 42.46L566.22-437.85v239.76q0 18.92-12.7 31.49-12.69 12.58-31.61 12.58H440Zm40-285.57 235.46-298.26H244.78L480-439.59Zm0 0Z" />
            </svg>
            <div className="tips-filter">
              <p>1</p>
            </div>
          </button>

          {/* COLUMN BUTTON */}
          <button
            ref={columnBtnRef}
            className={`btn btn-default btn-filter-svg ${
              activePopup === "column" ? "active" : ""
            }`}
            onClick={(e) => {
              e.stopPropagation();
              activePopup === "column"
                ? setActivePopup(null)
                : openPopup("column", columnBtnRef);
            }}
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              height="48px"
              viewBox="0 -960 960 960"
              width="48px"
              fill="#e3e3e3"
            >
              <path d="M445.93-365.93v-80h-80v-68.14h80v-80h68.14v80h80v68.14h-80v80h-68.14Zm-80-114.07Zm228.14 0Zm-415.5 365.98q-27.6 0-47.87-20.27-20.27-20.26-20.27-47.86v-595.7q0-27.7 20.27-48.03 20.27-20.34 47.87-20.34H383.3q27.35 0 47.74 20.34 20.39 20.33 20.39 48.03v127.02H383.3v-127.02H178.57v595.7H383.3v-127.02h68.13v127.02q0 27.6-20.39 47.86-20.39 20.27-47.74 20.27H178.57Zm398.36 0q-27.69 0-48.03-20.27-20.33-20.26-20.33-47.86v-127.02h68.36v127.02h204.5v-595.7h-204.5v127.02h-68.36v-127.02q0-27.7 20.33-48.03 20.34-20.34 48.03-20.34h204.5q27.7 0 48.04 20.34 20.33 20.33 20.33 48.03v595.7q0 27.6-20.33 47.86-20.34 20.27-48.04 20.27h-204.5Z" />
            </svg>
          </button>
        </div>
      </div>

      {/* POPUPS */}
      {activePopup === "column" && (
        <div style={popupStyle}>
          <ColumnVisibility
            activeFields={activeFields}
            setActiveFields={setActiveFields}
            onClose={() => setActivePopup(null)}
          />
        </div>
      )}

      {activePopup === "filter" && (
        <div style={popupStyle}>
          <Filter
            field={filterField}
            operator={filterOperator}
            value={filterValue}
            onFieldChange={setFilterField}
            onOperatorChange={setFilterOperator}
            onValueChange={setFilterValue}
            onClearAll={handleClearAll}
            onClose={() => setActivePopup(null)}
          />
        </div>
      )}

      {/* TABLE */}
      <Table
        activeFields={activeFields}
        filterConfig={filterConfig}
        searchQuery={searchQuery}
        data={data}
      />
    </main>
  );
}
