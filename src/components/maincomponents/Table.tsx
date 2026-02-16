"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import icons from "@/data/icon.json";
import { FORMATTERS } from "./helper/Format";
import { FIELD_STYLE_MAP } from "@/helper/CellStyle";
import "./table.css";

// ───────── PROPS ─────────
interface FilterConfig {
  field: string;
  operator: string;
  value: number;
}

interface TableProps {
  activeFields: string[];
  filterConfig?: FilterConfig | null;
  searchQuery?: string;
  data: { tickers?: any[] };
}

// ───────── CONFIG ─────────
type SortDir = "none" | "asc" | "desc";

const PAGE_SIZE = 100;
const LOAD_DELAY_MS = 200;

const FIELDS = [
  // Core
  "price",
  "openInterestUsd",
  "fundingRate",
  "mcap",

  // Change %
  "tf5m.changePercent",
  "tf15m.changePercent",
  "tf1h.changePercent",
  "tf4h.changePercent",
  "tf8h.changePercent",
  "tf12h.changePercent",
  "tf1d.changePercent",

  // Change $
  "tf5m.changeDollar",
  "tf15m.changeDollar",
  "tf1h.changeDollar",
  "tf4h.changeDollar",
  "tf8h.changeDollar",
  "tf12h.changeDollar",
  "tf1d.changeDollar",

  // Volume
  "tf5m.volume",
  "tf15m.volume",
  "tf1h.volume",
  "tf4h.volume",
  "tf8h.volume",
  "tf12h.volume",
  "tf1d.volume",

  // Trades
  "tf5m.trades",
  "tf15m.trades",
  "tf1h.trades",
  "tf4h.trades",
  "tf8h.trades",
  "tf12h.trades",
  "tf1d.trades",

  // Volatility
  "tf5m.volatility",
  "tf15m.volatility",
  "tf1h.volatility",
  "tf4h.volatility",
  "tf8h.volatility",
  "tf12h.volatility",
  "tf1d.volatility",

  // OI Change %
  "tf5m.oiChange",
  "tf15m.oiChange",
  "tf1h.oiChange",
  "tf4h.oiChange",
  "tf8h.oiChange",
  "tf12h.oiChange",
  "tf1d.oiChange",

  // OI Change $
  "tf5m.oiChangeDollar",
  "tf15m.oiChangeDollar",
  "tf1h.oiChangeDollar",
  "tf4h.oiChangeDollar",
  "tf8h.oiChangeDollar",
  "tf12h.oiChangeDollar",
  "tf1d.oiChangeDollar",

  // CVD
  "tf5m.vdelta",
  "tf15m.vdelta",
  "tf1h.vdelta",
  "tf4h.vdelta",
  "tf8h.vdelta",
  "tf12h.vdelta",
  "tf1d.vdelta",

  // Volume Change %
  "tf5m.volumeChange",
  "tf15m.volumeChange",
  "tf1h.volumeChange",
  "tf4h.volumeChange",
  "tf8h.volumeChange",
  "tf12h.volumeChange",
  "tf1d.volumeChange",

  // Volume Change $
  "tf5m.volumeChangeDollar",
  "tf15m.volumeChangeDollar",
  "tf1h.volumeChangeDollar",
  "tf4h.volumeChangeDollar",
  "tf8h.volumeChangeDollar",
  "tf12h.volumeChangeDollar",
  "tf1d.volumeChangeDollar",

  // BTC
  "tf5m.btcCorrelation",
  "tf15m.btcCorrelation",
  "tf1h.btcCorrelation",
  "tf4h.btcCorrelation",
  "tf8h.btcCorrelation",
  "tf12h.btcCorrelation",
  "tf1d.btcCorrelation",
] as const;

const FIELD_LABELS: Record<string, string> = {
  // Core
  price: "PRICE",
  openInterestUsd: "OI $",
  fundingRate: "FUNDING",
  mcap: "MCAP",

  // Change %
  "tf5m.changePercent": "CHG 5M %",
  "tf15m.changePercent": "CHG 15M %",
  "tf1h.changePercent": "CHG 1H %",
  "tf4h.changePercent": "CHG 4H %",
  "tf8h.changePercent": "CHG 8H %",
  "tf12h.changePercent": "CHG 12H %",
  "tf1d.changePercent": "CHG 1D %",

  // Change $
  "tf5m.changeDollar": "CHG 5M $",
  "tf15m.changeDollar": "CHG 15M $",
  "tf1h.changeDollar": "CHG 1H $",
  "tf4h.changeDollar": "CHG 4H $",
  "tf8h.changeDollar": "CHG 8H $",
  "tf12h.changeDollar": "CHG 12H $",
  "tf1d.changeDollar": "CHG 1D $",

  // Volume
  "tf5m.volume": "VOL 5M",
  "tf15m.volume": "VOL 15M",
  "tf1h.volume": "VOL 1H",
  "tf4h.volume": "VOL 4H",
  "tf8h.volume": "VOL 8H",
  "tf12h.volume": "VOL 12H",
  "tf1d.volume": "VOL 1D",

  // Trades
  "tf5m.trades": "TRD 5M",
  "tf15m.trades": "TRD 15M",
  "tf1h.trades": "TRD 1H",
  "tf4h.trades": "TRD 4H",
  "tf8h.trades": "TRD 8H",
  "tf12h.trades": "TRD 12H",
  "tf1d.trades": "TRD 1D",

  // Volatility
  "tf5m.volatility": "VLT 5M",
  "tf15m.volatility": "VLT 15M",
  "tf1h.volatility": "VLT 1H",
  "tf4h.volatility": "VLT 4H",
  "tf8h.volatility": "VLT 8H",
  "tf12h.volatility": "VLT 12H",
  "tf1d.volatility": "VLT 1D",

  // OI CHG %
  "tf5m.oiChange": "OI CHG 5M %",
  "tf15m.oiChange": "OI CHG 15M %",
  "tf1h.oiChange": "OI CHG 1H %",
  "tf4h.oiChange": "OI CHG 4H %",
  "tf8h.oiChange": "OI CHG 8H %",
  "tf12h.oiChange": "OI CHG 12H %",
  "tf1d.oiChange": "OI CHG 1D %",

  "tf5m.oiChangeDollar": "OI CHG 5M $",
  "tf15m.oiChangeDollar": "OI CHG 15M $",
  "tf1h.oiChangeDollar": "OI CHG 1H $",
  "tf4h.oiChangeDollar": "OI CHG 4H $",
  "tf8h.oiChangeDollar": "OI CHG 8H $",
  "tf12h.oiChangeDollar": "OI CHG 12H $",
  "tf1d.oiChangeDollar": "OI CHG 1D $",

  // CVD
  "tf5m.vdelta": "CVD 5M",
  "tf15m.vdelta": "CVD 15M",
  "tf1h.vdelta": "CVD 1H",
  "tf4h.vdelta": "CVD 4H",
  "tf8h.vdelta": "CVD 8H",
  "tf12h.vdelta": "CVD 12H",
  "tf1d.vdelta": "CVD 1D",

  // VOL CHG %
  "tf5m.volumeChange": "VOL CHG 5M",
  "tf15m.volumeChange": "VOL CHG 15M",
  "tf1h.volumeChange": "VOL CHG 1H",
  "tf4h.volumeChange": "VOL CHG 4H",
  "tf8h.volumeChange": "VOL CHG 8H",
  "tf12h.volumeChange": "VOL CHG 12H",
  "tf1d.volumeChange": "VOL CHG 1D",

  // VOL CHG $
  "tf5m.volumeChangeDollar": "VOL CHG 5M $",
  "tf15m.volumeChangeDollar": "VOL CHG 15M $",
  "tf1h.volumeChangeDollar": "VOL CHG 1H $",
  "tf4h.volumeChangeDollar": "VOL CHG 4H $",
  "tf8h.volumeChangeDollar": "VOL CHG 8H $",
  "tf12h.volumeChangeDollar": "VOL CHG 12H $",
  "tf1d.volumeChangeDollar": "VOL CHG 1D $",

  // BTC Corr
  "tf5m.btcCorrelation": "COR 5M",
  "tf15m.btcCorrelation": "COR 15M",
  "tf1h.btcCorrelation": "COR 1H",
  "tf4h.btcCorrelation": "COR 4H",
  "tf8h.btcCorrelation": "COR 8H",
  "tf12h.btcCorrelation": "COR 12H",
  "tf1d.btcCorrelation": "COR 1D",
};

// ───────── PLACEHOLDER FORMATTER ─────────
function formatPlaceholder(val: any): string {
  if (val === null || val === undefined) return "-";
  if (typeof val === "number") return val.toLocaleString();
  return String(val);
}

// ───────── MAIN COMPONENT ─────────
export default function Table({
  activeFields,
  filterConfig,
  searchQuery = "",
  data,
}: TableProps) {
  const [columns, setColumns] = useState<string[]>(["pair"]);
  const wrapperRef = useRef<HTMLDivElement | null>(null);
  const sentinelRef = useRef<HTMLTableRowElement | null>(null);
  const loadTimerRef = useRef<number | null>(null);
  const isLoadingRef = useRef<boolean>(false);

  useEffect(() => {
    setColumns(["pair", ...FIELDS.filter((f) => activeFields.includes(f))]);
  }, [activeFields]);

  const [rows, setRows] = useState<any[]>([]);
  const [sortCol, setSortCol] = useState<number | null>(null);
  const [sortDir, setSortDir] = useState<SortDir>("none");
  const [dragCol, setDragCol] = useState<number | null>(null);
  const [dropTarget, setDropTarget] = useState<number | null>(null);
  const [visibleCount, setVisibleCount] = useState<number>(PAGE_SIZE);
  const [isLoadingMore, setIsLoadingMore] = useState<boolean>(false);
  const iconMap: Record<string, string> = icons;

  /* ───────── Load Data ───────── */
  useEffect(() => {
    setRows((data as any).tickers ?? []);
  }, [data]);


  useEffect(() => {
    return () => {
      if (loadTimerRef.current) {
        window.clearTimeout(loadTimerRef.current);
        loadTimerRef.current = null;
      }
    };
  }, []);

  useEffect(() => {
    isLoadingRef.current = isLoadingMore;
  }, [isLoadingMore]);

  /* ───────── Filtered Rows ───────── */
  const filteredRows = useMemo(() => {
    let result = [...rows];

    // ── 1. Filter by search query (teks) ──
    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase();
      result = result.filter((row) => {
        const pair =
          `${row.baseAsset || ""}-${row.quoteCurrency || ""}`.toLowerCase();
        const symbol = (row.symbol || "").toLowerCase();
        const base = (row.baseAsset || "").toLowerCase();

        return (
          pair.includes(query) || symbol.includes(query) || base.includes(query)
        );
      });
    }

    // ── 2. Filter by numeric condition ──
    if (filterConfig && typeof filterConfig.value === "number") {
      const { field, operator, value: filterValue } = filterConfig;

      const internalField = Object.entries(FIELD_LABELS).find(
        ([_key, label]) => label === field,
      )?.[0];

      if (internalField) {
        result = result.filter((row) => {
          let rawValue: any;
          if (internalField === "pair") {
            rawValue = `${row.baseAsset}-${row.quoteCurrency}`;
          } else if (internalField.includes(".")) {
            const [parent, child] = internalField.split(".");
            rawValue = row[parent]?.[child];
          } else {
            rawValue = row[internalField];
          }

          const numValue =
            typeof rawValue === "number" ? rawValue : parseFloat(rawValue);
          if (isNaN(numValue)) return false;

          switch (operator) {
            case ">":
              return numValue > filterValue;
            case ">=":
              return numValue >= filterValue;
            case "<":
              return numValue < filterValue;
            case "<=":
              return numValue <= filterValue;
            case "=":
              return numValue === filterValue;
            case "|x| >":
              return Math.abs(numValue) > filterValue;
            default:
              return true;
          }
        });
      }
    }

    return result;
  }, [rows, filterConfig, searchQuery]);

  /* ───────── Sort Logic ───────── */
  const sortedRows = useMemo(() => {
    if (sortCol === null || sortDir === "none") return filteredRows;

    const key = columns[sortCol];

    return [...filteredRows].sort((a, b) => {
      let A: any, B: any;

      if (key === "pair") {
        A = `${a.baseAsset}-${a.quoteCurrency}`;
        B = `${b.baseAsset}-${b.quoteCurrency}`;
      } else if (key.includes(".")) {
        const [parent, child] = key.split(".");
        A = a[parent]?.[child];
        B = b[parent]?.[child];
      } else {
        A = a[key];
        B = b[key];
      }

      // Numeric sort
      const numA = typeof A === "number" ? A : parseFloat(A);
      const numB = typeof B === "number" ? B : parseFloat(B);
      if (!isNaN(numA) && !isNaN(numB)) {
        return sortDir === "asc" ? numA - numB : numB - numA;
      }

      // String sort
      return sortDir === "asc"
        ? String(A).localeCompare(String(B), undefined, { numeric: true })
        : String(B).localeCompare(String(A), undefined, { numeric: true });
    });
  }, [filteredRows, sortCol, sortDir, columns]);

  const visibleRows = useMemo(
    () => sortedRows.slice(0, visibleCount),
    [sortedRows, visibleCount],
  );

  const hasMore = visibleCount < sortedRows.length;

  useEffect(() => {
    setVisibleCount(PAGE_SIZE);
    setIsLoadingMore(false);
    isLoadingRef.current = false;
    if (loadTimerRef.current) {
      window.clearTimeout(loadTimerRef.current);
      loadTimerRef.current = null;
    }
    if (wrapperRef.current) {
      wrapperRef.current.scrollTop = 0;
    }
  }, [filterConfig, searchQuery, sortCol, sortDir]);

  useEffect(() => {
    const root = wrapperRef.current;
    const sentinel = sentinelRef.current;

    if (!root || !sentinel || !hasMore) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry?.isIntersecting) return;
        if (isLoadingRef.current) return;

        setIsLoadingMore(true);
        isLoadingRef.current = true;
        if (loadTimerRef.current) {
          window.clearTimeout(loadTimerRef.current);
        }
        loadTimerRef.current = window.setTimeout(() => {
          setVisibleCount((prev) =>
            Math.min(prev + PAGE_SIZE, sortedRows.length),
          );
          setIsLoadingMore(false);
        }, LOAD_DELAY_MS);
      },
      {
        root,
        rootMargin: "200px 0px 200px 0px",
        threshold: 0.01,
      },
    );

    observer.observe(sentinel);

    return () => {
      observer.disconnect();
    };
  }, [hasMore, isLoadingMore, sortedRows.length]);

  /* ───────── Handle Sort Click ───────── */
  const handleSortClick = (colIndex: number) => {
    if (sortCol !== colIndex) {
      setSortCol(colIndex);
      setSortDir("asc");
    } else {
      setSortDir((prev) =>
        prev === "none" ? "asc" : prev === "asc" ? "desc" : "none",
      );
    }
  };

  /* ───────── Drag Column ───────── */
  const handleDragStart = (index: number) => {
    setDragCol(index);
  };

  const handleDragOver = (index: number) => {
    if (dragCol === null || dragCol === index) return;
    setDropTarget(index);
  };

  const handleDragLeave = () => {
    setDropTarget(null);
  };

  const handleDrop = (to: number) => {
    if (dragCol === null || dragCol === to) {
      setDropTarget(null);
      return;
    }

    const next = [...columns];
    const [moved] = next.splice(dragCol, 1);
    next.splice(to, 0, moved);
    setColumns(next);
    setDragCol(null);
    setDropTarget(null);
  };

  /* ───────── Get Deep Value ───────── */
  const getDeepValue = (obj: any, path: string) => {
    if (!path.includes(".")) return obj[path];
    return path.split(".").reduce((acc, part) => acc?.[part], obj);
  };
  /* ───────── JSX ───────── */
  return (
    <div className="wrapper-table" ref={wrapperRef}>
      <table className="crypto-table">
        <thead>
          <tr>
            {columns.map((col, i) => {
              const isDragging = dragCol === i;
              const isDropTarget = dropTarget === i;
              const isActiveSort = sortCol === i && sortDir !== "none";

              const isDraggable = col !== "pair";

              return (
                <th
                  key={`${col}-${i}`}
                  data-col-index={i + 1}
                  draggable={isDraggable}
                  onDragStart={() => isDraggable && handleDragStart(i)}
                  onDragOver={(e) => {
                    e.preventDefault();
                    isDraggable && handleDragOver(i);
                  }}
                  onDragLeave={handleDragLeave}
                  onDrop={() => isDraggable && handleDrop(i)}
                  className={`
                    ${isDragging ? "dragging" : ""}
                    ${isDropTarget ? "drop-indicator" : ""}
                  `.trim()}
                  style={{ cursor: "pointer", userSelect: "none" }}
                >
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                      width: "100%",
                    }}
                  >
                    {/* ── Drag Handle ── */}
                    {col !== "pair" && (
                      <div className="drag-handle">
                        <svg
                          width="20"
                          height="20"
                          viewBox="0 -960 960 960"
                          style={{ fill: "var(--gray)" }}
                        >
                          <path d="M359.79-192Q330-192 309-213.21t-21-51Q288-294 309.21-315t51-21Q390-336 411-314.79t21 51Q432-234 410.79-213t-51 21Zm240 0Q570-192 549-213.21t-21-51Q528-294 549.21-315t51-21Q630-336 651-314.79t21 51Q672-234 650.79-213t-51 21Zm-240-216Q330-408 309-429.21t-21-51Q288-510 309.21-531t51-21Q390-552 411-530.79t21 51Q432-450 410.79-429t-51 21Zm240 0Q570-408 549-429.21t-21-51Q528-510 549.21-531t51-21Q630-552 651-530.79t21 51Q672-450 650.79-429t-51 21Zm-240-216Q330-624 309-645.21t-21-51Q288-726 309.21-747t51-21Q390-768 411-746.79t21 51Q432-666 410.79-645t-51 21Zm240 0Q570-624 549-645.21t-21-51Q528-726 549.21-747t51-21Q630-768 651-746.79t21 51Q672-666 650.79-645t-51 21Z" />
                        </svg>
                      </div>
                    )}

                    {/* ── Label ── */}
                    <span
                      className="th-label"
                      style={{
                        flexGrow: 1,
                        textAlign: "center",
                        padding: "0 10px",
                        color: "var(--gray)",
                      }}
                      onClick={() => col !== "pair" && handleSortClick(i)}
                    >
                      {col === "pair"
                        ? "PAIRS"
                        : FIELD_LABELS[col] || col.toUpperCase()}
                    </span>

                    {/* ── Sort Icon ── */}
                    {col !== "pair" && (
                      <svg
                        width="18"
                        height="18"
                        viewBox="0 0 24 24"
                        className={`arrow-filter ${
                          isActiveSort ? `sort-${sortDir}` : ""
                        }`}
                        data-sort-state={isActiveSort ? sortDir : "none"}
                        onClick={(e) => {
                          e.stopPropagation();
                          col !== "pair" && handleSortClick(i);
                        }}
                        style={{ cursor: "pointer" }}
                      >
                        <path
                          className="arrow-up"
                          d="M7.5 3.086L12.914 8.5L11.5 9.914l-3-3V15.5h-2V6.914l-3 3L2.086 8.5Z"
                          fill={
                            isActiveSort && sortDir === "asc" ? "#fff" : "#888"
                          }
                        />
                        <path
                          className="arrow-down"
                          d="M17.5 20.914L12.086 15.5L13.5 14.086l3 3V8.5h2v8.586l3-3l1.414 1.414Z"
                          fill={
                            isActiveSort && sortDir === "desc" ? "#fff" : "#888"
                          }
                        />
                      </svg>
                    )}
                  </div>
                </th>
              );
            })}
          </tr>
        </thead>

        <tbody>
          {sortedRows.length === 0 ? (
            <tr>
              <td
                colSpan={columns.length}
                style={{ textAlign: "center", padding: "20px" }}
              >
                No data available
              </td>
            </tr>
          ) : (
            <>
              {visibleRows.map((row, rowIndex) => (
                <tr key={rowIndex}>
                  {columns.map((col, colIndex) => {
                    if (col === "pair") {
                      const pair = row.baseAsset || "";
                      const quote = row.quoteCurrency || "";
                      const displayName = quote
                        ? `${pair}-${quote}`
                        : row.symbol || pair;

                      let iconKey = pair;
                      if (!iconMap[iconKey] && pair.includes(":")) {
                        const withoutPrefix = pair.split(":")[1];
                        if (iconMap[withoutPrefix]) {
                          iconKey = withoutPrefix;
                        }
                      }

                      const iconUrl = iconMap[iconKey];

                      return (
                        <td
                          key={`${rowIndex}-pair`}
                          data-col-index={colIndex + 1}
                        >
                          <div
                            className="coin-cell"
                            style={{
                              display: "flex",
                              alignItems: "center",
                              gap: "8px",
                            }}
                          >
                            {iconUrl ? (
                              <img
                                className="icon-pairs"
                                src={iconUrl}
                                alt={pair}
                                width={18}
                                height={18}
                                style={{ borderRadius: "50%" }}
                                loading="lazy"
                              />
                            ) : (
                              <div className="icon-pairs-retrun">
                                <span className="named-icon-pairs-retrun">
                                  {displayName.charAt(0)}
                                </span>
                              </div>
                            )}

                            <span>{displayName}</span>
                          </div>
                        </td>
                      );
                    }

                    // ── Regular Cell ──
                    const rawValue = getDeepValue(row, col);
                    const formatter = FORMATTERS[col];
                    const displayValue = formatter ? formatter(rawValue) : formatPlaceholder(rawValue);

                    // → Tambahkan kelas style
                    const styler = FIELD_STYLE_MAP[col];
                    let cellClass = "";
                    if (styler && typeof rawValue === "number") {
                      const styleClass = styler(rawValue);
                      if (styleClass) cellClass = styleClass;
                    }

                    return (
                      <td
                        key={`${rowIndex}-${col}`}
                        data-col-index={colIndex + 1}
                        data-raw-value={rawValue}
                        className={cellClass}
                      >
                        {displayValue}
                      </td>
                    );
                  })}
                </tr>
              ))}

              {hasMore && (
                <tr ref={sentinelRef} className="table-load-row">
                  <td colSpan={columns.length}>
                    {isLoadingMore ? (
                      <div className="table-loader">Loading more</div>
                    ) : (
                      <div className="table-loader-placeholder" />
                    )}
                  </td>
                </tr>
              )}
            </>
          )}
        </tbody>
      </table>
    </div>
  );
}